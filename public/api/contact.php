<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, bool $success, string $message): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

function field(array $input, string $key, int $maxLength, bool $multiline = false): string
{
    $value = $input[$key] ?? '';
    if (!is_string($value)) {
        respond(422, false, 'Please check your form details and try again.');
    }
    $value = trim($value);
    $length = function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
    if ($length > $maxLength || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value)
        || (!$multiline && preg_match('/[\r\n]/', $value))) {
        respond(422, false, 'Please check your form details and keep your message under 5,000 characters.');
    }
    return $value;
}

// Store request counters outside the website. Never trust forwarded IP headers.
function limitRequests(): void
{
    $directory = sys_get_temp_dir() . '/monarch-contact-' . substr(hash('sha256', __DIR__), 0, 16);
    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Rate limit storage is unavailable.');
    }
    $key = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $path = $directory . '/' . $key . '.json';
    $handle = @fopen($path, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        throw new RuntimeException('Rate limit storage could not be locked.');
    }
    @chmod($path, 0600);
    $now = time();
    $counter = json_decode(stream_get_contents($handle) ?: '{}', true);
    if (!is_array($counter) || ($counter['reset'] ?? 0) <= $now) {
        $counter = ['attempts' => 0, 'reset' => $now + 900];
    }
    if (($counter['attempts'] ?? 0) >= 5) {
        $retryAfter = max(1, (int) $counter['reset'] - $now);
        flock($handle, LOCK_UN);
        fclose($handle);
        header('Retry-After: ' . $retryAfter);
        respond(429, false, 'Too many enquiries from this connection. Please try again in 15 minutes or call us.');
    }
    $counter['attempts']++;
    rewind($handle);
    if (!ftruncate($handle, 0) || fwrite($handle, json_encode($counter)) === false || !fflush($handle)) {
        flock($handle, LOCK_UN);
        fclose($handle);
        throw new RuntimeException('Rate limit counter could not be saved.');
    }
    flock($handle, LOCK_UN);
    fclose($handle);
}

try {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        respond(405, false, 'Please use the contact form to send your enquiry.');
    }
    $contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
    if ($contentType !== 'application/json') {
        respond(415, false, 'Please submit your enquiry using the website contact form.');
    }
    if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16384) {
        respond(413, false, 'Your enquiry is too long. Please shorten your message.');
    }
    $raw = file_get_contents('php://input', false, null, 0, 16385);
    if ($raw === false || strlen($raw) > 16384) {
        respond(413, false, 'Your enquiry is too long. Please shorten your message.');
    }
    $input = json_decode($raw, true);
    if (!is_array($input) || json_last_error() !== JSON_ERROR_NONE) {
        respond(400, false, 'Please check your form details and try again.');
    }
    if (field($input, 'companyWebsite', 200) !== '') {
        respond(422, false, 'Your enquiry could not be submitted. Please contact us by phone or email.');
    }

    $firstName = field($input, 'firstName', 80);
    $lastName = field($input, 'lastName', 80);
    $email = field($input, 'email', 254);
    $mobile = field($input, 'mobile', 40);
    $message = field($input, 'message', 5000, true);
    $enquiryType = field($input, 'enquiryType', 50);
    $enquiryTypes = ['General enquiry', 'Weddings & events', 'Dynasty dining', 'Private dining', 'Patisserie'];
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '' || !in_array($enquiryType, $enquiryTypes, true)
        || ($mobile !== '' && !preg_match('/\A[+0-9().\s-]+\z/', $mobile))) {
        respond(422, false, 'Please enter a valid email, enquiry type, and message, and check your mobile number.');
    }

    // For public_html/mon/api/contact.php this resolves to /home/USERNAME/.
    // MONARCH_MAIL_CONFIG may override the location for other hosting layouts.
    $configPath = getenv('MONARCH_MAIL_CONFIG') ?: dirname(__DIR__, 3) . '/monarch-mail-config.php';
    if (!is_file($configPath)) {
        error_log('[Monarch contact] SMTP configuration file is missing.');
        respond(503, false, 'Our enquiry form is temporarily unavailable. Please call us or email info@grandmonarch.lk.');
    }
    $config = require $configPath;
    if (!is_array($config)) {
        throw new RuntimeException('Invalid SMTP configuration.');
    }
    foreach (['smtp_host', 'smtp_username', 'smtp_password', 'from_email', 'to_email'] as $key) {
        if (!isset($config[$key]) || !is_string($config[$key]) || $config[$key] === '') {
            throw new RuntimeException('Incomplete SMTP configuration.');
        }
    }
    if (!filter_var($config['from_email'], FILTER_VALIDATE_EMAIL) || !filter_var($config['to_email'], FILTER_VALIDATE_EMAIL)) {
        throw new RuntimeException('Invalid sender or recipient configuration.');
    }
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '' || !in_array($origin, $config['allowed_origins'] ?? [], true)) {
        respond(403, false, 'Please send your enquiry from the Grand Monarch website.');
    }
    limitRequests();

    $libraryPath = __DIR__ . '/lib/phpmailer/';
    foreach (['Exception.php', 'PHPMailer.php', 'SMTP.php'] as $file) {
        if (!is_file($libraryPath . $file)) {
            throw new RuntimeException('PHPMailer is not installed.');
        }
        require_once $libraryPath . $file;
    }
    $encryption = $config['smtp_encryption'] ?? 'smtps';
    if (!in_array($encryption, ['smtps', 'starttls'], true)) {
        throw new RuntimeException('SMTP encryption must be smtps or starttls.');
    }
    $port = (int) ($config['smtp_port'] ?? 465);
    if ($port < 1 || $port > 65535) {
        throw new RuntimeException('Invalid SMTP port.');
    }

    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['smtp_username'];
    $mail->Password = $config['smtp_password'];
    $mail->SMTPSecure = $encryption === 'smtps' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $port;
    $mail->Timeout = 15;
    $mail->Timelimit = 20;
    $mail->SMTPDebug = 0;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($config['from_email'], 'Grand Monarch Website');
    $mail->addAddress($config['to_email']);
    $name = trim($firstName . ' ' . $lastName);
    $mail->addReplyTo($email, $name);
    $mail->Subject = 'Grand Monarch enquiry: ' . $enquiryType;
    $mail->isHTML(false);
    $mail->Body = implode("\n", [
        'NEW WEBSITE ENQUIRY',
        '',
        'Name: ' . ($name !== '' ? $name : 'Not provided'),
        'Email: ' . $email,
        'Mobile: ' . ($mobile !== '' ? $mobile : 'Not provided'),
        'Interested in: ' . $enquiryType,
        '',
        'MESSAGE',
        $message,
    ]);
    if (!$mail->send()) {
        throw new RuntimeException('SMTP did not accept the enquiry.');
    }
    respond(200, true, 'Thank you! Your enquiry has been sent to the Grand Monarch team.');
} catch (Throwable $error) {
    // No addresses, message contents, passwords, or raw SMTP errors in responses.
    error_log('[Monarch contact] Submission failed (' . get_class($error) . '). Check SMTP settings and server connectivity.');
    respond(503, false, 'We could not send your enquiry right now. Please try again later, call us, or email info@grandmonarch.lk.');
}

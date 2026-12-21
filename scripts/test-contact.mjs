// Offline checks only: no sockets, network requests, or real email delivery.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const work = path.join(root, '.contact-test', `offline-${Date.now()}`);
mkdirSync(work, { recursive: true });
const php = process.env.PHP_BINARY || 'php';
const endpoint = path.join(work, 'contact-under-test.php');
const config = path.join(work, 'test-config.php');
// PHP CLI does not populate php://input; feed the request body through stdin.
writeFileSync(endpoint, readFileSync(path.join(root, 'public/api/contact.php'), 'utf8')
  .replace("'php://input'", "'php://stdin'"));
writeFileSync(config, `<?php return [
  'smtp_host' => 'unused.example.test', 'smtp_username' => 'sender@example.test',
  'smtp_password' => 'not-a-real-password', 'from_email' => 'sender@example.test',
  'to_email' => 'inbox@example.test', 'allowed_origins' => ['https://example.test'],
];`);
const harness = `
  $_SERVER = json_decode(getenv('MONARCH_TEST_SERVER'), true);
  ob_start();
  register_shutdown_function(function () {
    $body = ob_get_clean();
    echo json_encode(['status' => http_response_code(), 'body' => json_decode($body, true)]);
  });
  require $argv[1];
`;
const payload = {
  firstName: 'Test', lastName: 'Visitor', email: 'visitor@example.test', mobile: '+94 77 123 4567',
  enquiryType: 'General enquiry', message: 'An offline test enquiry.', companyWebsite: '',
};
let checks = 0;
function check(name, expectedStatus, body = payload, options = {}) {
  const input = options.raw ?? JSON.stringify(body);
  const server = {
    REQUEST_METHOD: options.method || 'POST', CONTENT_TYPE: options.contentType || 'application/json',
    CONTENT_LENGTH: String(Buffer.byteLength(input)), HTTP_ORIGIN: options.origin ?? 'https://example.test',
    REMOTE_ADDR: '127.0.0.1',
  };
  // Allowed submissions use a missing config so this harness cannot send mail.
  // Dummy SMTP settings are used only for requests rejected by origin checks.
  const result = execFileSync(php, ['-r', harness, endpoint], {
    encoding: 'utf8', input, windowsHide: true,
    env: { ...process.env, MONARCH_TEST_SERVER: JSON.stringify(server),
      MONARCH_MAIL_CONFIG: options.useConfig ? config : path.join(work, 'missing-config.php') },
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  const data = JSON.parse(result);
  assert.equal(data.status, expectedStatus, name);
  assert.equal(data.body.success, false, name);
  assert.equal(typeof data.body.message, 'string', name);
  assert.ok(!result.includes('not-a-real-password'), name);
  checks++;
}

check('GET rejected', 405, null, { method: 'GET' });
check('Unsupported content type', 415, payload, { contentType: 'text/plain' });
check('Malformed JSON', 400, null, { raw: '{' });
check('Oversized request', 413, { ...payload, message: 'a'.repeat(17000) });
check('Invalid email', 422, { ...payload, email: 'invalid' });
check('Header injection', 422, { ...payload, firstName: 'Test\r\nBcc: another@example.test' });
check('Email injection', 422, { ...payload, email: 'visitor@example.test\r\nBcc: another@example.test' });
check('Empty message', 422, { ...payload, message: '  ' });
check('Missing message', 422, { ...payload, message: undefined });
check('Array instead of text', 422, { ...payload, firstName: ['invalid'] });
check('Long name', 422, { ...payload, firstName: 'a'.repeat(81) });
check('Long message', 422, { ...payload, message: 'a'.repeat(5001) });
check('Mobile validation', 422, { ...payload, mobile: '<invalid>' });
check('Honeypot', 422, { ...payload, companyWebsite: 'https://spam.example' });
check('Invalid enquiry type', 422, { ...payload, enquiryType: 'Arbitrary subject' });
check('Missing configuration is not success', 503);
check('Foreign origin', 403, payload, { origin: 'https://other.example', useConfig: true });
check('Missing origin', 403, payload, { origin: '', useConfig: true });

const emailCheck = `
  $lib = $argv[1];
  require $lib . '/Exception.php'; require $lib . '/PHPMailer.php'; require $lib . '/SMTP.php';
  $mail = new PHPMailer\\PHPMailer\\PHPMailer(true);
  $mail->CharSet = 'UTF-8';
  $mail->setFrom('sender@example.test', 'Grand Monarch Website');
  $mail->addAddress('inbox@example.test');
  $mail->addReplyTo('visitor@example.test', 'Test Visitor');
  $mail->Subject = 'Grand Monarch enquiry: General enquiry';
  $mail->Body = 'An offline test enquiry.';
  $mail->preSend();
  echo $mail->getSentMIMEMessage();
`;
const email = execFileSync(php, ['-r', emailCheck, path.join(root, 'public/api/lib/phpmailer')], { encoding: 'utf8', windowsHide: true });
assert.match(email, /From: Grand Monarch Website <sender@example.test>/);
assert.match(email, /To: inbox@example.test/);
assert.match(email, /Reply-To: Test Visitor <visitor@example.test>/);
assert.match(email, /An offline test enquiry/);
checks++;
console.log(`Passed ${checks} offline validation and PHPMailer email-construction checks. SMTP delivery is not tested.`);

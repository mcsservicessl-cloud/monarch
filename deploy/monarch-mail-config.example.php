<?php
// Rename to monarch-mail-config.php and upload OUTSIDE public_html.
// For /public_html/mon/, place this at /home/CPANEL_USERNAME/monarch-mail-config.php.
// Enter actual values from cPanel > Email Accounts > Connect Devices.
return [
    'smtp_host' => 'mail.YOUR-DOMAIN.com',
    'smtp_port' => 465,
    'smtp_encryption' => 'smtps', // Use 'starttls' with port 587 if your host specifies it.
    'smtp_username' => 'info@grandmonarch.lk', // The full mailbox address used for SMTP login.
    'smtp_password' => '', // Enter the mailbox password ONLY in the server copy of this file.
    'from_email' => 'info@grandmonarch.lk', // Usually the same as smtp_username.
    'to_email' => 'info@grandmonarch.lk', // Inbox that receives contact form enquiries.
    'allowed_origins' => [
        'https://wardtrix.blizweb.com', // Origin only: no /mon/ path and no trailing slash.
        // Add the final website origin here when you move domains.
    ],
];

# Contact form on cPanel

The React form sends JSON to `/mon/api/contact.php`. PHP validates it and sends
the enquiry using authenticated, encrypted SMTP through PHPMailer. The visitor's
email is the Reply-To address; the sender is your configured mailbox.

## 1. Get your mailbox settings

In cPanel, open **Email Accounts → Connect Devices** for the mailbox that should
send website enquiries. Use the SMTP host, username, port and SSL/TLS settings
shown there. PHP 8.2 or newer with OpenSSL enabled is recommended.

Official guide: https://docs.cpanel.net/cpanel/email/set-up-mail-client/

## 2. Configure the server

Copy `deploy/monarch-mail-config.example.php`, rename the copy to
`monarch-mail-config.php`, and upload it to your cPanel HOME folder:

```text
/home/CPANEL_USERNAME/monarch-mail-config.php
/home/CPANEL_USERNAME/public_html/mon/index.html
/home/CPANEL_USERNAME/public_html/mon/api/contact.php
/home/CPANEL_USERNAME/public_html/mon/api/lib/phpmailer/PHPMailer.php
```

Edit the server configuration using cPanel File Manager. Set the actual SMTP host,
mailbox username, mailbox password, From address, and receiving inbox. Default
encryption is `smtps` with port `465`. If the host specifies STARTTLS, use
`starttls` with port `587`. Keep certificate verification enabled.

`allowed_origins` must contain the exact website origin, such as
`https://wardtrix.blizweb.com`, without `/mon/` or a trailing slash. Add both `www`
and non-`www` origins if your final site can be visited through both.

Keep the real configuration outside `public_html`, outside `dist`, and out of
React environment variables. Prefer file permissions `600` if PHP runs as your
cPanel user. You do not need to paste a mailbox password into chat.

If your domain's document root is not `public_html/mon/`, configure the server
environment variable `MONARCH_MAIL_CONFIG` to the absolute private config path,
or update `$configPath` in `public/api/contact.php` and rebuild.

## 3. Upload the website

Run `npm run build`, then upload the CONTENTS of `dist` to `public_html/mon/`.
Upload the `api` folder and all hidden `.htaccess` files along with the React
assets. The PHP mailer is included; Composer is not required on the server.
Alternatively, upload `deploy/monarch-cpanel.zip` and extract its contents into
`public_html/mon/`. The ZIP includes the API and `.htaccess` files, but does not
include your private mailbox configuration.
Do not overwrite your private mailbox configuration during future site uploads.

Vite's development and preview servers do not execute PHP. The final end-to-end
test must use PHP hosting (or a local PHP server) with valid SMTP settings.

## 4. Try an enquiry

1. Open `https://wardtrix.blizweb.com/mon/contact-us/` and refresh with Ctrl+F5.
2. Submit a short enquiry using an email address you can reply to.
3. Confirm the success message and check the receiving mailbox, including Spam.
4. Reply to the enquiry and confirm it addresses the visitor's email.

The form reports success only after the SMTP server accepts the message. Delivery
into the inbox still depends on your mail provider and sender-domain DNS settings.

## If it fails

- Missing or incomplete private configuration returns an unavailable message.
- Check cPanel's PHP error log for entries beginning `[Monarch contact]`.
- Confirm PHP OpenSSL is enabled and your host permits outgoing SMTP connections.
- Verify SMTP host, mailbox credentials, encryption, port, sender address, and
  `allowed_origins`. Use your hosting provider's settings rather than guessing.
- Check cPanel **Email Deliverability** for SPF/DKIM if messages arrive in Spam.
- The form allows five valid attempts per IP address per 15 minutes. Failed SMTP
  attempts count too. A 429 response means to wait or use another connection.
- The server's temporary directory must be writable for request counters.
- A browser request to the PHP URL without a form submission returns JSON and
  HTTP 405. If PHP source downloads, stop and have the host enable PHP handling.

PHPMailer source and license: https://github.com/PHPMailer/PHPMailer

## Local checks

`npm run test:contact` runs offline validation and PHPMailer message-construction
checks using PHP CLI. It does not send mail or verify your hosting's SMTP service.

<?php
// Backend OTP Mailer (Requires a PHP server such as Laragon/Apache/VPS — does NOT run on GitHub Pages)
header('Content-Type: application/json');

function loadEnvFile($path) {
    if (!file_exists($path)) return;
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || strpos($trimmed, '#') === 0) continue;
        $parts = explode('=', $trimmed, 2);
        if (count($parts) === 2) {
            $key = trim($parts[0]);
            $val = trim($parts[1]);
            $val = trim($val, "\"'");
            $_ENV[$key] = $val;
        }
    }
}

function smtpReadResponse($fp) {
    $data = '';
    while ($str = fgets($fp, 515)) {
        $data .= $str;
        if (isset($str[3]) && $str[3] === ' ') break;
    }
    return $data;
}

function smtpExpect($fp, $expectedCode) {
    $res = smtpReadResponse($fp);
    if (strpos($res, (string)$expectedCode) !== 0) {
        throw new Exception('SMTP error: ' . trim($res));
    }
    return $res;
}

function sendViaBuiltInSmtp($host, $port, $user, $pass, $fromName, $toEmail, $subject, $body) {
    $fp = @stream_socket_client("tcp://{$host}:{$port}", $errno, $errstr, 15);
    if (!$fp) {
        throw new Exception("Cannot connect to SMTP server: {$errstr}");
    }
    stream_set_timeout($fp, 15);

    smtpExpect($fp, 220);
    fwrite($fp, "EHLO localhost\r\n");
    smtpExpect($fp, 250);

    fwrite($fp, "STARTTLS\r\n");
    smtpExpect($fp, 220);

    if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
        fclose($fp);
        throw new Exception('TLS encryption failed');
    }

    fwrite($fp, "EHLO localhost\r\n");
    smtpExpect($fp, 250);

    fwrite($fp, "AUTH LOGIN\r\n");
    smtpExpect($fp, 334);
    fwrite($fp, base64_encode($user) . "\r\n");
    smtpExpect($fp, 334);
    fwrite($fp, base64_encode($pass) . "\r\n");
    smtpExpect($fp, 235);

    fwrite($fp, "MAIL FROM:<{$user}>\r\n");
    smtpExpect($fp, 250);
    fwrite($fp, "RCPT TO:<{$toEmail}>\r\n");
    smtpExpect($fp, 250);
    fwrite($fp, "DATA\r\n");
    smtpExpect($fp, 354);

    $headers = [
        "From: {$fromName} <{$user}>",
        "To: <{$toEmail}>",
        "Subject: {$subject}",
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8"
    ];
    $message = implode("\r\n", $headers) . "\r\n\r\n" . str_replace("\n.", "\n..", $body) . "\r\n.\r\n";
    fwrite($fp, $message);
    smtpExpect($fp, 250);

    fwrite($fp, "QUIT\r\n");
    fclose($fp);
}

loadEnvFile(__DIR__ . '/../.env');

$smtpHost = $_ENV['SMTP_HOST'] ?? getenv('SMTP_HOST') ?: 'smtp.gmail.com';
$smtpPort = (int)($_ENV['SMTP_PORT'] ?? getenv('SMTP_PORT') ?: 587);
$smtpUser = $_ENV['SMTP_USER'] ?? getenv('SMTP_USER') ?: '';
$smtpPass = $_ENV['SMTP_PASS'] ?? getenv('SMTP_PASS') ?: '';
$fromName = $_ENV['SMTP_FROM_NAME'] ?? getenv('SMTP_FROM_NAME') ?: 'Academic Portal';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

if (empty($smtpUser) || empty($smtpPass)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'SMTP credentials not configured in .env']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true) ?: $_POST;
$toEmail = filter_var(trim($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$otpCode = preg_replace('/\D/', '', $input['otp'] ?? '');

if (!$toEmail || strlen($otpCode) !== 6) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Valid email and 6-digit OTP are required']);
    exit;
}

$subject = 'Academic Portal - Password Reset OTP';
$body    = "Your 6-digit verification code is: {$otpCode}\n\nThis code expires in 5 minutes.";

$autoload = __DIR__ . '/../vendor/autoload.php';
try {
    if (file_exists($autoload)) {
        require $autoload;
        $mail = new PHPMailer\PHPMailer\PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = $smtpHost;
        $mail->SMTPAuth   = true;
        $mail->Username   = $smtpUser;
        $mail->Password   = $smtpPass;
        $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = $smtpPort;

        $mail->setFrom($smtpUser, $fromName);
        $mail->addAddress($toEmail);
        $mail->Subject = $subject;
        $mail->Body    = $body;
        $mail->send();
    } else {
        sendViaBuiltInSmtp($smtpHost, $smtpPort, $smtpUser, $smtpPass, $fromName, $toEmail, $subject, $body);
    }

    echo json_encode(['success' => true, 'message' => 'OTP email sent successfully']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email']);
}

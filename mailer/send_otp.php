<?php
// Backend OTP Mailer (Requires a PHP server such as Laragon/Apache/VPS — does NOT run on GitHub Pages)
header('Content-Type: application/json');

function loadEnvFile($path) {
    if (!file_exists($path)) return;
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) continue;
        $parts = explode('=', $trimmed, 2);
        if (count($parts) === 2) {
            $_ENV[trim($parts[0])] = trim($parts[1]);
        }
    }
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

// Requires PHPMailer (composer require phpmailer/phpmailer)
$autoload = __DIR__ . '/../vendor/autoload.php';
if (!file_exists($autoload)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Install PHPMailer via: composer require phpmailer/phpmailer']);
    exit;
}

require $autoload;

$mail = new PHPMailer\PHPMailer\PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = $smtpHost;
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtpUser;
    $mail->Password   = $smtpPass;
    $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = $smtpPort;

    $mail->setFrom($smtpUser, $fromName);
    $mail->addAddress($toEmail);
    $mail->Subject = 'Academic Portal - Password Reset OTP';
    $mail->Body    = "Your 6-digit verification code is: {$otpCode}\n\nThis code expires in 5 minutes.";

    $mail->send();
    echo json_encode(['success' => true, 'message' => 'OTP email sent successfully']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email']);
}

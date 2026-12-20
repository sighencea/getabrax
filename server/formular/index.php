<?php
/* Contact and demo-request endpoint for getabrax.com.
   The website is a static Vite build (Vercel) and cannot send mail itself.
   This script is deployed on the one.com webspace under its own subdomain
   (https://contactform.abrax.one/) and receives the form data that
   src/components/pages/ContactPage.tsx posts via fetch() as FormData.
   It always answers with JSON; the page only evaluates the HTTP status
   (2xx = confirmation, anything else = error with the e-mail fallback).
   No declare(strict_types=1): some hosts' mail() hooks pass the fifth
   parameter as null to the native function, which throws under strict types. */

const RECIPIENT = 'info@abrax.one';
// Must equal the subdomain's "Outgoing Site Email" in the one.com panel: one.com
// rewrites the envelope sender to that address, and abrax.one's SPF record
// already includes _custspf.one.com, so mail from the webspace passes SPF.
const SENDER = 'info@abrax.one';
const SENDER_NAME = 'Abrax Website';
const ALLOWED_ORIGINS = ['https://getabrax.com', 'https://www.getabrax.com'];

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$originAllowed = in_array($origin, ALLOWED_ORIGINS, true);
if ($originAllowed) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  respond(405, 'method_not_allowed');
}
if (!$originAllowed) {
  respond(403, 'forbidden');
}

// Honeypot: bots get an apparently successful answer so they do not adapt.
if (field('_gotcha', 10) !== '') {
  respond(200, '');
}

$name    = singleLine(field('name', 200));
$company = singleLine(field('company', 200));
$email   = singleLine(field('email', 254));
$phone   = singleLine(field('phone', 60));
$topic   = singleLine(field('topic', 40));
$lang    = singleLine(field('lang', 5));
$message = multiLine(field('message', 10000));

if ($name === '' || $message === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
  respond(400, 'validation');
}

$topicLabels = [
  'demo'     => 'Demo-Anfrage',
  'question' => 'Frage zu Abrax',
  'pricing'  => 'Frage zu Preisen',
  'other'    => 'Sonstiges',
];
$topicLabel = $topicLabels[$topic] ?? 'Anfrage';

$subject = $topicLabel . ' über getabrax.com' . ($company !== '' ? ': ' . $company : '');

$body = $topicLabel . " über das Kontaktformular auf getabrax.com\n\n"
  . "Name:     " . $name . "\n"
  . "Firma:    " . ($company !== '' ? $company : '-') . "\n"
  . "E-Mail:   " . $email . "\n"
  . "Telefon:  " . ($phone !== '' ? $phone : '-') . "\n"
  . "Anliegen: " . $topicLabel . "\n"
  . "Sprache:  " . ($lang !== '' ? $lang : '-') . "\n\n"
  . "Nachricht:\n" . $message . "\n\n"
  . "--\nGesendet am " . date('d.m.Y H:i') . " Uhr, IP " . ($_SERVER['REMOTE_ADDR'] ?? 'unbekannt') . "\n";

$headers = [
  'From: ' . mb_encode_mimeheader(SENDER_NAME, 'UTF-8') . ' <' . SENDER . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];

$encodedSubject = mb_encode_mimeheader($subject, 'UTF-8');
$headerString = implode("\r\n", $headers);

$sent = mail(RECIPIENT, $encodedSubject, $body, $headerString);

if (!$sent) {
  error_log('getabrax formular: mail() failed for request from ' . $email);
  respond(500, 'mail_failed');
}

respond(200, '');

function field(string $key, int $max): string {
  $value = $_POST[$key] ?? '';
  if (!is_string($value)) {
    return '';
  }
  return mb_substr(trim($value), 0, $max, 'UTF-8');
}

// Single-line fields end up in mail headers: strip line breaks and control
// characters (header injection).
function singleLine(string $value): string {
  return trim((string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value));
}

function multiLine(string $value): string {
  $value = str_replace(["\r\n", "\r"], "\n", $value);
  return trim((string) preg_replace('/[^\P{C}\n\t]+/u', '', $value));
}

function respond(int $status, string $error): void {
  http_response_code($status);
  echo json_encode($error === '' ? ['ok' => true] : ['ok' => false, 'error' => $error]);
  exit;
}

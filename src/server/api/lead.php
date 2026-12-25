<?php
declare(strict_types=1);
require __DIR__ . '/../admin/_lib/bootstrap.php';

// A copy of each contact form message, so enquiries can be followed up in the admin.
// The email through FormSubmit stays the main route; this only adds a record.
only_post();
if (!within_limit('lead', 10, 3600)) {
    json_out(['error' => 'Too many tries.'], 429);
}

$in = read_json();
$name = clean($in['name'] ?? '', 120);
$message = clean($in['message'] ?? '', 4000);
$email = clean($in['email'] ?? '', 160);
if ($name === '' || $message === '') {
    json_out(['error' => 'Missing details.'], 422);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $email = '';
}
$page = clean($in['page'] ?? '', 120);

db()->prepare(
    'INSERT INTO leads (created_at, updated_at, source, name, email, service, budget, message, page)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
)->execute([now(), now(), 'website form', $name, $email, clean($in['service'] ?? '', 120), clean($in['budget'] ?? '', 80), $message, $page]);

json_out(['ok' => true]);

<?php
declare(strict_types=1);
require __DIR__ . '/../admin/_lib/bootstrap.php';

// A client's feedback from the /review page. It waits for approval in the admin.
only_post();
if (!within_limit('review', 6, 3600)) {
    json_out(['error' => 'Too many tries. Please try again later.'], 429);
}

$in = read_json();
if (($in['hp'] ?? '') !== '') {
    json_out(['ok' => true]); // a bot: say yes, store nothing
}

$name = clean($in['name'] ?? '', 120);
$worked = clean($in['worked'] ?? '', 3000);
$permission = (string) ($in['permission'] ?? '');
$email = clean($in['email'] ?? '', 160);
$rating = (int) ($in['rating'] ?? 0);

if ($name === '' || mb_strlen($worked) < 20 || !in_array($permission, ['named', 'anonymous', 'private'], true)) {
    json_out(['error' => 'Please fill in your name, your feedback and how we may use it.'], 422);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $email = '';
}
if ($rating < 1 || $rating > 5) {
    $rating = null;
}

db()->prepare(
    'INSERT INTO reviews (created_at, source, name, company, project, email, rating, worked, better, permission)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
)->execute([
    now(), 'form', $name, clean($in['company'] ?? '', 160), clean($in['project'] ?? '', 200),
    $email, $rating, $worked, clean($in['better'] ?? '', 3000), $permission,
]);

json_out(['ok' => true]);

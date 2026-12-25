<?php
declare(strict_types=1);
require __DIR__ . '/../admin/_lib/bootstrap.php';

// The approved feedback that may appear on the website. Only what the client allowed.
header('Cache-Control: public, max-age=300');
$rows = db()->query(
    "SELECT name, company, project, rating, worked, permission FROM reviews
     WHERE status = 'approved' AND permission IN ('named', 'anonymous')
     ORDER BY featured DESC, approved_at DESC LIMIT 12"
)->fetchAll();

$out = [];
foreach ($rows as $row) {
    $named = $row['permission'] === 'named';
    $out[] = [
        'text' => $row['worked'],
        'rating' => $row['rating'] !== null ? (int) $row['rating'] : null,
        'name' => $named ? $row['name'] : 'A client',
        'company' => $named ? $row['company'] : '',
        'project' => $named ? $row['project'] : '',
    ];
}
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
echo json_encode(['reviews' => $out], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

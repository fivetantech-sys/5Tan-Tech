<?php
declare(strict_types=1);
require __DIR__ . '/../admin/_lib/bootstrap.php';

// Counts page views without cookies, IP addresses or any identifier: only the day, the
// page, and the site the visitor came from. Robots and the admin are not counted.
only_post();
$agent = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
if ($agent === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|curl|wget|python|monitor|preview|facebookexternalhit/i', $agent)) {
    json_out(['ok' => true]);
}
if (!within_limit('hit', 300, 3600)) {
    json_out(['ok' => true]);
}

$in = read_json(2000);
$path = is_string($in['p'] ?? null) ? $in['p'] : '/';
$path = '/' . trim($path, '/');
if (!preg_match('#^/[A-Za-z0-9/_.\-]{0,120}$#', $path) || str_starts_with($path, '/admin') || str_contains($path, '..')) {
    json_out(['ok' => true]);
}
// Only real pages are counted, so nobody can fill the table with made-up addresses.
$root = rtrim((string) ($_SERVER['DOCUMENT_ROOT'] ?? ''), '/\\');
if ($path !== '/' && !is_file($root . $path . '/index.html')) {
    json_out(['ok' => true]);
}

$first = !empty($in['f']);
$ref = 'direct';
if ($first && is_string($in['r'] ?? null) && $in['r'] !== '') {
    $host = strtolower((string) parse_url($in['r'], PHP_URL_HOST));
    $own = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
    $host = preg_replace('/^www\./', '', $host);
    if ($host !== '' && $host !== $own && preg_match('/^[a-z0-9.\-]{1,60}$/', $host)) {
        $ref = $host;
    }
}

db()->prepare(
    'INSERT INTO hits (day, path, ref, views, visits) VALUES (?, ?, ?, 1, ?)
     ON CONFLICT(day, path, ref) DO UPDATE SET views = views + 1, visits = visits + excluded.visits'
)->execute([gmdate('Y-m-d'), $path, $first ? $ref : 'internal', $first ? 1 : 0]);

json_out(['ok' => true]);

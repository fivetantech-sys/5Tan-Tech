<?php
declare(strict_types=1);

/** Shows a stored UTC time in Pakistan time. */
function when(?string $utc): string
{
    if (!$utc) {
        return '';
    }
    try {
        $date = new DateTimeImmutable($utc, new DateTimeZone('UTC'));
        return $date->setTimezone(new DateTimeZone('Asia/Karachi'))->format('j M Y, H:i');
    } catch (Throwable) {
        return $utc;
    }
}

function flash(?string $message = null, string $kind = 'ok'): ?array
{
    start_session();
    if ($message !== null) {
        $_SESSION['flash'] = ['text' => $message, 'kind' => $kind];
        return null;
    }
    $note = $_SESSION['flash'] ?? null;
    unset($_SESSION['flash']);
    return $note;
}

function go(string $query = ''): never
{
    header('Location: /admin' . ($query !== '' ? '?' . $query : ''), true, 303);
    exit;
}

function page_start(string $title, string $active = ''): void
{
    $pendingReviews = (int) db()->query("SELECT COUNT(*) FROM reviews WHERE status = 'pending'")->fetchColumn();
    $newLeads = (int) db()->query("SELECT COUNT(*) FROM leads WHERE status = 'new'")->fetchColumn();
    $nav = [
        'dashboard' => ['Dashboard', 0],
        'reviews' => ['Reviews', $pendingReviews],
        'leads' => ['Leads', $newLeads],
        'traffic' => ['Traffic', 0],
        'account' => ['Account', 0],
    ];
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">';
    echo '<meta name="robots" content="noindex, nofollow"><title>' . h($title) . ' | 5Tan admin</title>';
    echo '<link rel="stylesheet" href="/admin/admin.css"></head><body>';
    echo '<header class="top"><a class="brand" href="/admin">5Tan Solutions <span>admin</span></a><nav aria-label="Admin">';
    foreach ($nav as $key => [$label, $count]) {
        $class = $key === $active ? ' class="on"' : '';
        echo '<a' . $class . ' href="/admin?p=' . h($key) . '">' . h($label);
        if ($count > 0) {
            echo ' <b class="badge">' . $count . '</b>';
        }
        echo '</a>';
    }
    echo '</nav><form method="post" action="/admin?p=logout" class="inline">' . csrf_field() . '<button class="link" type="submit">Sign out</button></form></header><main>';
    if ($note = flash()) {
        echo '<p class="note ' . h($note['kind']) . '" role="status">' . h($note['text']) . '</p>';
    }
    echo '<h1>' . h($title) . '</h1>';
}

function page_end(): void
{
    echo '</main><script src="/admin/admin.js"></script></body></html>';
}

function plain_start(string $title): void
{
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">';
    echo '<meta name="robots" content="noindex, nofollow"><title>' . h($title) . ' | 5Tan admin</title><link rel="stylesheet" href="/admin/admin.css"></head>';
    echo '<body class="plain"><main class="card narrow"><p class="brand dark">5Tan Solutions <span>admin</span></p><h1>' . h($title) . '</h1>';
    if ($note = flash()) {
        echo '<p class="note ' . h($note['kind']) . '" role="alert">' . h($note['text']) . '</p>';
    }
}

function plain_end(): void
{
    echo '</main><script src="/admin/admin.js"></script></body></html>';
}

function stars(?int $n): string
{
    return $n ? str_repeat('★', $n) . str_repeat('☆', 5 - $n) : '–';
}

function select_options(array $options, string $current): string
{
    $out = '';
    foreach ($options as $value => $label) {
        $out .= '<option value="' . h($value) . '"' . ($value === $current ? ' selected' : '') . '>' . h($label) . '</option>';
    }
    return $out;
}

const PERMISSIONS = [
    'named' => 'May publish with name and company',
    'anonymous' => 'May publish without name',
    'private' => 'Private, do not publish',
];
const REVIEW_STATUS = ['pending' => 'Waiting for approval', 'approved' => 'Shown on the website', 'hidden' => 'Hidden'];
const LEAD_STATUS = ['new' => 'New', 'contacted' => 'Contacted', 'talking' => 'In talks', 'won' => 'Won', 'lost' => 'Lost'];

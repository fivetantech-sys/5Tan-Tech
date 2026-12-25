<?php
declare(strict_types=1);

require __DIR__ . '/_lib/bootstrap.php';
require __DIR__ . '/_lib/layout.php';
require __DIR__ . '/_lib/pages.php';

admin_headers();
start_session();

$page = (string) ($_GET['p'] ?? 'dashboard');
$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';

// First visit (or after a reset): create the one admin, with a code read from the server's data folder.
if (!admin_exists()) {
    page_setup($post);
    exit;
}

if ($page === 'login') {
    page_login($post);
    exit;
}

$admin = current_admin();
if (!$admin) {
    go('p=login');
}

if ($page === 'logout') {
    if ($post) {
        check_csrf();
        $_SESSION = [];
        session_destroy();
    }
    go('p=login');
}

if ($post) {
    check_csrf();
    handle_post($admin);
    exit;
}

match ($page) {
    'reviews' => page_reviews(),
    'review' => page_review(),
    'review-new' => page_review_new(),
    'leads' => page_leads(),
    'lead' => page_lead(),
    'lead-new' => page_lead_new(),
    'leads-export' => export_leads(),
    'traffic' => page_traffic(),
    'account' => page_account(),
    default => page_dashboard(),
};

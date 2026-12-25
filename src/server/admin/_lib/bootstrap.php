<?php
declare(strict_types=1);

/*
 * Shared code for the admin and the public API. Nothing secret lives in this file:
 * the database, the login hash and the random keys are created on the server, in a
 * folder the web cannot read and that deploys never touch.
 */

const SESSION_IDLE_SECONDS = 7200;      // signed out after 2 hours without activity
const SESSION_MAX_SECONDS = 43200;      // and always after 12 hours
const LOGIN_MAX_FAILS = 5;              // per 15 minutes, per visitor and name
const LOGIN_WINDOW = 900;

function is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
}

/** The folder for the database and keys: outside the web folder when the host allows it. */
function data_dir(): string
{
    static $dir = null;
    if ($dir !== null) {
        return $dir;
    }
    $candidates = [];
    $env = getenv('FIVETAN_DATA_DIR');
    if ($env) {
        $candidates[] = $env;
    }
    $root = rtrim((string) ($_SERVER['DOCUMENT_ROOT'] ?? ''), '/\\');
    if ($root !== '') {
        $candidates[] = dirname($root) . '/5tan-data';
        $candidates[] = $root . '/_data';
    }
    foreach ($candidates as $path) {
        if ((is_dir($path) || @mkdir($path, 0700, true)) && is_writable($path)) {
            if (!is_file($path . '/.htaccess')) {
                @file_put_contents($path . '/.htaccess', "Require all denied\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
            }
            return $dir = $path;
        }
    }
    http_response_code(500);
    exit('The data folder is not writable.');
}

/** A random key made once on the server and kept in the data folder. */
function secret(): string
{
    static $key = null;
    if ($key !== null) {
        return $key;
    }
    $file = data_dir() . '/secret.key';
    if (!is_file($file)) {
        @file_put_contents($file, bin2hex(random_bytes(32)), LOCK_EX);
        @chmod($file, 0600);
    }
    return $key = trim((string) file_get_contents($file));
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }
    $pdo = new PDO('sqlite:' . data_dir() . '/site.sqlite', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec('PRAGMA busy_timeout = 5000');
    $pdo->exec('PRAGMA foreign_keys = ON');
    $pdo->exec(<<<'SQL'
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS attempts (
  key TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_key ON attempts (key, at);
CREATE TABLE IF NOT EXISTS rate (
  key TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS rate_key ON rate (key, at);
CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'form',
  name TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  project TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  rating INTEGER,
  worked TEXT NOT NULL,
  better TEXT NOT NULL DEFAULT '',
  permission TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  featured INTEGER NOT NULL DEFAULT 0,
  approved_at TEXT
);
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website',
  name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  service TEXT NOT NULL DEFAULT '',
  budget TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  notes TEXT NOT NULL DEFAULT '',
  page TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS hits (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  ref TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  visits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, path, ref)
);
SQL);
    return $pdo;
}

function now(): string
{
    return gmdate('Y-m-d H:i:s');
}

/** Escapes text for HTML. Everything printed goes through this. */
function h(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** The visitor, as a keyed hash: enough to limit abuse, not enough to identify anyone. */
function visitor_hash(): string
{
    return substr(hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), secret()), 0, 24);
}

/** True while the visitor is under the limit; counts this call. */
function within_limit(string $name, int $max, int $seconds): bool
{
    $pdo = db();
    $key = $name . ':' . visitor_hash();
    $since = time() - $seconds;
    $pdo->prepare('DELETE FROM rate WHERE at < ?')->execute([time() - 86400]);
    $count = $pdo->prepare('SELECT COUNT(*) FROM rate WHERE key = ? AND at >= ?');
    $count->execute([$key, $since]);
    if ((int) $count->fetchColumn() >= $max) {
        return false;
    }
    $pdo->prepare('INSERT INTO rate (key, at) VALUES (?, ?)')->execute([$key, time()]);
    return true;
}

function json_out(array $data, int $code = 200): never
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** The JSON a page sent, limited in size. Returns an empty array when it is not valid. */
function read_json(int $maxBytes = 20000): array
{
    $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
    if ($raw === false || strlen($raw) > $maxBytes) {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

/** A trimmed string from user input, cut to a length, without control characters. */
function clean(mixed $value, int $max): string
{
    $text = is_string($value) ? $value : '';
    $text = preg_replace('/[^\P{C}\n\t]/u', '', $text) ?? '';
    $text = trim($text);
    return mb_substr($text, 0, $max);
}

function only_post(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        json_out(['error' => 'Use POST.'], 405);
    }
    // Same-site pages only. A page on another site cannot send here.
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '') {
        $host = parse_url($origin, PHP_URL_HOST);
        $own = $_SERVER['HTTP_HOST'] ?? '';
        $own = preg_replace('/:\d+$/', '', $own);
        if (!$host || strcasecmp($host, (string) $own) !== 0) {
            json_out(['error' => 'Not allowed.'], 403);
        }
    }
}

/* ---------- admin session, sign-in and forms ---------- */

function admin_headers(): void
{
    header('X-Robots-Tag: noindex, nofollow');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: no-referrer');
    header("Content-Security-Policy: default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
    if (is_https()) {
        header('Strict-Transport-Security: max-age=31536000');
    }
}

function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    session_name('fivetan_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/admin',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_save_path(data_dir() . '/sessions');
    if (!is_dir(data_dir() . '/sessions')) {
        @mkdir(data_dir() . '/sessions', 0700, true);
    }
    session_start();
}

function admin_exists(): bool
{
    // An empty file named reset-admin.txt in the data folder allows a new admin to be set up.
    if (is_file(data_dir() . '/reset-admin.txt')) {
        return false;
    }
    return (int) db()->query('SELECT COUNT(*) FROM admins')->fetchColumn() > 0;
}

function current_admin(): ?array
{
    start_session();
    if (empty($_SESSION['admin_id'])) {
        return null;
    }
    $started = (int) ($_SESSION['started'] ?? 0);
    $last = (int) ($_SESSION['last'] ?? 0);
    if (time() - $last > SESSION_IDLE_SECONDS || time() - $started > SESSION_MAX_SECONDS) {
        $_SESSION = [];
        session_destroy();
        return null;
    }
    $_SESSION['last'] = time();
    $row = db()->prepare('SELECT id, username FROM admins WHERE id = ?');
    $row->execute([(int) $_SESSION['admin_id']]);
    return $row->fetch() ?: null;
}

function sign_in_session(int $id): void
{
    start_session();
    session_regenerate_id(true);
    $_SESSION = ['admin_id' => $id, 'started' => time(), 'last' => time(), 'csrf' => bin2hex(random_bytes(24))];
}

function csrf_token(): string
{
    start_session();
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(24));
    }
    return (string) $_SESSION['csrf'];
}

function csrf_field(): string
{
    return '<input type="hidden" name="csrf" value="' . h(csrf_token()) . '">';
}

function check_csrf(): void
{
    $sent = (string) ($_POST['csrf'] ?? '');
    if ($sent === '' || !hash_equals(csrf_token(), $sent)) {
        http_response_code(403);
        exit('This page expired. Go back, reload it and try again.');
    }
}

/** Failed sign-ins for this visitor and name in the last 15 minutes. */
function recent_failures(string $username): int
{
    $key = 'login:' . visitor_hash() . ':' . strtolower($username);
    $stmt = db()->prepare('SELECT COUNT(*) FROM attempts WHERE key = ? AND at >= ?');
    $stmt->execute([$key, time() - LOGIN_WINDOW]);
    return (int) $stmt->fetchColumn();
}

function record_failure(string $username): void
{
    $key = 'login:' . visitor_hash() . ':' . strtolower($username);
    db()->prepare('INSERT INTO attempts (key, at) VALUES (?, ?)')->execute([$key, time()]);
    db()->prepare('DELETE FROM attempts WHERE at < ?')->execute([time() - 86400]);
}

/** Why a password is not accepted, or null when it is fine. */
function password_problem(string $password): ?string
{
    if (mb_strlen($password) < 12) {
        return 'Use at least 12 characters. A few random words joined together is a good choice.';
    }
    if (mb_strlen($password) > 200) {
        return 'That password is too long.';
    }
    if (preg_match('/^(.)\1+$/u', $password) || in_array(strtolower($password), ['password1234', '123456789012', 'qwertyuiopas'], true)) {
        return 'That password is too easy to guess.';
    }
    return null;
}

/** The one-time code that allows the first admin to be created. Read it from the data folder. */
function setup_code(): string
{
    $file = data_dir() . '/setup-code.txt';
    if (!is_file($file)) {
        @file_put_contents($file, strtoupper(bin2hex(random_bytes(5))), LOCK_EX);
        @chmod($file, 0600);
    }
    return trim((string) file_get_contents($file));
}

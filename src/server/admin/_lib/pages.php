<?php
declare(strict_types=1);

/* ---------- first setup and sign-in ---------- */

function page_setup(bool $post): void
{
    $code = setup_code();
    if ($post) {
        check_csrf();
        $sent = strtoupper(trim((string) ($_POST['code'] ?? '')));
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');
        $again = (string) ($_POST['again'] ?? '');
        $error = null;
        if (!within_limit('setup', 8, 900)) {
            $error = 'Too many tries. Wait a few minutes.';
        } elseif (!hash_equals($code, $sent)) {
            $error = 'The setup code is not right.';
        } elseif (!preg_match('/^[A-Za-z0-9._@-]{3,60}$/', $username)) {
            $error = 'The username needs 3 to 60 letters, numbers or . _ @ -';
        } elseif ($password !== $again) {
            $error = 'The two passwords are not the same.';
        } else {
            $error = password_problem($password);
        }
        if ($error === null) {
            // After a reset the old admin is replaced. Reviews, leads and traffic stay.
            db()->exec('DELETE FROM admins');
            db()->prepare('INSERT INTO admins (username, password_hash, created_at) VALUES (?, ?, ?)')
                ->execute([$username, password_hash($password, PASSWORD_DEFAULT), now()]);
            @unlink(data_dir() . '/setup-code.txt');
            @unlink(data_dir() . '/reset-admin.txt');
            sign_in_session((int) db()->lastInsertId());
            flash('The admin account is ready. Welcome.');
            go();
        }
        flash($error, 'err');
    }
    plain_start('Set up the admin');
    echo '<p class="muted">Create the one admin account. The setup code is in the file <b>setup-code.txt</b> inside the website\'s data folder: open hPanel, File Manager, and look in the folder <b>5tan-data</b> (next to public_html) or in <b>public_html/_data</b>. The file is deleted once the account exists.</p>';
    echo '<form method="post" action="/admin" autocomplete="off">' . csrf_field();
    echo '<label for="code">Setup code</label><input id="code" name="code" type="text" required autocomplete="off">';
    echo '<label for="username">Username</label><input id="username" name="username" type="text" required autocomplete="username">';
    echo '<label for="password">Password (12 characters or more)</label><input id="password" name="password" type="password" required minlength="12" autocomplete="new-password">';
    echo '<label for="again">Repeat the password</label><input id="again" name="again" type="password" required minlength="12" autocomplete="new-password">';
    echo '<p><button type="submit">Create the admin</button></p></form>';
    plain_end();
}

function page_login(bool $post): void
{
    if (current_admin()) {
        go();
    }
    if ($post) {
        check_csrf();
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');
        if (recent_failures($username) >= LOGIN_MAX_FAILS) {
            flash('Too many wrong tries. Wait 15 minutes and try again.', 'err');
        } else {
            $stmt = db()->prepare('SELECT id, password_hash FROM admins WHERE username = ?');
            $stmt->execute([$username]);
            $row = $stmt->fetch();
            // Always check a hash, so a wrong name takes as long as a wrong password.
            $hash = $row['password_hash'] ?? '$2y$10$abcdefghijklmnopqrstuuabcdefghijklmnopqrstuvwxyz01234';
            $ok = password_verify($password, $hash) && $row;
            if ($ok) {
                if (password_needs_rehash($hash, PASSWORD_DEFAULT)) {
                    db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')
                        ->execute([password_hash($password, PASSWORD_DEFAULT), $row['id']]);
                }
                sign_in_session((int) $row['id']);
                go();
            }
            record_failure($username);
            flash('The username or password is not right.', 'err');
        }
    }
    plain_start('Sign in');
    echo '<form method="post" action="/admin?p=login">' . csrf_field();
    echo '<label for="username">Username</label><input id="username" name="username" type="text" required autocomplete="username">';
    echo '<label for="password">Password</label><input id="password" name="password" type="password" required autocomplete="current-password">';
    echo '<p><button type="submit">Sign in</button></p></form>';
    plain_end();
}

/* ---------- actions (every form posts here, with its CSRF token already checked) ---------- */

function handle_post(array $admin): void
{
    $do = (string) ($_POST['do'] ?? '');
    $id = (int) ($_POST['id'] ?? 0);
    $pdo = db();

    switch ($do) {
        case 'review_action':
            $act = (string) ($_POST['act'] ?? '');
            $stmt = $pdo->prepare('SELECT * FROM reviews WHERE id = ?');
            $stmt->execute([$id]);
            $review = $stmt->fetch();
            if (!$review) {
                flash('That review no longer exists.', 'err');
                go('p=reviews');
            }
            if ($act === 'approve') {
                if ($review['permission'] === 'private') {
                    flash('This client asked for it to stay private, so it cannot be published. If they agree later, change the permission first.', 'err');
                } else {
                    $pdo->prepare("UPDATE reviews SET status = 'approved', approved_at = ? WHERE id = ?")->execute([now(), $id]);
                    flash('Approved. It now shows on the website.');
                }
            } elseif ($act === 'hide') {
                $pdo->prepare("UPDATE reviews SET status = 'hidden', featured = 0 WHERE id = ?")->execute([$id]);
                flash('Hidden from the website.');
            } elseif ($act === 'pending') {
                $pdo->prepare("UPDATE reviews SET status = 'pending', featured = 0 WHERE id = ?")->execute([$id]);
                flash('Moved back to waiting.');
            } elseif ($act === 'feature' || $act === 'unfeature') {
                $pdo->prepare("UPDATE reviews SET featured = ? WHERE id = ? AND status = 'approved'")->execute([$act === 'feature' ? 1 : 0, $id]);
                flash($act === 'feature' ? 'It will show first.' : 'No longer shown first.');
            } elseif ($act === 'delete') {
                $pdo->prepare('DELETE FROM reviews WHERE id = ?')->execute([$id]);
                flash('Deleted.');
            }
            go('p=' . (($_POST['back'] ?? '') === 'review' && $act !== 'delete' ? 'review&id=' . $id : 'reviews'));

        case 'review_save':
            $permission = (string) ($_POST['permission'] ?? '');
            if (!isset(PERMISSIONS[$permission])) {
                go('p=reviews');
            }
            $pdo->prepare('UPDATE reviews SET name = ?, company = ?, project = ?, permission = ? WHERE id = ?')
                ->execute([clean($_POST['name'] ?? '', 120), clean($_POST['company'] ?? '', 160), clean($_POST['project'] ?? '', 200), $permission, $id]);
            if ($permission === 'private') {
                $pdo->prepare("UPDATE reviews SET status = 'hidden', featured = 0 WHERE id = ? AND status = 'approved'")->execute([$id]);
            }
            flash('Saved.');
            go('p=review&id=' . $id);

        case 'review_new':
            $permission = (string) ($_POST['permission'] ?? '');
            $name = clean($_POST['name'] ?? '', 120);
            $worked = clean($_POST['worked'] ?? '', 3000);
            if ($name === '' || mb_strlen($worked) < 10 || !isset(PERMISSIONS[$permission])) {
                flash('Please fill in the name, the feedback and the permission.', 'err');
                go('p=review-new');
            }
            $rating = (int) ($_POST['rating'] ?? 0);
            $pdo->prepare('INSERT INTO reviews (created_at, source, name, company, project, email, rating, worked, better, permission) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
                ->execute([now(), 'manual', $name, clean($_POST['company'] ?? '', 160), clean($_POST['project'] ?? '', 200), clean($_POST['email'] ?? '', 160), $rating >= 1 && $rating <= 5 ? $rating : null, $worked, '', $permission]);
            flash('Added. Approve it when you are ready.');
            go('p=review&id=' . $pdo->lastInsertId());

        case 'lead_save':
            $status = (string) ($_POST['status'] ?? '');
            if (!isset(LEAD_STATUS[$status])) {
                go('p=leads');
            }
            $pdo->prepare('UPDATE leads SET status = ?, notes = ?, company = ?, updated_at = ? WHERE id = ?')
                ->execute([$status, clean($_POST['notes'] ?? '', 4000), clean($_POST['company'] ?? '', 160), now(), $id]);
            flash('Saved.');
            go('p=lead&id=' . $id);

        case 'lead_delete':
            $pdo->prepare('DELETE FROM leads WHERE id = ?')->execute([$id]);
            flash('Deleted.');
            go('p=leads');

        case 'lead_new':
            $name = clean($_POST['name'] ?? '', 120);
            if ($name === '') {
                flash('Please give a name.', 'err');
                go('p=lead-new');
            }
            $status = isset(LEAD_STATUS[(string) ($_POST['status'] ?? '')]) ? (string) $_POST['status'] : 'new';
            $pdo->prepare('INSERT INTO leads (created_at, updated_at, source, name, email, company, service, message, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
                ->execute([now(), now(), clean($_POST['source'] ?? '', 60) ?: 'manual', $name, clean($_POST['email'] ?? '', 160), clean($_POST['company'] ?? '', 160), clean($_POST['service'] ?? '', 120), clean($_POST['message'] ?? '', 4000), $status, clean($_POST['notes'] ?? '', 4000)]);
            flash('Lead added.');
            go('p=lead&id=' . $pdo->lastInsertId());

        case 'password':
            $current = (string) ($_POST['current'] ?? '');
            $new = (string) ($_POST['password'] ?? '');
            $again = (string) ($_POST['again'] ?? '');
            $stmt = $pdo->prepare('SELECT password_hash FROM admins WHERE id = ?');
            $stmt->execute([$admin['id']]);
            $hash = (string) $stmt->fetchColumn();
            if (!within_limit('password', 8, 900) || !password_verify($current, $hash)) {
                $problem = 'The current password is not right.';
            } elseif ($new !== $again) {
                $problem = 'The two new passwords are not the same.';
            } else {
                $problem = password_problem($new);
            }
            if ($problem) {
                flash($problem, 'err');
            } else {
                $pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')->execute([password_hash($new, PASSWORD_DEFAULT), $admin['id']]);
                sign_in_session((int) $admin['id']);
                flash('Password changed.');
            }
            go('p=account');
    }
    go();
}

/* ---------- pages ---------- */

function count_of(string $sql, array $args = []): int
{
    $stmt = db()->prepare($sql);
    $stmt->execute($args);
    return (int) $stmt->fetchColumn();
}

function page_dashboard(): void
{
    $pdo = db();
    $d7 = gmdate('Y-m-d', strtotime('-6 days'));
    $d30 = gmdate('Y-m-d', strtotime('-29 days'));

    page_start('Dashboard', 'dashboard');
    echo '<div class="grid">';
    echo '<a class="card stat" href="/admin?p=reviews&amp;s=pending"><b>' . count_of("SELECT COUNT(*) FROM reviews WHERE status = 'pending'") . '</b><span>reviews waiting for approval</span></a>';
    echo '<a class="card stat" href="/admin?p=leads&amp;s=new"><b>' . count_of("SELECT COUNT(*) FROM leads WHERE status = 'new'") . '</b><span>new leads</span></a>';
    echo '<a class="card stat" href="/admin?p=traffic&amp;d=7"><b>' . count_of('SELECT COALESCE(SUM(visits),0) FROM hits WHERE day >= ?', [$d7]) . '</b><span>visits, last 7 days</span></a>';
    echo '<a class="card stat" href="/admin?p=traffic"><b>' . count_of('SELECT COALESCE(SUM(visits),0) FROM hits WHERE day >= ?', [$d30]) . '</b><span>visits, last 30 days</span></a>';
    echo '</div>';

    echo '<div class="two"><div><h2>Latest reviews</h2>';
    $rows = $pdo->query('SELECT id, name, rating, status, created_at FROM reviews ORDER BY id DESC LIMIT 5')->fetchAll();
    if (!$rows) {
        echo '<p class="muted">No reviews yet. Send clients the feedback link below.</p>';
    }
    foreach ($rows as $r) {
        echo '<p><a href="/admin?p=review&amp;id=' . (int) $r['id'] . '">' . h($r['name']) . '</a> <span class="pill ' . h($r['status']) . '">' . h(REVIEW_STATUS[$r['status']] ?? $r['status']) . '</span> <span class="muted small">' . h(stars($r['rating'] !== null ? (int) $r['rating'] : null)) . ' · ' . h(when($r['created_at'])) . '</span></p>';
    }
    echo '</div><div><h2>Latest leads</h2>';
    $rows = $pdo->query('SELECT id, name, service, status, created_at FROM leads ORDER BY id DESC LIMIT 5')->fetchAll();
    if (!$rows) {
        echo '<p class="muted">No leads yet. New contact form messages appear here, and you can add your own.</p>';
    }
    foreach ($rows as $r) {
        echo '<p><a href="/admin?p=lead&amp;id=' . (int) $r['id'] . '">' . h($r['name']) . '</a> <span class="pill ' . h($r['status']) . '">' . h(LEAD_STATUS[$r['status']] ?? $r['status']) . '</span> <span class="muted small">' . h($r['service']) . ' · ' . h(when($r['created_at'])) . '</span></p>';
    }
    echo '</div></div>';

    echo '<h2>Most visited pages, last 30 days</h2>';
    $stmt = $pdo->prepare('SELECT path, SUM(views) v FROM hits WHERE day >= ? GROUP BY path ORDER BY v DESC LIMIT 5');
    $stmt->execute([$d30]);
    $top = $stmt->fetchAll();
    if (!$top) {
        echo '<p class="muted">Nothing counted yet. Page views start appearing once visitors use the live site.</p>';
    } else {
        echo '<table><tbody>';
        foreach ($top as $t) {
            echo '<tr><td>' . h($t['path']) . '</td><td>' . (int) $t['v'] . ' views</td></tr>';
        }
        echo '</tbody></table>';
    }

    $link = 'https://5tansolution.com/review';
    echo '<h2>Ask clients for feedback</h2><div class="card"><p>Send this link to a past client. It opens a short, private form.</p><p class="row"><code>' . h($link) . '</code> <button type="button" class="ghost" data-copy="' . h($link) . '">Copy link</button></p></div>';
    page_end();
}

function page_reviews(): void
{
    $status = (string) ($_GET['s'] ?? '');
    $status = isset(REVIEW_STATUS[$status]) ? $status : '';
    $sql = 'SELECT * FROM reviews' . ($status ? ' WHERE status = :s' : '') . " ORDER BY (status = 'pending') DESC, id DESC LIMIT 200";
    $stmt = db()->prepare($sql);
    $stmt->execute($status ? [':s' => $status] : []);
    $rows = $stmt->fetchAll();

    page_start('Reviews', 'reviews');
    echo '<p class="row"><a class="btn" href="/admin?p=review-new">Add a review</a><span class="muted small">For feedback that came by email or WhatsApp. Only add what the client really wrote.</span></p>';
    echo '<div class="tabs"><a' . ($status === '' ? ' class="on"' : '') . ' href="/admin?p=reviews">All</a>';
    foreach (REVIEW_STATUS as $key => $label) {
        echo '<a' . ($status === $key ? ' class="on"' : '') . ' href="/admin?p=reviews&amp;s=' . h($key) . '">' . h($label) . '</a>';
    }
    echo '</div>';
    if (!$rows) {
        echo '<p class="card muted">Nothing here yet.</p>';
    }
    foreach ($rows as $r) {
        echo '<article class="card gap">';
        echo '<p class="row"><b>' . h($r['name']) . '</b>' . ($r['company'] ? ' <span class="muted">· ' . h($r['company']) . '</span>' : '');
        echo ' <span class="pill ' . h($r['status']) . '">' . h(REVIEW_STATUS[$r['status']] ?? $r['status']) . '</span>';
        echo ' <span class="pill ' . ($r['permission'] === 'private' ? 'private' : '') . '">' . h(PERMISSIONS[$r['permission']] ?? $r['permission']) . '</span>';
        echo ' <span class="muted small">' . h(stars($r['rating'] !== null ? (int) $r['rating'] : null)) . ' · ' . h(when($r['created_at'])) . ($r['source'] === 'manual' ? ' · added by hand' : '') . '</span></p>';
        echo '<p class="quote">' . h($r['worked']) . '</p>';
        echo '<div class="row">';
        review_buttons($r, 'reviews');
        echo '<a class="btn ghost" href="/admin?p=review&amp;id=' . (int) $r['id'] . '">Open</a></div></article>';
    }
    page_end();
}

function review_buttons(array $r, string $back): void
{
    $make = function (string $act, string $label, string $class = '', string $confirm = '') use ($r, $back): void {
        echo '<form method="post" action="/admin" class="inline"' . ($confirm ? ' data-confirm="' . h($confirm) . '"' : '') . '>' . csrf_field();
        echo '<input type="hidden" name="do" value="review_action"><input type="hidden" name="id" value="' . (int) $r['id'] . '"><input type="hidden" name="back" value="' . h($back) . '"><input type="hidden" name="act" value="' . h($act) . '">';
        echo '<button type="submit" class="' . h($class) . '">' . h($label) . '</button></form>';
    };
    if ($r['status'] !== 'approved' && $r['permission'] !== 'private') {
        $make('approve', 'Approve and show', 'good');
    }
    if ($r['status'] === 'approved') {
        $make($r['featured'] ? 'unfeature' : 'feature', $r['featured'] ? 'Stop showing first' : 'Show first', 'ghost');
        $make('hide', 'Hide', 'ghost');
    }
    if ($r['status'] === 'hidden') {
        $make('pending', 'Back to waiting', 'ghost');
    }
    $make('delete', 'Delete', 'danger', 'Delete this review for good?');
}

function page_review(): void
{
    $stmt = db()->prepare('SELECT * FROM reviews WHERE id = ?');
    $stmt->execute([(int) ($_GET['id'] ?? 0)]);
    $r = $stmt->fetch();
    if (!$r) {
        go('p=reviews');
    }
    page_start('Review from ' . $r['name'], 'reviews');
    echo '<p><a href="/admin?p=reviews">&larr; All reviews</a></p>';
    echo '<div class="card"><p class="row"><span class="pill ' . h($r['status']) . '">' . h(REVIEW_STATUS[$r['status']] ?? $r['status']) . '</span> <span class="muted small">' . h(stars($r['rating'] !== null ? (int) $r['rating'] : null)) . ' · received ' . h(when($r['created_at'])) . ($r['source'] === 'manual' ? ' · added by hand' : '') . '</span></p>';
    echo '<h2>What it was like working with us</h2><p class="quote">' . h($r['worked']) . '</p>';
    if ($r['better'] !== '') {
        echo '<h2>What could be better (never shown on the website)</h2><p class="quote">' . h($r['better']) . '</p>';
    }
    if ($r['email'] !== '') {
        echo '<p>Reply to: <a href="mailto:' . h($r['email']) . '">' . h($r['email']) . '</a></p>';
    }
    echo '<div class="row">';
    review_buttons($r, 'review');
    echo '</div></div>';

    echo '<h2>How it will appear</h2><form class="card" method="post" action="/admin">' . csrf_field();
    echo '<input type="hidden" name="do" value="review_save"><input type="hidden" name="id" value="' . (int) $r['id'] . '">';
    echo '<p class="muted small">The words of the feedback cannot be edited here, so a client is never misquoted. Fix a name or company, or change the permission if the client agrees by email.</p>';
    echo '<label for="name">Name</label><input id="name" name="name" type="text" value="' . h($r['name']) . '" required>';
    echo '<label for="company">Company</label><input id="company" name="company" type="text" value="' . h($r['company']) . '">';
    echo '<label for="project">Project</label><input id="project" name="project" type="text" value="' . h($r['project']) . '">';
    echo '<label for="permission">Permission</label><select id="permission" name="permission">' . select_options(PERMISSIONS, $r['permission']) . '</select>';
    echo '<p><button type="submit">Save</button></p></form>';
    page_end();
}

function page_review_new(): void
{
    page_start('Add a review', 'reviews');
    echo '<p><a href="/admin?p=reviews">&larr; All reviews</a></p>';
    echo '<form class="card" method="post" action="/admin">' . csrf_field() . '<input type="hidden" name="do" value="review_new">';
    echo '<p class="muted small">Use this for feedback a client sent by email or WhatsApp. Paste exactly what they wrote, and choose the permission they gave you.</p>';
    echo '<label for="name">Name</label><input id="name" name="name" type="text" required>';
    echo '<label for="company">Company (optional)</label><input id="company" name="company" type="text">';
    echo '<label for="project">Project (optional)</label><input id="project" name="project" type="text">';
    echo '<label for="email">Email (optional)</label><input id="email" name="email" type="email">';
    echo '<label for="rating">Rating (optional)</label><select id="rating" name="rating"><option value="0">No rating</option>';
    foreach ([5, 4, 3, 2, 1] as $n) {
        echo '<option value="' . $n . '">' . $n . ' of 5</option>';
    }
    echo '</select><label for="worked">Their feedback, word for word</label><textarea id="worked" name="worked" required></textarea>';
    echo '<label for="permission">Permission they gave</label><select id="permission" name="permission">' . select_options(PERMISSIONS, 'private') . '</select>';
    echo '<p><button type="submit">Add it</button></p></form>';
    page_end();
}

function page_leads(): void
{
    $status = (string) ($_GET['s'] ?? '');
    $status = isset(LEAD_STATUS[$status]) ? $status : '';
    $q = clean($_GET['q'] ?? '', 80);
    $where = [];
    $args = [];
    if ($status) {
        $where[] = 'status = ?';
        $args[] = $status;
    }
    if ($q !== '') {
        $where[] = "(name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\' OR company LIKE ? ESCAPE '\\' OR message LIKE ? ESCAPE '\\')";
        $like = '%' . str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $q) . '%';
        array_push($args, $like, $like, $like, $like);
    }
    $stmt = db()->prepare('SELECT * FROM leads' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY id DESC LIMIT 300');
    $stmt->execute($args);
    $rows = $stmt->fetchAll();

    page_start('Leads', 'leads');
    echo '<p class="row"><a class="btn" href="/admin?p=lead-new">Add a lead</a><a class="btn ghost" href="/admin?p=leads-export">Download as CSV</a></p>';
    echo '<form method="get" action="/admin" class="row"><input type="hidden" name="p" value="leads"><input type="search" name="q" value="' . h($q) . '" placeholder="Search name, email, company or message" aria-label="Search leads" class="w340"><button type="submit" class="ghost">Search</button></form>';
    echo '<div class="tabs"><a' . ($status === '' ? ' class="on"' : '') . ' href="/admin?p=leads">All</a>';
    foreach (LEAD_STATUS as $key => $label) {
        echo '<a' . ($status === $key ? ' class="on"' : '') . ' href="/admin?p=leads&amp;s=' . h($key) . '">' . h($label) . '</a>';
    }
    echo '</div>';
    if (!$rows) {
        echo '<p class="card muted">No leads here yet.</p>';
    } else {
        echo '<div class="scroll"><table><thead><tr><th>Name</th><th>Interest</th><th>Source</th><th>Status</th><th>Received</th></tr></thead><tbody>';
        foreach ($rows as $r) {
            echo '<tr><td><a href="/admin?p=lead&amp;id=' . (int) $r['id'] . '">' . h($r['name']) . '</a>' . ($r['company'] ? '<br><span class="muted small">' . h($r['company']) . '</span>' : '') . '</td>';
            echo '<td>' . h($r['service'] ?: '–') . '</td><td>' . h($r['source']) . '</td><td><span class="pill ' . h($r['status']) . '">' . h(LEAD_STATUS[$r['status']] ?? $r['status']) . '</span></td><td class="small">' . h(when($r['created_at'])) . '</td></tr>';
        }
        echo '</tbody></table></div>';
    }
    page_end();
}

function page_lead(): void
{
    $stmt = db()->prepare('SELECT * FROM leads WHERE id = ?');
    $stmt->execute([(int) ($_GET['id'] ?? 0)]);
    $r = $stmt->fetch();
    if (!$r) {
        go('p=leads');
    }
    page_start($r['name'], 'leads');
    echo '<p><a href="/admin?p=leads">&larr; All leads</a></p><div class="two"><div class="card">';
    echo '<p class="small muted">Received ' . h(when($r['created_at'])) . ' · ' . h($r['source']) . ($r['page'] ? ' · from ' . h($r['page']) : '') . '</p>';
    if ($r['email']) {
        echo '<p>Email: <a href="mailto:' . h($r['email']) . '">' . h($r['email']) . '</a></p>';
    }
    if ($r['service']) {
        echo '<p>Interested in: <b>' . h($r['service']) . '</b></p>';
    }
    if ($r['budget']) {
        echo '<p>Budget: ' . h($r['budget']) . '</p>';
    }
    echo '<h2>Message</h2><p class="quote">' . h($r['message'] ?: 'No message.') . '</p></div>';
    echo '<form class="card" method="post" action="/admin">' . csrf_field() . '<input type="hidden" name="do" value="lead_save"><input type="hidden" name="id" value="' . (int) $r['id'] . '">';
    echo '<label for="status">Status</label><select id="status" name="status">' . select_options(LEAD_STATUS, $r['status']) . '</select>';
    echo '<label for="company">Company</label><input id="company" name="company" type="text" value="' . h($r['company']) . '">';
    echo '<label for="notes">Notes (only you see these)</label><textarea id="notes" name="notes">' . h($r['notes']) . '</textarea>';
    echo '<p class="row"><button type="submit">Save</button></p></form></div>';
    echo '<form method="post" action="/admin" class="gap" data-confirm="Delete this lead for good?">' . csrf_field() . '<input type="hidden" name="do" value="lead_delete"><input type="hidden" name="id" value="' . (int) $r['id'] . '"><button type="submit" class="danger">Delete this lead</button></form>';
    page_end();
}

function page_lead_new(): void
{
    page_start('Add a lead', 'leads');
    echo '<p><a href="/admin?p=leads">&larr; All leads</a></p>';
    echo '<form class="card" method="post" action="/admin">' . csrf_field() . '<input type="hidden" name="do" value="lead_new">';
    echo '<p class="muted small">For someone you spoke to or messaged outside the website: a DM, an email reply, a referral.</p>';
    echo '<label for="name">Name</label><input id="name" name="name" type="text" required>';
    echo '<label for="company">Company (optional)</label><input id="company" name="company" type="text">';
    echo '<label for="email">Email (optional)</label><input id="email" name="email" type="email">';
    echo '<label for="source">Where from</label><input id="source" name="source" type="text" placeholder="LinkedIn, Instagram, referral, email">';
    echo '<label for="service">Interested in (optional)</label><input id="service" name="service" type="text">';
    echo '<label for="status">Status</label><select id="status" name="status">' . select_options(LEAD_STATUS, 'new') . '</select>';
    echo '<label for="message">What they said or asked</label><textarea id="message" name="message"></textarea>';
    echo '<label for="notes">Notes</label><textarea id="notes" name="notes"></textarea>';
    echo '<p><button type="submit">Add the lead</button></p></form>';
    page_end();
}

/** A spreadsheet cell that cannot run as a formula when opened in Excel or Sheets. */
function csv_cell(string $value): string
{
    if ($value !== '' && strpbrk($value[0], "=+-@\t\r") !== false) {
        $value = "'" . $value;
    }
    return $value;
}

function export_leads(): void
{
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="5tan-leads-' . gmdate('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    fputcsv($out, ['Received', 'Name', 'Company', 'Email', 'Interested in', 'Budget', 'Source', 'Status', 'Message', 'Notes'], ',', '"', '');
    foreach (db()->query('SELECT * FROM leads ORDER BY id DESC') as $r) {
        fputcsv($out, array_map('csv_cell', [when($r['created_at']), $r['name'], $r['company'], $r['email'], $r['service'], $r['budget'], $r['source'], LEAD_STATUS[$r['status']] ?? $r['status'], $r['message'], $r['notes']]), ',', '"', '');
    }
    fclose($out);
}

function page_traffic(): void
{
    $days = (int) ($_GET['d'] ?? 30);
    $days = in_array($days, [7, 30, 90], true) ? $days : 30;
    $from = gmdate('Y-m-d', strtotime('-' . ($days - 1) . ' days'));
    $pdo = db();
    $q = function (string $sql) use ($pdo, $from): array {
        $s = $pdo->prepare($sql);
        $s->execute([$from]);
        return $s->fetchAll();
    };
    $totals = $q('SELECT COALESCE(SUM(views),0) v, COALESCE(SUM(visits),0) s FROM hits WHERE day >= ?')[0];
    $perDay = $q('SELECT day, SUM(views) v, SUM(visits) s FROM hits WHERE day >= ? GROUP BY day ORDER BY day DESC');
    $pages = $q('SELECT path, SUM(views) v FROM hits WHERE day >= ? GROUP BY path ORDER BY v DESC LIMIT 15');
    $refs = $q('SELECT ref, SUM(visits) s FROM hits WHERE day >= ? AND visits > 0 GROUP BY ref ORDER BY s DESC LIMIT 12');
    $max = 1;
    foreach ($perDay as $d) {
        $max = max($max, (int) $d['v']);
    }

    page_start('Traffic', 'traffic');
    echo '<div class="tabs">';
    foreach ([7, 30, 90] as $n) {
        echo '<a' . ($n === $days ? ' class="on"' : '') . ' href="/admin?p=traffic&amp;d=' . $n . '">Last ' . $n . ' days</a>';
    }
    echo '</div><div class="grid"><div class="card stat"><b>' . (int) $totals['s'] . '</b><span>visits</span></div><div class="card stat"><b>' . (int) $totals['v'] . '</b><span>pages viewed</span></div></div>';
    echo '<p class="muted small">Counted without cookies or IP addresses. A visit is the first page someone opens. Robots and your own admin are not counted. Days are in UTC.</p>';
    if (!$perDay) {
        echo '<p class="card muted">Nothing counted yet.</p>';
    } else {
        echo '<div class="two"><div><h2>Top pages</h2><table><tbody>';
        foreach ($pages as $p) {
            echo '<tr><td>' . h($p['path']) . '</td><td>' . (int) $p['v'] . '</td></tr>';
        }
        echo '</tbody></table></div><div><h2>Where visitors came from</h2><table><tbody>';
        foreach ($refs as $r) {
            echo '<tr><td>' . h($r['ref'] === 'direct' ? 'Direct (typed, bookmark or an app)' : $r['ref']) . '</td><td>' . (int) $r['s'] . '</td></tr>';
        }
        echo '</tbody></table></div></div><h2>Day by day</h2><div class="scroll"><table><thead><tr><th>Day</th><th>Visits</th><th>Pages viewed</th><th></th></tr></thead><tbody>';
        foreach ($perDay as $d) {
            echo '<tr><td>' . h($d['day']) . '</td><td>' . (int) $d['s'] . '</td><td>' . (int) $d['v'] . '</td><td><progress max="' . $max . '" value="' . (int) $d['v'] . '"></progress></td></tr>';
        }
        echo '</tbody></table></div>';
    }
    page_end();
}

function page_account(): void
{
    page_start('Account', 'account');
    echo '<form class="card w480" method="post" action="/admin" autocomplete="off">' . csrf_field() . '<input type="hidden" name="do" value="password">';
    echo '<h2 class="m0">Change your password</h2>';
    echo '<label for="current">Current password</label><input id="current" name="current" type="password" required autocomplete="current-password">';
    echo '<label for="password">New password (12 characters or more)</label><input id="password" name="password" type="password" required minlength="12" autocomplete="new-password">';
    echo '<label for="again">Repeat the new password</label><input id="again" name="again" type="password" required minlength="12" autocomplete="new-password">';
    echo '<p><button type="submit">Change password</button></p></form>';
    echo '<p class="muted small">Forgot the password? In hPanel File Manager, open the website\'s data folder (<b>5tan-data</b> or <b>public_html/_data</b>) and create an empty file named <b>reset-admin.txt</b>. The next visit to /admin lets you set up a new admin with the code in <b>setup-code.txt</b>. Your reviews, leads and traffic stay.</p>';
    page_end();
}

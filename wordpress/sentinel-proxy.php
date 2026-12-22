<?php
/**
 * Sentinel WordPress / PHP Backend API Bridge (No Cloudflare Required)
 * Upload to your WordPress hosting (e.g. https://yourdomain.com/sentinel-api.php)
 * and set SENTINEL_GITHUB_TOKEN in wp-config.php or server environment.
 *
 * Supports single token or comma-separated tokens for multi-account traffic balancing.
 */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

$rawTokens = getenv('SENTINEL_GITHUB_TOKENS')
  ?: getenv('SENTINEL_GITHUB_TOKEN')
  ?: (defined('SENTINEL_GITHUB_TOKEN') ? SENTINEL_GITHUB_TOKEN : '');
$pool = array_values(array_filter(array_map('trim', explode(',', $rawTokens))));
$token = count($pool) > 0 ? $pool[array_rand($pool)] : '';
$repo = 'sifihub/sentinel-data';

if (!$token) {
  http_response_code(500);
  echo json_encode(['error' => 'SENTINEL_GITHUB_TOKEN not configured on WordPress server']);
  exit;
}

function gh_req($method, $url, $token, $body = null) {
  $ch = curl_init($url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
  curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: token $token",
    "Accept: application/vnd.github+json",
    "User-Agent: Sentinel-WP-Bridge",
    "Content-Type: application/json"
  ]);
  if ($body !== null) {
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
  }
  $res = curl_exec($ch);
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  return [$code, json_decode($res, true)];
}

function gh_get_json($repo, $path, $token) {
  [$code, $data] = gh_req('GET', "https://api.github.com/repos/$repo/contents/$path", $token);
  if ($code !== 200 || empty($data['content'])) {
    return [null, []];
  }
  $decoded = json_decode(base64_decode(str_replace("\n", '', $data['content'])), true);
  return [$data['sha'], $decoded ?: []];
}

function gh_put_json($repo, $path, $obj, $sha, $message, $token) {
  $payload = [
    'message' => $message,
    'content' => base64_encode(json_encode($obj, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n"),
  ];
  if ($sha) $payload['sha'] = $sha;
  [$code] = gh_req('PUT', "https://api.github.com/repos/$repo/contents/$path", $token, $payload);
  return $code === 200 || $code === 201;
}

$path = $_GET['action'] ?? trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$input = json_decode(file_get_contents('php://input') ?: '{}', true) ?: [];

if (str_ends_with($path, 'health')) {
  echo json_encode(['ok' => true, 'repo' => $repo]);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && str_ends_with($path, 'register')) {
  $name = trim($input['name'] ?? '');
  $email = trim($input['email'] ?? '');
  $password = $input['password'] ?? '';
  if (!$name || !$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Name, email & password required']);
    exit;
  }
  [$sha, $data] = gh_get_json($repo, 'data/users.json', $token);
  $users = $data['users'] ?? [];
  foreach ($users as $u) {
    if (strtolower($u['email'] ?? '') === strtolower($email)) {
      http_response_code(409);
      echo json_encode(['error' => 'Email already registered']);
      exit;
    }
  }
  $newUser = [
    'id' => 'SNT-' . strtoupper(bin2hex(random_bytes(2))) . '-' . strtoupper(bin2hex(random_bytes(2))),
    'name' => $name,
    'email' => $email,
    'password' => $password,
    'role' => 'Member',
    'points' => 0,
    'phone' => '',
    'gradYear' => '',
    'location' => '',
    'joinedAt' => date('Y-m-d'),
    'status' => 'active',
  ];
  array_unshift($users, $newUser);
  gh_put_json($repo, 'data/users.json', ['users' => $users, 'updatedAt' => gmdate('c')], $sha, "feat(auth): register $email", $token);
  unset($newUser['password']);
  echo json_encode(['user' => $newUser]);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && str_ends_with($path, 'login')) {
  $key = strtolower(trim($input['idOrEmail'] ?? ''));
  $password = $input['password'] ?? '';
  [, $data] = gh_get_json($repo, 'data/users.json', $token);
  foreach (($data['users'] ?? []) as $u) {
    if (strtolower($u['email'] ?? '') === $key || strtolower($u['id'] ?? '') === $key) {
      if (!empty($u['password']) && $u['password'] !== $password) {
        http_response_code(401);
        echo json_encode(['error' => 'Incorrect password']);
        exit;
      }
      unset($u['password']);
      echo json_encode(['user' => $u]);
      exit;
    }
  }
  http_response_code(404);
  echo json_encode(['error' => 'User not found']);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && str_ends_with($path, 'profile')) {
  [$sha, $data] = gh_get_json($repo, 'data/users.json', $token);
  $users = $data['users'] ?? [];
  foreach ($users as &$u) {
    if (($u['id'] ?? '') === ($input['identityKey'] ?? '') || strtolower($u['email'] ?? '') === strtolower($input['email'] ?? '')) {
      $u['name'] = $input['displayName'] ?? $u['name'];
      $u['phone'] = $input['phone'] ?? '';
      $u['gradYear'] = $input['graduationYear'] ?? '';
      $u['location'] = implode(', ', array_filter([$input['city'] ?? '', $input['state'] ?? '', $input['country'] ?? '']));
      gh_put_json($repo, 'data/users.json', ['users' => $users, 'updatedAt' => gmdate('c')], $sha, "chore(profile): update {$u['email']}", $token);
      echo json_encode(['ok' => true]);
      exit;
    }
  }
  http_response_code(404);
  echo json_encode(['error' => 'User not found']);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && str_ends_with($path, 'apply')) {
  [$sha, $data] = gh_get_json($repo, 'data/applications.json', $token);
  $apps = $data['applications'] ?? [];
  array_unshift($apps, $input);
  gh_put_json($repo, 'data/applications.json', ['applications' => $apps, 'updatedAt' => gmdate('c')], $sha, 'feat(apply): new application', $token);
  echo json_encode(['ok' => true]);
  exit;
}

http_response_code(404);
echo json_encode(['error' => 'Not found']);

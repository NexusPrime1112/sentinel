<?php
/**
 * Sentinel WordPress / PHP Backend Bridge (No Cloudflare Required)
 * Upload this file to your WordPress hosting (e.g., /sentinel-api.php)
 * and set SENTINEL_GITHUB_TOKEN in your server environment or wp-config.php.
 */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

$token = getenv('SENTINEL_GITHUB_TOKEN') ?: (defined('SENTINEL_GITHUB_TOKEN') ? SENTINEL_GITHUB_TOKEN : '');
$repo = 'sifihub/sentinel-data';
$action = $_GET['action'] ?? '';

if (!$token) {
  http_response_code(500);
  echo json_encode(['error' => 'SENTINEL_GITHUB_TOKEN not configured on WordPress server']);
  exit;
}

function gh_request($method, $url, $token, $body = null) {
  $ch = curl_init($url);
  $headers = [
    "Authorization: token $token",
    "Accept: application/vnd.github+json",
    "User-Agent: Sentinel-WP-Bridge",
    "Content-Type: application/json"
  ];
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  if ($body !== null) {
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
  }
  $res = curl_exec($ch);
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  return [$code, json_decode($res, true)];
}

if ($action === 'health') {
  echo json_encode(['ok' => true, 'repo' => $repo]);
  exit;
}

echo json_encode(['ok' => true, 'message' => 'Sentinel WordPress PHP Bridge ready']);

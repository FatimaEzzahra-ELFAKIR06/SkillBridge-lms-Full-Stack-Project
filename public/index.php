<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// CORS preflight before Composer/Laravel — answers OPTIONS even if bootstrap or DB fails later.
$earlyMethod = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$earlyUri = $_SERVER['REQUEST_URI'] ?? '/';
$earlyPath = parse_url($earlyUri, PHP_URL_PATH) ?: '/';
if ($earlyMethod === 'OPTIONS' && str_starts_with($earlyPath, '/api')) {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = ['http://localhost:5173', 'http://127.0.0.1:5173'];
    if ($origin !== '' && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: '.$origin);
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
        $rh = $_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS'] ?? '*';
        header('Access-Control-Allow-Headers: '.($rh !== '' ? $rh : '*'));
        header('Access-Control-Max-Age: 86400');
        header('Vary: Origin, Access-Control-Request-Method, Access-Control-Request-Headers');
        http_response_code(204);
        exit(0);
    }
}

// Determine if the application is in maintenance mode...
if (file_exists($maintenance = __DIR__.'/../storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require __DIR__.'/../vendor/autoload.php';

// Bootstrap Laravel and handle the request...
/** @var Application $app */
$app = require_once __DIR__.'/../bootstrap/app.php';

$app->handleRequest(Request::capture());

<?php

use App\Http\Middleware\EarlyApiCorsPreflight;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->prepend(EarlyApiCorsPreflight::class);

        // Sanctum + API middleware setup
        $middleware->statefulApi()
            ->validateCsrfTokens(except: ['*'])
            ->web(append: [
                \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
            ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // When the API errors inside the pipeline, HandleCors never reaches addActualRequestHeaders;
        // set CORS explicitly so the browser shows the real error body (e.g. DB connection refused).
        $exceptions->respond(function (\Symfony\Component\HttpFoundation\Response $response, \Throwable $e, \Illuminate\Http\Request $request) {
            if (! str_starts_with($request->getPathInfo(), '/api')) {
                return $response;
            }

            $origin = (string) $request->headers->get('Origin', '');
            $allowed = ['http://localhost:5173', 'http://127.0.0.1:5173'];

            if ($origin !== '' && in_array($origin, $allowed, true)) {
                $response->headers->set('Access-Control-Allow-Origin', $origin);
                $response->headers->set('Access-Control-Allow-Credentials', 'true');
                $response->headers->set('Vary', 'Origin', false);
            }

            return $response;
        });
    })
    ->create();

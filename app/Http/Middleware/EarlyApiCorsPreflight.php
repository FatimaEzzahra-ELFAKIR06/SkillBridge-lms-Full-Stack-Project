<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Answers browser CORS preflights for /api/* before the rest of the stack runs.
 * Avoids "failed preflight" when MySQL or other middleware would otherwise break OPTIONS.
 */
class EarlyApiCorsPreflight
{
    private const ALLOWED_ORIGINS = [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        $origin = (string) $request->headers->get('Origin', '');

        if ($request->isMethod('OPTIONS')
            && str_starts_with($request->path(), 'api/')
            && $origin !== ''
            && in_array($origin, self::ALLOWED_ORIGINS, true)
        ) {
            $reqHeaders = (string) $request->headers->get('Access-Control-Request-Headers', '*');

            return response('', 204)
                ->header('Access-Control-Allow-Origin', $origin)
                ->header('Access-Control-Allow-Credentials', 'true')
                ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
                ->header('Access-Control-Allow-Headers', $reqHeaders !== '' ? $reqHeaders : '*')
                ->header('Access-Control-Max-Age', '86400')
                ->header('Vary', 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers');
        }

        return $next($request);
    }
}

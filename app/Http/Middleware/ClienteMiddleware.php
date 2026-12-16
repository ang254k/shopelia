<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Auth;

class ClienteMiddleware {
    public function handle($request, Closure $next)
    {
        if (!Auth::guard('cliente')->check()) {
            return response()->json(['mensaje' => 'No autorizado'], 401);
        }

        return $next($request);
    }
}
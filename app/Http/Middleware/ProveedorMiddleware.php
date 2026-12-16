<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Auth;

class ProveedorMiddleware
{
    public function handle($request, Closure $next)
    {
        if (!Auth::guard('proveedor')->check()) {
            return response()->json(['mensaje' => 'No autorizado'], 401);
        }

        return $next($request);
    }
}
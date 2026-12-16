<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthAdminController extends Controller {
    public function login(Request $request) {
        // Cierra otras sesiones
        Auth::guard('cliente')->logout();
        Auth::guard('proveedor')->logout();

        $credentials = $request->only('correo', 'contrasenya');

        if (Auth::guard('admin')->attempt($credentials)) {
            $request->session()->regenerate();
            return response()->json(['mensaje' => 'Login exitoso']);
        }

        return response()->json(['mensaje' => 'Credenciales inválidas'], 401);
    }

    public function logout(Request $request) {
        Auth::guard('admin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['mensaje' => 'Logout exitoso']);
    }

    public function user(Request $request) {
        return response()->json(Auth::guard('admin')->user());
    }
}
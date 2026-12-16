<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\Cliente;

class AuthClienteController extends Controller {
    public function register(Request $request) {
        $request->validate([
            'correo' => 'required|email|unique:Cliente,correo',
            'nombre' => 'required',
            'apellidos' => 'required',
            'contrasenya' => 'required|min:6',
        ]);

        Auth::guard('proveedor')->logout(); // para cerrar la anterior sesión de proveedor si la hubiera

        $cliente = Cliente::create([
            'correo'        => $request->correo,
            'nombre'        => $request->nombre,
            'apellidos'     => $request->apellidos,
            'contrasenya'   => Hash::make($request->contrasenya),
            'pais'          => $request->pais,
            'ciudad'        => $request->ciudad,
            'codigo_postal' => $request->codigo_postal,
            'puerta'        => $request->puerta,
            'calle'         => $request->calle,
            'num_portal'    => $request->num_portal,
            'puntos'        => 0,
        ]);

        Auth::guard('cliente')->login($cliente);
        $request->session()->regenerate();

        return response()->json(['mensaje' => 'Registro exitoso']);
    }

    public function login(Request $request) {
        Auth::guard('proveedor')->logout(); // esto es para cerrar la sesión del cliente si la hubiera

        $credentials = [
            'correo'   => $request->correo,
            'password' => $request->contrasenya,
        ];

        if (Auth::guard('cliente')->attempt($credentials)) {
            $request->session()->regenerate();
            return response()->json(['mensaje' => 'Login exitoso']);
        }

        return response()->json(['mensaje' => 'Credenciales inválidas'], 401);
    }

    public function logout(Request $request) {
        Auth::guard('cliente')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['mensaje' => 'Logout exitoso']);
    }

    public function user(Request $request) {
        if (! Auth::guard('cliente')->check()) {
            return response()->json(['mensaje' => 'No autenticado'], 401);
        }
        return response()->json(Auth::guard('cliente')->user());
    }
}
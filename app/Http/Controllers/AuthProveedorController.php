<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\Proveedor;

class AuthProveedorController extends Controller {
    public function register(Request $request) {
        $request->validate([
            'correo'        => 'required|email|unique:Proveedor,correo',
            'nif'           => 'required|unique:Proveedor,nif',
            'nombre_empresa'=> 'required',
            'contrasenya'   => 'required|min:6',
            'pais'          => 'required',
            'region'        => 'nullable|string|max:100',
            'ciudad'        => 'required',
            'codigo_postal' => 'required',
            'calle'         => 'required',
        ]);

        Auth::guard('cliente')->logout(); // Cierra sesión de cliente si la hubiera

        $proveedor = Proveedor::create([
            'correo'        => $request->correo,
            'nif'           => $request->nif,
            'nombre_empresa'=> $request->nombre_empresa,
            'contrasenya'   => Hash::make($request->contrasenya),
            'pais'          => $request->pais,
            'region' => $request->input('region'),
            'ciudad'        => $request->ciudad,
            'codigo_postal' => $request->codigo_postal,
            'calle'         => $request->calle,
        ]);

        Auth::guard('proveedor')->login($proveedor);
        $request->session()->regenerate();

        return response()->json(['mensaje' => 'Registro exitoso']);
    }

    public function login(Request $request) {
        Auth::guard('cliente')->logout(); // Cierra sesión de cliente si la hubiera una anterior

        $credentials = [
            'correo'   => $request->correo,
            'password' => $request->contrasenya,
        ];

        if (Auth::guard('proveedor')->attempt($credentials)) {
            $request->session()->regenerate();
            return response()->json(['mensaje' => 'Login exitoso']);
        }

        return response()->json(['mensaje' => 'Credenciales inválidas'], 401);
    }

    public function logout(Request $request) {
        Auth::guard('proveedor')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['mensaje' => 'Logout exitoso']);
    }

    public function user(Request $request) {
        if (! Auth::guard('proveedor')->check()) {
            return response()->json(['mensaje' => 'No autenticado'], 401);
        }
        return response()->json(Auth::guard('proveedor')->user());
    }
}
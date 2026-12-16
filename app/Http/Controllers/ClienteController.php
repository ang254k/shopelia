<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use Illuminate\Http\Request;

class ClienteController extends Controller {

    public function mostrar($correo)
    {
        return Cliente::findOrFail($correo);
    }

    public function editar(Request $request, $correo)
    {
        $cliente = Cliente::findOrFail($correo);
        $cliente->update($request->only([
            'nombre',
            'apellidos',
            'pais',
            'ciudad',
            'codigo_postal',
            'calle',
            'num_portal',
            'puerta'
        ]));
        return response()->json(['message' => 'Actualizado']);
    }
    public function editarDireccion(Request $request, $correo) {
        $cliente = Cliente::findOrFail($correo);

        $cliente->update($request->only([
            'nombre',
            'apellidos',
            'pais',
            'ciudad',
            'codigo_postal',
            'calle',
            'num_portal',
            'puerta'
        ]));

        return response()->json(['message' => 'Dirección actualizada']);
    }
}

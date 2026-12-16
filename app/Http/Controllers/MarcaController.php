<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Marca;

class MarcaController extends Controller {
    public function store(Request $request) {
        $request->validate([
            'nombre' => 'required|string|max:50|unique:Marca,nombre',
        ], [
            'nombre.unique' => 'El nombre de la marca ya está registrado', // Esto es así porque el nombre de la marca debe ser única, no puede haber dos Coca-Cola por ejemplo
        ]);

        $correoProveedor = Auth::guard('proveedor')->user()->correo;

        Marca::create([
            'nombre'           => $request->nombre,
            'correo_proveedor' => $correoProveedor,
        ]);

        return response()->json(['mensaje' => 'Marca registrada con éxito']);
    }

    public function marcasDelProveedor() {
        $correo = Auth::guard('proveedor')->user()->correo;
        return Marca::where('correo_proveedor', $correo)->get(); 
    }

    public function update(Request $request, $id) {
        $correoProveedor = Auth::guard('proveedor')->user()->correo;
        $marca = Marca::where('id_marca', $id)
            ->where('correo_proveedor', $correoProveedor)
            ->firstOrFail();

        $request->validate([
            'nombre' => 'required|string|max:50|unique:Marca,nombre,' . $id . ',id_marca',
        ], [
            'nombre.unique' => 'El nombre de la marca ya está registrado', // aquí vuelve a mirar que el nuevo nombre no exista
        ]);

        $marca->nombre = $request->nombre;
        $marca->save();

        return response()->json(['mensaje' => 'Marca actualizada con éxito']);
    }

    public function destroy($id) {
        $correoProveedor = Auth::guard('proveedor')->user()->correo;
        $marca = Marca::where('id_marca', $id)
            ->where('correo_proveedor', $correoProveedor)
            ->firstOrFail();

        $marca->delete();
        return response()->json(['mensaje' => 'Marca eliminada correctamente']);
    }
}
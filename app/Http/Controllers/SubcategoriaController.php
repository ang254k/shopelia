<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Atributo; 

class SubcategoriaController extends Controller {
    // Devuelve los atributos que están asociados a cada una de las subcategorías
    public function atributos($categoria, $subcategoria) {
        $ids = DB::table('Subcategoria_Atributo')
            ->where('nombre_categoria', $categoria)
            ->where('nombre_subcategoria', $subcategoria)
            ->pluck('id_atributo');

        $atributos = Atributo::whereIn('id_atributo', $ids)
            ->get()
            ->map(function($a) {
                return [
                    'id'     => $a->id_atributo,
                    'nombre' => $a->nombre,
                ];
            });

        return response()->json($atributos);
    }

    // Devuelve las subcategorías de cada categoría
    public function byCategoria($categoria) {
        $subs = \App\Models\Subcategoria::where('nombre_categoria', $categoria)
            ->pluck('nombre_subcategoria');

        return response()->json($subs);
    }
}
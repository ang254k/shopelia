<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use Illuminate\Http\Request;

class CategoriaController extends Controller
{
    // Devuelve todas las categorías junto con sus subcategorías
    public function index() {
        $categorias = Categoria::with('subcategorias')
            ->get(['nombre_categoria']);

        return response()->json($categorias);
    }

    // Para devolver una categoría concreta con sus subcategorías
    public function show($nombreCategoria)
    {
        $categoria = Categoria::with('subcategorias')
            ->where('nombre_categoria', $nombreCategoria)
            ->firstOrFail(['nombre_categoria']);

        return response()->json($categoria);
    }
}
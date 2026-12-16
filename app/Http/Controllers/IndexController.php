<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use App\Models\Producto;

class IndexController extends Controller
{
    // Para devolver 6 productos agrupados por sus categorías
    public function productosPorCategoria() {
        $categorias = \App\Models\Categoria::pluck('nombre_categoria');

        $resultado = [];
        foreach ($categorias as $cat) {
            $productos = \App\Models\Producto::where('nombre_categoria', $cat)
                ->orderByDesc('id_producto')
                ->limit(6)
                ->get(['id_producto as id', 'nombre', 'precio', 'imagen']);
            $resultado[] = [
                'categoria' => $cat,
                'productos' => $productos
            ];
        }

        return response()->json($resultado);
    }
}
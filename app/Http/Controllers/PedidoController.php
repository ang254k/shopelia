<?php

namespace App\Http\Controllers;

use App\Models\Pedido;
use App\Models\Reseña;
use App\Models\Devolucion;
use Illuminate\Http\Request;

class PedidoController extends Controller
{

    // public function pedidos($correo) {
    //     return Pedido::whereIn('id_pedido', function($query) use ($correo) {
    //         $query->select('id_pedido')
    //             ->from('Carrito')
    //             ->where('cliente_correo', $correo);
    //     })->with(['productos.reseñas'])->get();
    // }
    public function pedidos($correo) {
        $pedidos = Pedido::where('cliente_correo', $correo)
        ->with(['productos' => function ($query) use ($correo) {
            $query->with(['reseñas' => function ($q) use ($correo) {
                $q->where('cliente_correo', $correo);
            }]);
        }, 'envio'])
        ->get();

        $pedidos->each(function ($pedido) {
            $pedido->productos->each(function ($producto) use ($pedido) {
                $producto->cantidad_maxima = $producto->pivot->cantidad;

                $producto->ya_devuelto = Devolucion::where('id_pedido', $pedido->id_pedido)
                ->where('id_producto', $producto->id_producto)
                ->exists();
            });
        });

        return response()->json($pedidos);
    }

    public function resenia(Request $request)
    {
        $data = $request->validate([
            'cliente_correo' => 'required|email',
            'id_producto' => 'required|integer',
            'titulo' => 'required|string',
            'comentario' => 'required|string',
            'estrellas' => 'required|integer|min:1|max:5'
        ]);

        $resenia = Reseña::updateOrCreate(
            ['cliente_correo' => $data['cliente_correo'], 'id_producto' => $data['id_producto']],
            $data
        );

        return response()->json($resenia);
    }

    public function eliminarResenia($id)
    {
        Reseña::destroy($id);
        return response()->json(['message' => 'Reseña eliminada']);
    }

    public function reseniasPorProducto($id_producto) {
        $reseñas = Reseña::where('id_producto', $id_producto)
            ->with('cliente')
            ->orderBy('fecha_reseña', 'desc')
            ->get();

        return response()->json($reseñas);
    }

    public function verFactura($id)
{
    $pedido = Pedido::with(['productos', 'cliente', 'envio'])->findOrFail($id);
    
    if (!$pedido) {
        return response()->json(['error' => 'Pedido no encontrado'], 404);
    }

    return response()->json($pedido);
}
}

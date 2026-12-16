<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Carrito;
use App\Models\Cliente;
use App\Models\Producto;
use Illuminate\Support\Facades\DB;

class CarritoController extends Controller
{
    public function agregar(Request $request) {
        $correo = $request->input('cliente_correo');
        $id_producto = $request->input('id_producto');
        $cantidad = (int) $request->input('cantidad', 1);

        if (!$correo || !$id_producto || $cantidad < 1) {
            return response()->json(['error' => 'Datos inválidos'], 400);
        }

        $producto = Producto::find($id_producto);
        if (!$producto) {
            return response()->json(['error' => 'Producto no encontrado'], 404);
        }

        if ($producto->stock !== null && $cantidad > $producto->stock) {
            return response()->json([
                'error' => 'No hay suficiente stock disponible',
                'stock_disponible' => $producto->stock
            ], 400);
        }

        $carrito = Carrito::firstOrNew([
            'cliente_correo' => $correo,
            'id_producto' => $id_producto
        ]);

        $carrito->cantidad = max(($carrito->cantidad ?? 0) + $cantidad, 1);
        $carrito->save();


        return response()->json(['message' => 'Producto añadido al carrito'], 201);
    }

    public function eliminar($correo, $id_producto)
    {
        Carrito::where('cliente_correo', $correo)
            ->where('id_producto', $id_producto)
            ->delete();

        return response()->json(['message' => 'Producto eliminado del carrito']);
    }

    public function actualizarCantidad(Request $request)
    {
        $correo = $request->input('correo');
        $id_producto = $request->input('id_producto');
        $cantidad = (int) $request->input('cantidad');

        if (!$correo || !$id_producto || $cantidad < 1) {
            return response()->json(['error' => 'Datos inválidos'], 400);
        }

        $producto = Producto::find($id_producto);
        if (!$producto) {
            return response()->json(['error' => 'Producto no encontrado'], 404);
        }

        if ($producto->stock !== null && $cantidad > $producto->stock) {
            return response()->json([
                'error' => 'No hay suficiente stock disponible',
                'stock_disponible' => $producto->stock
            ], 400);
        }

        $actualizado = Carrito::where('cliente_correo', $correo)
            ->where('id_producto', $id_producto)
            ->update(['cantidad' => $cantidad]);

        if ($actualizado === 0) {
            return response()->json(['error' => 'Producto no encontrado en el carrito'], 404);
        }

        return response()->json(['message' => 'Cantidad actualizada']);
    }


    public function obtenerCarrito($correo)
    {
        try {
            $carrito = Carrito::where('cliente_correo', $correo)->get();

            $productos = $carrito->map(function ($item) {
                $producto = Producto::find($item->id_producto);

                if (!$producto) return null;

                return [
                    'id' => $producto->id_producto,
                    'nombre' => $producto->nombre,
                    'precio' => $producto->precio,
                    'cantidad' => $item->cantidad,
                    'subtotal' => $item->cantidad * $producto->precio,
                    'imagen' => $producto->imagen,
                    'stock' => $producto->stock,
                ];
            })->filter();

            return response()->json($productos->values());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function sincronizar(Request $request) {
        $correo = $request->input('cliente_correo');
        $carritoLocal = $request->input('carrito');

        if (!$correo || !is_array($carritoLocal)) {
            return response()->json(['error' => 'Datos inválidos'], 400);
        }

        foreach ($carritoLocal as $item) {
            $productoId = $item['id_producto'] ?? null;
            $cantidad = (int) ($item['cantidad'] ?? 1);

            if (!$productoId || $cantidad < 1) continue;

            $producto = Producto::find($productoId);
            if (!$producto) continue;

            if ($producto->stock !== null && $cantidad > $producto->stock) {
                $cantidad = $producto->stock;
            }

            $carrito = new Carrito();
            $carrito->cliente_correo = $correo;
            $carrito->id_producto = $productoId;
            $carrito->cantidad = $cantidad;
            $carrito->id_pedido = null;
            $carrito->save();
        }

        return response()->json(['message' => 'Carrito sincronizado correctamente']);
    }
}

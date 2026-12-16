<?php
    namespace App\Http\Controllers;

    use App\Models\Devolucion;
    use Illuminate\Http\Request;

    class DevolucionController extends Controller {
        
        public function mostrar($correo) {
            return Devolucion::whereHas('pedido', function($q) use ($correo) {
                $q->where('cliente_correo', $correo);
            })->with('producto')->get();
        }

        public function guardar(Request $request) {
            $validated = $request->validate([
                'id_pedido' => 'required|integer|exists:Pedido,id_pedido',
                'id_producto' => 'required|integer|exists:Producto,id_producto',
                'cantidad' => 'required|integer|min:1',
                'motivo' => 'required|string',
                'comentario' => 'required|string|max:200'
            ]);

            $yaDevuelto = Devolucion::where('id_pedido', $validated['id_pedido'])
                ->where('id_producto', $validated['id_producto'])
                ->exists();

            if ($yaDevuelto) {
                return response()->json(['error' => 'Este producto ya ha sido devuelto.'], 409);
            }

            $devolucion = Devolucion::create($validated);

            return response()->json(['message' => 'Devolución registrada', 'devolucion' => $devolucion]);
        }
    }
?>
<?php
    namespace App\Http\Controllers;

    use App\Models\Wishlist;
    use App\Models\Carrito;
    use Illuminate\Http\Request;

    class WishlistController extends Controller {
        
        // Devuelve los productos de la wishlist de un cliente dado su correo
        public function productos($correo) {
            try {
                $items = Wishlist::with('producto')->where('cliente_correo', $correo)->get();
                return response()->json($items);
            } catch (\Exception $e) {
                return response()->json(['error' => $e->getMessage()], 500);
            }
        }

        // Elimina un producto específico de la wishlist del cliente
        public function borrar($correo, $id_producto) {
            Wishlist::where('cliente_correo', $correo)->where('id_producto', $id_producto)->delete();
            return response()->json(['message' => 'Producto eliminado de la wishlist']);
        }

        // Añade un producto al carrito del cliente, o lo actualiza si ya existe
        public function anadirCarrito($correo, $id_producto) {
            Carrito::updateOrCreate(
                ['cliente_correo' => $correo, 'id_producto' => $id_producto],
                ['cantidad' => 1, 'id_pedido' => null]
            );
            return response()->json(['message' => 'Producto añadido al carrito']);
        }

        // Añade un producto a la wishlist usando los datos del request
        public function agregar(Request $request) {
            Wishlist::updateOrCreate([
                'cliente_correo' => $request->cliente_correo,
                'id_producto' => $request->id_producto,
            ]);
            return response()->json(['message' => 'Producto añadido a la wishlist']);
        }
    }
?>
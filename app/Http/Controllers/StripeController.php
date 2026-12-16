<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\Charge;
use Illuminate\Support\Facades\DB;
use App\Models\Carrito;
use App\Models\Producto;
use App\Models\Pedido;
use App\Models\DetallePedido;
use App\Models\Pago;
use App\Models\Envio;
use Illuminate\Support\Facades\Mail;
use App\Mail\ConfirmacionPedido;
use App\Models\Cliente;

class StripeController extends Controller
{
    public function pago(Request $request)
    {
        $request->validate([
            'pais' => 'required|string|max:50',
            'ciudad' => 'required|string|max:50',
            'codigo_postal' => 'required|string|max:10',
            'calle' => 'required|string|max:30',
            'puerta' => 'required|string|max:10',
            'num_portal' => 'nullable|integer',
        ]);


        $correo = $request->input('correo');
        $direccion = $request->input('direccion');
        $usarPuntos = $request->input('usarPuntos', false);

        //Cambiar esto cuando este todo listo 

        $totalCentimos = $request->input('total');

        $paymentMethodId = $request->input('id');

        $totalEuros = $totalCentimos / 100;

        $carrito = Carrito::where('cliente_correo', $correo)->get();
        if ($carrito->isEmpty()) {
            return response()->json(['success' => false, 'message' => 'El carrito está vacío.']);
        }

        DB::beginTransaction();

        try {
            $pedido = Pedido::create([
                'fecha' => now(),
                'total' => $totalEuros,
                'cliente_correo' => $correo,
            ]);

            foreach ($carrito as $item) {
                $producto = Producto::find($item->id_producto);
                if (!$producto) continue;

                DetallePedido::create([
                    'id_pedido' => $pedido->id_pedido,
                    'id_producto' => $producto->id_producto,
                    'cantidad' => $item->cantidad,
                    'precio_unitario' => $producto->precio,
                ]);

                $producto->stock = max(0, $producto->stock - $item->cantidad);
                $producto->save();
            }

            Pago::create([
                'id_pedido' => $pedido->id_pedido,
                'metodo_pago' => 'Tarjeta',
                'importe' => $totalEuros,
            ]);

            $direccion = Envio::create([
                'id_pedido' => $pedido->id_pedido,
                'pais' => $request->input('pais'),
                'ciudad' => $request->input('ciudad'),
                'codigo_postal' => $request->input('codigo_postal'),
                'calle' => $request->input('calle'),
                'puerta' => $request->input('puerta'),
                'estado' => 'Pendiente',
                'num_portal' => $request->input('num_portal'),
            ]);

            $cliente = Cliente::find($correo);
            if ($cliente) {
                if ($usarPuntos && $cliente->puntos >= 100) {
                    $cliente->puntos -= 100;
                }
                $puntosGanados = floor($totalEuros);
                $cliente->puntos += $puntosGanados;
                $cliente->save();
            }

            Carrito::where('cliente_correo', $correo)->delete();

            // Cobro antes de confirmar la transacción
            \Stripe\Stripe::setApiKey(env('STRIPE_SECRET'));

            $paymentIntent = \Stripe\PaymentIntent::create([
                'amount' => $totalCentimos,
                'currency' => 'eur',
                'payment_method' => $paymentMethodId,
                'confirm' => true,
                'automatic_payment_methods' => [
                    'enabled' => true,
                    'allow_redirects' => 'never',
                ],
            ]);

            if ($paymentIntent->status !== 'succeeded') {
                DB::rollBack();
                return response()->json(['success' => false, 'message' => 'El pago no fue exitoso.']);
            }

            DB::commit();

            // 5. Preparar email pedido
            $carritoResumen = $carrito->map(function ($item) {
                $producto = Producto::find($item->id_producto);
                if (!$producto) return null;

                return (object)[
                    'imagen' => public_path($producto->imagen),
                    'nombre' => $producto->nombre,
                    'cantidad' => $item->cantidad,
                    'precio' => $producto->precio,
                ];
            })->filter();

            Mail::to($correo)->send(new ConfirmacionPedido($pedido, $direccion, $carritoResumen));

            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}

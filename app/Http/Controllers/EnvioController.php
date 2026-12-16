<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use App\Models\Envio;

class EnvioController extends Controller
{

    public function mostrar($correo)
    {
        return Envio::whereHas('pedido', function ($q) use ($correo) {
            $q->where('cliente_correo', $correo);
        })->get();
    }

    public function historial($id)
    {
        $envio = Envio::where('id_pedido', $id)->first();

        if (!$envio) {
            return response()->json(['error' => 'Envio no encontrado'], 404);
        }

        $estados = ['Pendiente', 'En preparación', 'En tránsito', 'Entregado'];
        // Obtenemos la fecha en que se creó el envío
        $fechaCreacion = Carbon::parse($envio->fecha_creacion);
        $ahora = Carbon::now();

        $historial = [];
        $ultimoEstado = null;

        // Recorremos los estados y asignamos una fecha ficticia, cada uno separado por 30 segundos (ya que no hicimos una tabla estado_pedido-pedido)
        foreach ($estados as $index => $estado) {
            $fechaEstado = $fechaCreacion->copy()->addSeconds($index * 30);
            // Si la fecha de ese estado ya ha pasado, lo añadimos al historial
            if ($fechaEstado->lessThanOrEqualTo($ahora)) {
                $historial[] = [
                    'estado' => $estado,
                    'fecha' => $fechaEstado->toDateTimeString(),
                ];
                $ultimoEstado = $estado; 
            }
        }

        // Si el estado actual en la BD es diferente al estado calculado, actualizamos la BD
        if ($envio->estado !== $ultimoEstado) {
            $envio->estado = $ultimoEstado;
            $envio->save();
        }

        return response()->json([
            'envio' => $envio,
            'historial_estado' => $historial,
        ]);
    }

    public function actualizarEstado($id_envio, $nuevo_estado)
    {
        $envio = Envio::findOrFail($id_envio);
        $envio->estado = $nuevo_estado;
        $envio->save();

        return response()->json(['message' => 'Estado actualizado', 'estado' => $envio->estado]);
    }
}

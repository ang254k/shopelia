<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Queue\SerializesModels;
use Illuminate\Foundation\Events\Dispatchable;
use App\Models\Mensaje;

class NuevoMensajeEnviado implements ShouldBroadcast {
    use Dispatchable, SerializesModels;

    public $mensaje;

    public function __construct(Mensaje $mensaje) {
        $this->mensaje = $mensaje;
    }

    public function broadcastOn() {
        return new Channel('chat.' . $this->mensaje->id_chat);
    }

    public function broadcastWith() {
        return [
            'id' => $this->mensaje->id_mensaje,
            'contenido' => $this->mensaje->contenido,
            'remitente' => $this->mensaje->remitente,
            'fecha' => $this->mensaje->fecha
        ];
    }

    public function broadcastAs() {
        return 'NuevoMensajeEnviado';
    }
}

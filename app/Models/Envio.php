<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Envio extends Model
{
    protected $table = 'Envio';
    protected $primaryKey = 'id_envio';
    public $timestamps = false;

    protected $fillable = [
        'id_pedido',
        'pais',
        'ciudad',
        'codigo_postal',
        'calle',
        'puerta',
        'estado',
        'num_portal'
    ];


    public function pedido()
    {
        return $this->belongsTo(Pedido::class, 'id_pedido');
    }
}

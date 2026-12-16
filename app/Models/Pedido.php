<?php

namespace App\Models;

use App\Models\Pago;
use Illuminate\Database\Eloquent\Model;
use App\Models\DetallePedido;

class Pedido extends Model
{
    protected $table = 'Pedido';
    protected $primaryKey = 'id_pedido';
    public $timestamps = false;

    protected $fillable = ['fecha', 'total', 'cliente_correo',];

    public function detalles()
    {
        return $this->hasMany(DetallePedido::class, 'id_pedido');
    }

    public function productos()
{
    return $this->belongsToMany(Producto::class, 'Detalle_Pedido', 'id_pedido', 'id_producto')
                ->withPivot('cantidad', 'precio_unitario');
}

    public function cliente()
    {
        return $this->belongsTo(Cliente::class, 'cliente_correo', 'correo');
    }

    public function envio()
    {
        return $this->hasOne(Envio::class, 'id_pedido');
    }

    public function pago()
    {
        return $this->hasOne(Pago::class, 'id_pedido');
    }

    public function carritos()
    {
        return $this->hasMany(Carrito::class, 'id_pedido');
    }
}

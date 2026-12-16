<?php
    namespace App\Models;

    use Illuminate\Database\Eloquent\Model;

    class DetallePedido extends Model {
        protected $table = 'Detalle_Pedido';
        public $incrementing = false;
        public $timestamps = false;

        protected $fillable = ['id_pedido', 'id_producto', 'cantidad', 'precio_unitario'];
    }
<?php
    namespace App\Models;

    use Illuminate\Database\Eloquent\Model;

    class Devolucion extends Model {
        protected $table = 'Devolucion';
        protected $primaryKey = 'id_devolucion';
        public $timestamps = false;

        protected $fillable = ['id_pedido', 'id_producto', 'cantidad', 'motivo', 'comentario'];

        public function pedido() {
            return $this->belongsTo(Pedido::class, 'id_pedido');
        }

        public function producto() {
            return $this->belongsTo(Producto::class, 'id_producto');
        }
    }
?>
<?php
    namespace App\Models;

    use Illuminate\Database\Eloquent\Model;

    class Carrito extends Model {
        protected $table = 'Carrito';
        public $incrementing = false;
        public $timestamps = false;
        protected $primaryKey = null;
        protected $fillable = ['cliente_correo', 'id_producto', 'cantidad', 'id_pedido'];

        public function producto() {
            return $this->belongsTo(Producto::class, 'id_producto');
        }

        public function cliente() {
            return $this->belongsTo(Cliente::class, 'cliente_correo', 'correo');
        }
    }
?>
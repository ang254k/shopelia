<?php
    namespace App\Models;

    use App\Models\Producto;
    use Illuminate\Database\Eloquent\Model;

    class Wishlist extends Model {
        protected $table = 'Wishlist';
        public $incrementing = false;
        public $timestamps = false;

        protected $fillable = ['cliente_correo', 'id_producto'];

        public function producto() {
            return $this->belongsTo(Producto::class, 'id_producto');
        }
    }
?>
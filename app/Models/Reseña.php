<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reseña extends Model {
    protected $table = 'Reseña';
    protected $primaryKey = 'id_reseña';
    public $timestamps = false;

    protected $fillable = ['cliente_correo', 'id_producto', 'estrellas', 'titulo', 'comentario'];

    protected $hidden = ['id_reseña'];
    protected $appends = ['id_resena'];

    public function getIdResenaAttribute() {
        return $this->attributes['id_reseña'];
    }

    public function producto() {
        return $this->belongsTo(Producto::class, 'id_producto');
    }

    public function cliente() {
        return $this->belongsTo(Cliente::class, 'cliente_correo');
    }
}

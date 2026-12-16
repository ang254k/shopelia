<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Producto extends Model {
    protected $table = 'Producto';
    protected $primaryKey = 'id_producto';
    public $incrementing = true;
    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'descripcion',
        'precio',
        'imagen',
        'stock',
        'id_marca',
        'proveedor_correo',
        'nombre_categoria',
        'nombre_subcategoria'
    ];

    public function wishlist() {
        return $this->hasMany(Wishlist::class, 'id_producto');
    }

    public function reseñas()
    {
        return $this->hasMany(Reseña::class, 'id_producto');
    }

    public function marca() {
        return $this->belongsTo(Marca::class, 'id_marca');
    }

    public function proveedor() {
        return $this->belongsTo(Proveedor::class, 'proveedor_correo', 'correo');
    }

    public function categoria() {
        return $this->belongsTo(Categoria::class, 'nombre_categoria', 'nombre_categoria');
    }

    public function subcategoria() {
        return $this->belongsTo(\App\Models\Subcategoria::class, 'nombre_subcategoria', 'nombre_subcategoria');
    }

    public function atributos() {
        return $this->belongsToMany(\App\Models\Atributo::class, 'Atributo_Producto', 'id_producto', 'id_atributo')->withPivot('valor');
    }
}
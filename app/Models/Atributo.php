<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Atributo extends Model {
    protected $table = 'Atributo';
    protected $primaryKey = 'id_atributo';
    public $timestamps = false;

    protected $fillable = [
        'nombre',
    ];

    // Subcategorías en las que aparece este atributo
    public function subcategorias() {
        return $this->belongsToMany(Subcategoria::class, 'Subcategoria_Atributo', 'id_atributo', 'nombre_subcategoria')->withPivot('nombre_categoria');
    }

    // Productos que usan este atributo
    public function productos() {
        return $this->belongsToMany(Producto::class, 'Atributo_Producto', 'id_atributo', 'id_producto')->withPivot('valor');
    }
}
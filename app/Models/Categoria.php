<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Categoria extends Model {
    protected $table = 'Categoria';
    protected $primaryKey = 'nombre_categoria';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = ['nombre_categoria'];

    public function subcategorias() {
        return $this->hasMany(Subcategoria::class, 'nombre_categoria', 'nombre_categoria');
    }

    public function productos() {
        return $this->hasMany(Producto::class, 'nombre_categoria', 'nombre_categoria');
    }

    public function atributos() {
        return $this->belongsToMany(Atributo::class, 'Atributo_Producto', 'id_producto', 'id_atributo')->withPivot('valor');
    }
}
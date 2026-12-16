<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subcategoria extends Model {
    protected $table = 'Subcategoria';
    public $timestamps = false;
    public $incrementing = false;
    protected $primaryKey = ['nombre_subcategoria', 'nombre_categoria'];

    protected $fillable = [
        'nombre_subcategoria',
        'nombre_categoria',
    ];

    // Para la relación con categoría
    public function categoria() {
        return $this->belongsTo(Categoria::class, 'nombre_categoria', 'nombre_categoria');
    }

    public function productos() {
        return $this->hasMany(Producto::class, 'nombre_subcategoria', 'nombre_subcategoria')->where('nombre_categoria', $this->nombre_categoria);
    }

    // Función para relacionar la tabla pivote Subcategoria_Atributo. Solo se cogerán los atributos cuyo campo 'nombre_categoria' en la tabla pivote coincida con esa subcategoria
    public function atributos() {
        return $this->belongsToMany(Atributo::class, 'Subcategoria_Atributo', 'nombre_subcategoria','id_atributo')->wherePivot('nombre_categoria', $this->nombre_categoria)->withPivot('valor');
    }
}

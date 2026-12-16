<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Marca extends Model {
    protected $table = 'Marca';
    protected $primaryKey = 'id_marca';
    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'correo_proveedor',
    ];
}
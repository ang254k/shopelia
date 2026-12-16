<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Proveedor extends Authenticatable {
    protected $table = 'Proveedor';
    protected $primaryKey = 'correo';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'correo',
        'nif',
        'nombre_empresa',
        'contrasenya',
        'pais',
        'region',
        'ciudad',
        'codigo_postal',
        'calle'
    ];

    protected $hidden = ['contrasenya'];

    public function getAuthPassword() {
        return $this->contrasenya;
    }
}
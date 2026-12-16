<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Administrador extends Authenticatable {
    protected $table = 'Administrador';
    protected $primaryKey = 'correo';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'correo',
        'nombre',
        'apellidos',
        'contrasenya',
        'fecha_alta'
    ];

    protected $hidden = ['contrasenya'];

    public function getAuthPassword() {
        return $this->contrasenya;
    }

    public function chats() {
            return $this->hasMany(Chat::class, 'admin_correo');
    }
}
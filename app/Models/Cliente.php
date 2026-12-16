<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Cliente extends Authenticatable {
    use HasFactory;
    protected $table = 'Cliente';
    protected $primaryKey = 'correo';
    public $timestamps = false; // Esto es para que Laravel no busque columnas como created_at y todo eso

    public $incrementing = false;
    protected $keyType = 'string';
    protected $hidden = ['contrasenya'];

    protected $fillable = [
        'correo',
        'nombre',
        'apellidos',
        'contrasenya',
        'pais',
        'ciudad',
        'codigo_postal',
        'calle',
        'num_portal',
        'puerta',
        'puntos',
    ];
    public function pedidos() {
        return $this->hasMany(Pedido::class, 'cliente_correo', 'correo');
    }

    public function wishlist() {
        return $this->hasMany(Wishlist::class, 'cliente_correo');
    }

    public function envios() {
        return $this->hasManyThrough(Envio::class, Pedido::class, 'cliente_correo', 'id_pedido');
    }

    public function devoluciones() {
        return $this->hasManyThrough(Devolucion::class, Pedido::class, 'cliente_correo', 'id_pedido');
    }

    public function getAuthIdentifierName() {
        return 'correo'; // // Hay que decirle a Laravel que busque correo y no email por defecto
    }

    public function getAuthPassword() {
        return $this->contrasenya; // aquí igual, es contrasenya no password
    }
}
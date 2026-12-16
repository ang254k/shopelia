<?php
    namespace App\Models;

    use Illuminate\Database\Eloquent\Model;

    class Chat extends Model {
        protected $table = 'Chat';
        protected $primaryKey = 'id_chat';
        public $timestamps = false;

        protected $fillable = [
            'cliente_correo',
            'admin_correo',
            'asunto',
            'descripcion'
        ];

        public function mensajes() {
            return $this->hasMany(Mensaje::class, 'id_chat');
        }

        public function cliente() {
            return $this->belongsTo(Cliente::class, 'cliente_correo');
        }

        public function administrador() {
            return $this->belongsTo(Administrador::class, 'admin_correo');
        }
    }
?>
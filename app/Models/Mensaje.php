<?php
    namespace App\Models;

    use Illuminate\Database\Eloquent\Model;

    class Mensaje extends Model {
        protected $table = 'Mensaje';
        protected $primaryKey = 'id_mensaje';
        public $timestamps = false;

        protected $fillable = [
            'id_chat',
            'remitente',
            'contenido',
            'fecha'
        ];

        public function chat() {
            return $this->belongsTo(Chat::class, 'id_chat');
        }
    }
?>
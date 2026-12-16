<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('Cliente', function (Blueprint $table) {
            //$table->string('calle', 100)->nullable();
            //$table->unsignedInteger('num_portal')->nullable();
        });

        Schema::table('Pedido', function (Blueprint $table) {
            $table->string('cliente_correo', 100)->nullable()->after('id_pedido');
        });

        Schema::table('Pedido', function (Blueprint $table) {
            $table->foreign('cliente_correo', 'fk_pedido_cliente')
                ->references('correo')->on('Cliente')
                ->onDelete('set null')
                ->onUpdate('cascade');
        });

        Schema::table('Envio', function (Blueprint $table) {
            $table->integer('num_portal')->nullable()->default(null)->after('estado');
        });
    }

    public function down(): void
    {
        Schema::table('Envio', function (Blueprint $table) {
            $table->dropColumn('num_portal');
        });

        Schema::table('Pedido', function (Blueprint $table) {
            $table->dropForeign('fk_pedido_cliente');
        });

        Schema::table('Pedido', function (Blueprint $table) {
            $table->dropColumn('cliente_correo');
        });

        Schema::table('Cliente', function (Blueprint $table) {
            $table->dropColumn(['calle', 'num_portal']);
        });
    }
};

<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StripeController;
use App\Http\Controllers\CarritoController;
use App\Http\Controllers\EnvioController;
use App\Http\Controllers\PedidoController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\WishlistController;

Route::delete('/carrito/{correo}/{id_producto}', [CarritoController::class, 'eliminar']);
Route::put('/carrito/cantidad', [CarritoController::class, 'actualizarCantidad']);
Route::post('/carrito', [CarritoController::class, 'agregar']);
Route::post('/carrito/sincronizar', [CarritoController::class, 'sincronizar']);

Route::get('/carrito/{correo}', [CarritoController::class, 'obtenerCarrito']);
Route::post('/pago', [StripeController::class, 'pago']);

Route::get('/envio/historial/{id}', [EnvioController::class, 'historial']);
Route::get('/factura/{id_pedido}', [PedidoController::class, 'verFactura']);

Route::get('/wishlist/{correo}', [WishlistController::class, 'productos']);
Route::delete('/wishlist/{correo}/{id_producto}', [WishlistController::class, 'borrar']);
Route::post('/wishlist/{correo}/{id_producto}/anadirCarrito', [WishlistController::class, 'anadirCarrito']);
Route::post('/wishlist', [WishlistController::class, 'agregar']);

Route::get('/reseñas/{id_producto}',         [PedidoController::class, 'reseniasPorProducto']);

Route::post('/chat/crear', [ChatController::class, 'crearChat']);
Route::get('/chat/cliente/{correo}', [ChatController::class, 'obtenerChatCliente']);
Route::delete('/chat/{id_chat}', [ChatController::class, 'eliminarChat']);
Route::post('/chat/mensaje', [ChatController::class, 'enviarMensaje']);
Route::get('/chat/mensajes/{id_chat}', [ChatController::class, 'mensajes']);
Route::get('/chat/admin/{correo}', [ChatController::class, 'obtenerChatsAdmin']);
Route::post('/carrito', [CarritoController::class, 'agregar']);
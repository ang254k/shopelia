<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthClienteController;
use App\Http\Controllers\AuthProveedorController;
use App\Http\Controllers\AuthAdminController;
use App\Http\Controllers\ClienteController;
use App\Http\Controllers\PedidoController;
use App\Http\Controllers\DevolucionController;
use App\Http\Controllers\EnvioController;
use App\Http\Controllers\CarritoController;
use App\Http\Controllers\MarcaController;
use App\Http\Controllers\ProductoController;
use App\Http\Controllers\IndexController;
use App\Http\Controllers\SubcategoriaController;
use App\Http\Controllers\StripeController;
use App\Http\Controllers\CategoriaController;

/*
    Rutas a las que puedes acceder sin sesión iniciada
*/
// Cliente: registro y login
Route::post('/cliente/register', [AuthClienteController::class, 'register']);
Route::post('/cliente/login', [AuthClienteController::class, 'login']);

// Proveedor: registro y login
Route::post('/proveedor/register',[AuthProveedorController::class, 'register']);
Route::post('/proveedor/login', [AuthProveedorController::class, 'login']);

// Admin: login
Route::post('/admin/login', [AuthAdminController::class, 'login']);

// Para los productos del index
Route::get('/subcategorias/{categoria}', [SubcategoriaController::class, 'byCategoria']);
Route::get('/atributos/{categoria}/{subcategoria}', [SubcategoriaController::class, 'atributos']);
Route::get('/index/productos-categoria', [IndexController::class, 'productosPorCategoria']);
Route::get('/producto/{id}', [ProductoController::class, 'mostrar']);
Route::get('/productos', [ProductoController::class, 'buscarProductos']);



/*
    Rutas de cliente protegidas
*/
Route::middleware('cliente')->group(function () {
    // Auth cliente
    Route::post('/cliente/logout', [AuthClienteController::class, 'logout']);
    Route::get ('/cliente/user', [AuthClienteController::class, 'user']);

    // Perfil y datos
    Route::get ('/cliente/{correo}', [ClienteController::class, 'mostrar']);
    Route::put ('/cliente/{correo}', [ClienteController::class, 'editar']);

    // Pedidos y reseñas
    Route::get('/pedidos/{correo}', [PedidoController::class, 'pedidos']) ->where('correo', '.*');
    Route::post  ('/reseña', [PedidoController::class, 'resenia']);
    Route::delete('/reseña/{id}', [PedidoController::class, 'eliminarResenia']);

    // Devoluciones y envíos
    Route::get ('/devoluciones/{correo}', [DevolucionController::class, 'mostrar']);
    Route::post('/devolucion', [DevolucionController::class, 'guardar']);
    Route::get ('/envios/{correo}', [EnvioController::class, 'mostrar']);
    Route::put ('/envio/{id_envio}/estado/{nuevo_estado}', [EnvioController::class, 'actualizarEstado']);

    // Carrito
    Route::get ('/carrito/{correo}',             [CarritoController::class, 'obtenerCarrito']);
    Route::put ('/carrito/cantidad',             [CarritoController::class, 'actualizarCantidad']);
    Route::delete('/carrito/{correo}/{id_producto}', [CarritoController::class, 'eliminar']);

    // Pago con Stripe
    Route::post('/payment', [StripeController::class, 'pay']);
    Route::get('/stripe-key', function () {
        return response()->json(['key' => config('services.stripe.key')]);
    });
});


/*
    Rutas del proveedor protegidas
*/
Route::middleware('proveedor')->group(function () {
    // Auth proveedor
    Route::post('/proveedor/logout', [AuthProveedorController::class, 'logout']);
    Route::get ('/proveedor/user', [AuthProveedorController::class, 'user']);

    // Gestión de marcas
    Route::post('/marcas', [MarcaController::class, 'store']);
    Route::get ('/mis-marcas', [MarcaController::class, 'marcasDelProveedor']);

    // Gestión de productos
    Route::post('/productos', [ProductoController::class, 'store']);
    Route::get ('/mis-productos', [ProductoController::class, 'misProductos']);
    Route::put  ('/producto/{id}', [ProductoController::class, 'actualizarProducto']);

    Route::get('/categorias', [CategoriaController::class, 'index']);
    Route::get('/categorias/{nombreCategoria}', [CategoriaController::class, 'show']);

    Route::delete('/producto/{id}', [ProductoController::class, 'destroy']);

    Route::put('/marcas/{id}', [MarcaController::class, 'update']);
    Route::delete('/marcas/{id}', [MarcaController::class, 'destroy']);

});


/*
    Rutas de admin protegidas
*/
Route::middleware('auth:admin')->group(function () {
    Route::post('/admin/logout', [AuthAdminController::class, 'logout']);
    Route::get ('/admin/user', [AuthAdminController::class, 'user']);
});


Route::get('/{any}', function () {
    return view('welcome');
    return view('welcome');
})->where('any', '.*');
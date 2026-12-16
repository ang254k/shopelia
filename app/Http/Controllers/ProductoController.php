<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use App\Models\Producto;
use App\Models\Marca;

class ProductoController extends Controller {
    public function __construct() {
        $this->middleware('proveedor')->except(['mostrar', 'buscarProductos']);
    }

    // Para subir productos en la tienda
    public function store(Request $request) {
        $prov = Auth::guard('proveedor')->user();

        $data = $request->validate([
            'nombre'               => 'required|string|max:100',
            'descripcion'          => 'required|string',
            'precio'               => 'required|numeric',
            'imagen'               => 'required|image|mimes:jpg,jpeg,png|max:2048',
            'stock'                => 'required|integer',
            'id_marca'             => 'required|integer|exists:Marca,id_marca',
            'nombre_categoria'     => 'required|string|exists:Categoria,nombre_categoria',
            'nombre_subcategoria'  => [
                'required','string',
                Rule::exists('Subcategoria','nombre_subcategoria')
                    ->where('nombre_categoria', $request->nombre_categoria),
            ],
            'atributos'            => 'required|array',
            'atributos.*'          => 'nullable|string',
        ]);

        $marca = Marca::where('id_marca', $data['id_marca'])
                      ->where('correo_proveedor', $prov->correo)
                      ->firstOrFail();

        $path = $request->file('imagen')->store('imagenes', 'public');

        $prod = Producto::create([
            'nombre'               => $data['nombre'],
            'descripcion'          => $data['descripcion'],
            'precio'               => $data['precio'],
            'imagen'               => 'storage/' . $path,
            'stock'                => $data['stock'],
            'id_marca'             => $marca->id_marca,
            'proveedor_correo'     => $prov->correo,
            'nombre_categoria'     => $data['nombre_categoria'],
            'nombre_subcategoria'  => $data['nombre_subcategoria'],
        ]);

        $sync = [];
        foreach ($data['atributos'] as $idA => $v) {
            if ($v !== null && $v !== '') {
                $sync[$idA] = ['valor' => $v];
            }
        }
        $prod->atributos()->sync($sync);

        return response()->json(['mensaje' => 'Producto subido correctamente'], 201);
    }

    // Para que el proveedor vea los productos que ha subido
    public function misProductos() {
        $prov = Auth::guard('proveedor')->user();

        return Producto::where('proveedor_correo', $prov->correo)
                       ->with(['marca','categoria','subcategoria','atributos'])
                       ->get();
    }

    public function obtenerProducto($id) {
        $prov = Auth::guard('proveedor')->user();

        return Producto::where('id_producto', $id)
                       ->where('proveedor_correo', $prov->correo)
                       ->with('atributos')
                       ->firstOrFail();
    }

    public function mostrar($id) {
        $producto = \App\Models\Producto::with([
            'marca',
            'proveedor',
            'categoria',
            'subcategoria',
            'atributos'
        ])->findOrFail($id);

        return response()->json([
            'id_producto'         => $producto->id_producto,
            'nombre'              => $producto->nombre,
            'descripcion'         => $producto->descripcion,
            'precio'              => $producto->precio,
            'precio_original'     => $producto->precio_original ?? '',
            'stock'               => $producto->stock,
            'imagen'              => $producto->imagen,
            'id_marca'            => $producto->id_marca,
            'nombre_marca'        => $producto->marca?->nombre ?? '',
            'proveedor_correo'    => $producto->proveedor_correo,
            'nombre_proveedor'    => $producto->proveedor?->nombre_empresa ?? '',
            'nombre_categoria'    => $producto->nombre_categoria,
            'nombre_subcategoria' => $producto->nombre_subcategoria,
            'categoria'           => $producto->categoria?->nombre_categoria ?? '',
            'subcategoria'        => $producto->subcategoria?->nombre_subcategoria ?? '',
            'atributos'           => $producto->atributos->map(function($a) {
                return [
                    'id'    => $a->id_atributo,
                    'nombre'=> $a->nombre,
                    'valor' => $a->pivot->valor
                ];
            }),
        ]);
    }

    // Para actualizar el producto
    public function actualizarProducto(Request $request, $id) {
        $prov = Auth::guard('proveedor')->user();

        $prod = Producto::where('id_producto', $id)
                        ->where('proveedor_correo', $prov->correo)
                        ->firstOrFail();

        $data = $request->validate([
            'nombre'               => 'sometimes|string|max:100',
            'descripcion'          => 'sometimes|string',
            'precio'               => 'sometimes|numeric',
            'precio_original'      => 'nullable|numeric',
            'stock'                => 'sometimes|integer',
            'nombre_categoria'     => 'sometimes|string|exists:Categoria,nombre_categoria',
            'nombre_subcategoria'  => [
                'sometimes','string',
                Rule::exists('Subcategoria','nombre_subcategoria')
                    ->where('nombre_categoria',$request->nombre_categoria),
            ],
            'imagen'               => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'atributos'            => 'sometimes|array',
            'atributos.*'          => 'nullable|string',
        ]);

        if ($request->hasFile('imagen')) {
            Storage::disk('public')
                   ->delete(str_replace('storage/','',$prod->imagen));
            $path = $request->file('imagen')->store('imagenes','public');
            $data['imagen'] = 'storage/'.$path;
        }

        $prod->update($data);

        if ($request->has('atributos')) {
            $sync = [];
            foreach ($request->input('atributos', []) as $idA => $v) {
                if ($v !== null && $v !== '') {
                    $sync[$idA] = ['valor' => $v];
                }
            }
            $prod->atributos()->sync($sync);
        }

        return response()->json(['mensaje'=>'Producto actualizado correctamente']);
    }

    // Eliminar el producto
    public function destroy($id) {
        $prov = Auth::guard('proveedor')->user();

        $producto = \App\Models\Producto::where('id_producto', $id)
            ->where('proveedor_correo', $prov->correo)
            ->firstOrFail();

        if ($producto->imagen && Storage::disk('public')->exists(str_replace('storage/', '', $producto->imagen))) {
            Storage::disk('public')->delete(str_replace('storage/', '', $producto->imagen));
        }
        $producto->delete();

        return response()->json(['mensaje' => 'Producto eliminado correctamente']);
    }

    public function buscarProductos(Request $request) {
        $q = trim($request->input('q'));
        $perPage = intval($request->input('per_page', 12));
        $page = intval($request->input('page', 1));

        if (!$q) {
            $sugeridos = Producto::inRandomOrder()->limit(8)->get();
            return response()->json([
                'resultados' => [],
                'sugeridos' => $sugeridos,
                'current_page' => 1,
                'last_page' => 1,
                'total' => 0
            ]);
        }

        $productos = Producto::where('nombre', 'like', "%{$q}%")
            ->orWhere('descripcion', 'like', "%{$q}%")
            ->with(['marca', 'atributos'])
            ->paginate($perPage, ['*'], 'page', $page);

        $resultados = $productos->items();
        $lastPage = $productos->lastPage();
        $currentPage = $productos->currentPage();
        $total = $productos->total();

        $sugeridos = [];
        if (count($resultados) == 0) {
            $sugeridos = Producto::inRandomOrder()->limit(8)->get();
        }

        return response()->json([
            'resultados' => $resultados,
            'sugeridos' => $sugeridos,
            'current_page' => $currentPage,
            'last_page' => $lastPage,
            'total' => $total
        ]);
    }
}
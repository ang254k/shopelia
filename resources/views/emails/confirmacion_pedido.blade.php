<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Confirmación del Pedido</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; color: #333;">

    <div style="max-width: 700px; margin: auto; background-color: #ffffff; padding: 30px; border-radius: 8px; border: 1px solid #ddd;">
        
        <h2 style="color: #FA8232; border-bottom: 2px solid #FA8232; padding-bottom: 10px;">
            Confirmación del Pedido #{{ $pedido->id_pedido }}
        </h2>

        <h3 style="margin-top: 30px; color: #2DA5F3;">Dirección de envío</h3>
        <p style="margin: 4px 0;">{{ $direccion->calle }}, {{ $direccion->num_portal ?? 's/n' }}, puerta {{ $direccion->puerta }}</p>
        <p style="margin: 4px 0;">{{ $direccion->codigo_postal }}, {{ $direccion->ciudad }}, {{ $direccion->pais }}</p>

        <h3 style="margin-top: 30px; color: #2DA5F3;">Resumen del pedido</h3>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <thead>
                <tr style="background-color: #f0f0f0;">
                    <th style="text-align: left; padding: 8px;">Producto</th>
                    <th style="text-align: center; padding: 8px;">Cantidad</th>
                    <th style="text-align: right; padding: 8px;">Precio</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($carrito as $item)
                <tr style="border-bottom: 1px solid #ddd;">
                    <td style="padding: 8px; display: flex; align-items: center; gap: 10px;">
                        <img src="{{ $message->embed($item->imagen) }}" alt="{{ $item->nombre }}" width="60" height="60" style="border-radius: 4px; border: 1px solid #ccc;" />
                        {{ $item->nombre }}
                    </td>
                    <td style="text-align: center;">{{ $item->cantidad }}</td>
                    <td style="text-align: right;">€{{ number_format($item->precio, 2) }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>

        <div style="text-align: right; margin-top: 20px;">
            <h4 style="color: #333;">Total pagado: <span style="color: #FA8232;">€{{ number_format($pedido->total, 2) }}</span></h4>
        </div>

        <p style="margin-top: 40px; font-size: 14px; color: #777;">Gracias por tu compra. Te avisaremos cuando el pedido esté en camino.</p>
    </div>

</body>
</html>

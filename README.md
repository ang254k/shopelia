# Shopelia

Plataforma e-commerce full-stack desarrollada en equipo con **Laravel 10**, **React 19**, **Vite 5** y **MySQL**, con gestión multi-rol (**cliente**, **proveedor** y **administrador**), carrito persistente, pasarela de pago con **Stripe**, confirmación de pedidos por correo y seguimiento/simulación de envíos.

---

## Stack Tecnológico

| Capa | Tecnologías y librerías principales |
| :--- | :--- |
| **Backend** | Laravel 10 (`^10.10`), PHP (`^8.1`), Eloquent ORM, Laravel Sanctum, Laravel Mail, `stripe/stripe-php` (`^17.3`), `beyondcode/laravel-websockets` (`^1.14`) |
| **Frontend** | React (`^19.1.0`), React Router DOM (`^7.6.0`), Vite (`^5.0.0`), Axios (`^1.9.0`), `@stripe/react-stripe-js` (`^3.7.0`), `laravel-echo` (`^2.1.5`), `pusher-js` (`^8.4.0`), React Icons (`^5.5.0`) |
| **Base de datos** | MySQL (desarrollado originalmente con MySQL y conexión SSL configurada vía `ca.pem` en entorno remoto) |

---

## Capturas

| Vista de producto | Carrito de compras | Factura |
| :---: | :---: | :---: |
| <img width="1173" height="837" alt="Vista de producto" src="https://github.com/user-attachments/assets/58ee20db-de3a-4592-a92f-9b371f5f6be6" /> | <img width="1867" height="725" alt="Carrito de compras" src="https://github.com/user-attachments/assets/80dda76f-dc97-4736-91fa-3e297a20d2c4" /> | <img width="957" height="843" alt="Factura" src="https://github.com/user-attachments/assets/6683fd37-930f-43fa-b11f-e77b5a5a1873" /> |

---

## Mi Participación en el Proyecto

Shopelia se construyó de forma colaborativa en equipo. Mis principales áreas de trabajo fueron:

- **Autenticación de clientes:** implementación del flujo de registro, inicio de sesión, cierre de sesión y protección de rutas mediante el *guard* `cliente`, `AuthClienteController` y `ClienteMiddleware`, con contraseñas hasheadas (`Hash::make` / `attempt()`).

- **Carrito de compras:** desarrollo de la lógica de carrito en `CarritoController` y `Carrito.jsx` (añadir, eliminar, ajustar cantidades respetando el stock, consultar puntos del cliente y sincronizar el carrito de `localStorage` con la base de datos al iniciar sesión).

- **Pasarela de pago (Stripe):** integración de pagos con tarjeta mediante `PaymentIntent` en `StripeController`, validación previa del carrito, creación transaccional del pedido (`Pedido`, `DetallePedido`, `Pago`, `Envio`), descuento de stock, gestión de puntos del cliente y vaciado del carrito.

- **Correo de confirmación de pedido:** creación del *Mailable* `ConfirmacionPedido` y su plantilla Blade (`resources/views/emails/confirmacion_pedido.blade.php`), enviando el número de pedido, dirección de envío, desglose de productos con imagen embebida (`$message->embed(...)`) y total pagado.

- **Simulación de envío e historial/progreso:** implementación del seguimiento de envíos en `EnvioController`, `Envios.jsx` e `HistorialEnvio.jsx`, incluyendo la consulta del historial de estados por pedido y la simulación progresiva de estados del envío.

*(El resto de módulos de la plataforma —autenticación de proveedores y administradores, panel de proveedores, catálogo, búsqueda y filtros, gestión de marcas, chat en tiempo real, wishlist, devoluciones y reseñas— fueron desarrollados junto al resto del equipo).*

---

## Estructura Principal del Proyecto

```text
├── app/
│   ├── Http/
│   │   ├── Controllers/      # Auth*Controller, CarritoController, StripeController, EnvioController, etc.
│   │   ├── Middleware/       # ClienteMiddleware, ProveedorMiddleware, AdminMiddleware, etc.
│   │   └── Kernel.php        # Aliases de middleware ('cliente', 'proveedor', 'admin')
│   ├── Mail/
│   │   └── ConfirmacionPedido.php
│   ├── Models/               # Cliente, Proveedor, Administrador, Producto, Carrito, Pedido, Envio, etc.
│   └── Providers/            # AuthServiceProvider, PlainTextUserProvider, etc.
├── config/                   # auth.php, database.php, mail.php, services.php, websockets.php
├── database/                 # Migraciones, seeders y factories
├── resources/
│   ├── js/
│   │   ├── components/       # Header, Footer, BotonesNaranjas, wrappers, etc.
│   │   └── pages/            # Carrito.jsx, Envios.jsx, HistorialEnvio.jsx, ConfirmacionPedido.jsx, etc.
│   └── views/
│       ├── welcome.blade.php
│       └── emails/confirmacion_pedido.blade.php
├── routes/                   # web.php, api.php, channels.php
├── composer.json
├── package.json
└── vite.config.js
```

---

## Instalación y Ejecución en Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/ang254k/shopelia.git
cd shopelia
```

### 2. Instalar dependencias de PHP y Node

```bash
composer install
npm ci
```

### 3. Configurar el entorno (`.env`)

Crea tu archivo `.env` a partir de `.env.example` y genera la clave de aplicación:

```bash
php artisan key:generate
```

Variables principales utilizadas por la aplicación:

- **App:** `APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_DEBUG`, `APP_URL`
- **Base de datos (MySQL):** `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`, `DB_SOCKET` *(y ruta al certificado SSL `ca.pem` si tu instancia MySQL exige TLS)*
- **Stripe:** `STRIPE_KEY`, `STRIPE_SECRET`
- **Correo:** `MAIL_MAILER`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_ENCRYPTION`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME`
- **WebSockets / Broadcasting:** `BROADCAST_DRIVER`, `PUSHER_APP_ID`, `PUSHER_APP_KEY`, `PUSHER_APP_SECRET`, `PUSHER_APP_CLUSTER`, `PUSHER_HOST`, `PUSHER_PORT`, `PUSHER_SCHEME`

### 4. Preparar almacenamiento público

```bash
php artisan storage:link
```

### 5. Levantar los servidores en desarrollo

```bash
php artisan serve
npm run dev
```

---

## 6. Notas y Mejoras Futuras

Shopelia es un proyecto de etapa formativa desarrollado en equipo que refleja las decisiones técnicas tomadas en su momento. Para ejecutarlo en local es necesario configurar las variables de entorno en un `.env` propio (base de datos, claves de test de Stripe, correo y WebSockets).

Si se retomase para llevarlo a un entorno de producción, las principales mejoras serían:

- **Cálculo del total en servidor:** derivar el importe final directamente desde la base de datos (productos del carrito y descuentos por puntos) en lugar de confiar en el total enviado por el cliente.
- **Webhooks de Stripe:** gestionar la confirmación del pago de forma asíncrona mediante eventos de Stripe para desacoplar el cobro de la actualización del pedido.
- **Almacenamiento de imágenes en la nube:** migrar la subida de imágenes de productos desde el almacenamiento local (`storage/app/public/imagenes`) a un servicio externo como **Cloudinary**, evitando depender del sistema de archivos del servidor o del enlace simbólico `storage:link` en despliegues.
- **Seguridad en todos los roles:** sustituir el proveedor en texto plano del rol de administrador (`PlainTextUserProvider`) por contraseñas hasheadas con bcrypt, alineándolo con el flujo de clientes.
- **Base de datos y despliegue:** migrar el esquema de MySQL a un entorno más actual (como PostgreSQL) y añadir *seeders* completos con datos y productos de ejemplo para facilitar la puesta en marcha local.

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Shopelia</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <head>
    <!-- Fuente del body -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;700&display=swap" rel="stylesheet">

   
</head>
    @viteReactRefresh

    @vite('resources/js/app.jsx')
</head>

<body>
    <div id="root"></div>
</body>

</html>
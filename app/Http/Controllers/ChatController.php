<?php
    namespace App\Http\Controllers;

    use Illuminate\Http\Request;
    use App\Models\Chat;
    use App\Models\Mensaje;
    use App\Models\Administrador;

    class ChatController extends Controller
    {
        public function crearChat(Request $request)
        {
            $request->validate([
                'cliente_correo' => 'required|email',
                'asunto' => 'required|string|max:100',
                'descripcion' => 'required|string',
            ]);

            $admin = Administrador::inRandomOrder()->first();
            if (!$admin) {
                return response()->json(['error' => 'No hay administradores disponibles'], 404);
            }

            $chat = Chat::create([
                'cliente_correo' => $request->cliente_correo,
                'admin_correo' => $admin->correo,
                'asunto' => $request->asunto,
                'descripcion' => $request->descripcion
            ]);

            return response()->json($chat->load('mensajes'), 201);
        }

        public function obtenerChatCliente($correo) {
            $chat = Chat::where('cliente_correo', $correo)->with('mensajes')->first();
            if (!$chat) {
                return response()->json(null);
            }
            return response()->json($chat);
        }

        public function obtenerChatsAdmin($adminCorreo) {
            return Chat::where('admin_correo', $adminCorreo)->get();
        }

        public function mensajes($id_chat) {
            return Mensaje::where('id_chat', $id_chat)->orderBy('fecha')->get();
        }

        public function enviarMensaje(Request $request) {
            try {
                $request->validate([
                    'id_chat' => 'required|exists:Chat,id_chat',
                    'remitente' => 'required|in:cliente,admin',
                    'contenido' => 'required|string'
                ]);

                if (!Chat::where('id_chat', $request->id_chat)->exists()) {
                    return response()->json(['error' => 'El chat no existe'], 404);
                }

                $mensaje = Mensaje::create([
                    'id_chat' => $request->id_chat,
                    'remitente' => $request->remitente,
                    'contenido' => $request->contenido,
                    'fecha' => now()
                ]);

                return response()->json($mensaje, 201);
            } catch (\Throwable $e) {
                return response()->json(['error' => $e->getMessage(), 'trace' => $e->getTraceAsString()], 500);
            }
        }


        public function eliminarChat($id_chat) {
            $chat = Chat::find($id_chat);
            if ($chat) {
                $chat->delete();
                return response()->json(['mensaje' => 'Chat eliminado correctamente']);
            }
            return response()->json(['error' => 'Chat no encontrado'], 404);
        }
    }
?>
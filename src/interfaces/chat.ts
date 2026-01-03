import { Mensaje } from "./mensaje";

export interface Chat {
    id: string;
    nombre: string;
    ultimoMensaje?: string;
    fecha_enviado: string;
    mensajes: Mensaje[];
}
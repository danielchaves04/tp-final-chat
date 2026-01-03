import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Chat } from '../../interfaces/chat';
import { Mensaje } from '../../interfaces/mensaje';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  /* Mook de chats guardado */
  public _chats: WritableSignal<Chat[]> = signal(this.createMook())
  public readonly chats: Signal<Chat[]> = this._chats
  constructor() { }

  /* CARGA DATOS mook (de prueba) */
  private createMook(): Chat[] {
    const now = (new Date()).toISOString()
    return [
      {
        id: '1',
        nombre: 'Lucia',
        ultimoMensaje: 'Nos vemos mañana',
        fecha_enviado: now,
        mensajes: [
          {
            id: '1',
            mensaje: 'Hola!',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + 5 * 60_000)).toString()
          },
          {
            id: '2',
            mensaje: 'De nada. Hasta luego.',
            fromMe: true,
            fecha: ((new Date()).setTime((new Date()).getTime() + 32 * 60_000)).toString()
          }
        ]
      },
      {
        id: '2',
        nombre: 'Laura',
        ultimoMensaje: 'Te esperamos',
        fecha_enviado: ((new Date()).setTime((new Date()).getTime() + 4 * 60_000)).toString(),
        mensajes: [
          {
            id: '1',
            mensaje: 'Hola!',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + 14 * 60_000)).toString()
          },
          {
            id: '2',
            mensaje: 'Que tal?',
            fromMe: true,
            fecha: ((new Date()).setTime((new Date()).getTime() + 43 * 60_000)).toString()
          }
        ]
      },
      {
        id: '3',
        nombre: 'Luis',
        ultimoMensaje: 'No puedo.',
        fecha_enviado: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString(),
        mensajes: [
          {
            id: '1',
            mensaje: '¿Está seguro?',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString()
          },
          {
            id: '2',
            mensaje: '¡Salgo ya mismo!',
            fromMe: true,
            fecha: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString()
          },
          {
            id: '3',
            mensaje: '¡Otro texto!',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString()
          }
        ]
      },
      {
        id: '4',
        nombre: 'Lorena',
        ultimoMensaje: 'Debería traer vos',
        fecha_enviado: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString(),
        mensajes: [
          {
            id: '1',
            mensaje: 'Necesito dos kilos de pan, por favor',
            fromMe: false,
            fecha: now
          },
          {
            id: '2',
            mensaje: 'Nada más',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString()
          }
        ]
      },
      {
        id: '5',
        nombre: 'Leopoldo',
        ultimoMensaje: 'esta bien',
        fecha_enviado: new Date().toISOString(),
        mensajes: [
          {
            id: '1',
            mensaje: 'Hola!',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString()
          },
          {
            id: '2',
            mensaje: 'Que tal?',
            fromMe: false,
            fecha: ((new Date()).setTime((new Date()).getTime() + Math.random() * 60_000)).toString()
          }
        ]
      }

    ]
  }

  getChatsSnapshot(): Chat[] {
    return this._chats()
  }



  /* Obtener chat por id */
  getChatSignal(id: string): Signal<Chat | undefined> {
    return computed(
      () => {
        return this._chats().find(chat => chat.id === id)
      })
  }

  /* Crear un chat */
  createChat(name: string): Chat {
    //Creo el chat a partir de los datos recibidos
    const new_chat: Chat = {
      id: Date.now().toString(),
      nombre: name,
      ultimoMensaje: '',
      fecha_enviado: new Date().toISOString(),
      mensajes: []
    }
    /* Actualizo la señal */
    this._chats.update(
      (chats_actuales) => {
        return [...chats_actuales, new_chat]
      }
    )
    return new_chat
  }

  sendMessage(chat_id: string, text: string, fromMe = true): Mensaje | undefined {
    const new_message: Mensaje = {
      id: Date.now().toString(),
      mensaje: text,
      fromMe: fromMe,
      fecha: new Date().toISOString()
    }

    this._chats.update(
      (chats_actuales) => {
        return chats_actuales.map(
          (chat) => {
            /* Si no son el chat que quiero actualizar dejo el mensaje asi como esta */
            if (chat.id !== chat_id) {
              return chat
            }
            const updated_messages = [...chat.mensajes, new_message]
            return {
              ...chat,
              mensajes: updated_messages,
              ultimoMensaje: text
            }
          }
        )
      }
    )
    return new_message
  }

}
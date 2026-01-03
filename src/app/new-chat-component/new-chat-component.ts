import { Component, computed, Signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChatService } from '../servicios/chat';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Chat } from '../../interfaces/chat';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-chat-component',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './new-chat-component.html',
  styleUrl: './new-chat-component.css',
})
export class NewChatComponent {
  chatSignal!: Signal<Chat | undefined>

  nombre = ''
  inicial = ''

  newText = ''
  private id?: string


  constructor(public route: ActivatedRoute, public chatService: ChatService, public router: Router) {
    //this.id = this.route.snapshot.params['id']
    //this.chatSignal = this.chatService.getChatSignal(this.id)
  }

  ngOnInit() {
    //busca dentro de la URL el paramentro :id
    this.id = this.route.snapshot.paramMap.get('id') ?? undefined
    if (this.id) {
      this.chatSignal = this.chatService.getChatSignal(this.id)
    }
    else {
      this.chatSignal = computed(() => undefined)
    }
  }

  create() {
    if (!this.nombre.trim()) {
      return
    }
    const chat = this.chatService.createChat(this.nombre.trim())
    if (!this.nombre.trim()) {
      this.chatService.sendMessage(chat.id, this.nombre.trim(), true)
    }

    this.router.navigate(['/chats', chat.id])
  }

  cancel() {
    this.router.navigate(['/chats'])
  }



  enviar() {
    if (!this.id || !this.newText.trim()) {
      //no se envia si esta condición es verdadera.
      return
    }
    this.chatService.sendMessage(this.id, this.newText.trim(), true)
    this.newText = ''
  }

  formateDate(fecha: string) {
    if (!fecha) {
      return ''
    }
    const datetime = new Date(fecha);
    return datetime.toLocaleDateString()
  }

  irInicio() {
    this.router.navigate(['/'])
  }

  nuevo() {
    this.router.navigate(['/nuevo'])
  }

}

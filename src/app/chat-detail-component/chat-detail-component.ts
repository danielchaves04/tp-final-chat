import { CommonModule } from '@angular/common';
import { Component, computed, Signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ChatService } from '../servicios/chat';
import { Chat } from '../../interfaces/chat';
import { Router } from '@angular/router';
import { FechaPipesPipe } from '../pipes/fecha-pipes-pipe';

@Component({
  selector: 'app-chat-detail-component, app-chats-component',
  imports: [CommonModule, FormsModule, RouterLink, FechaPipesPipe],
  templateUrl: './chat-detail-component.html',
  styleUrl: './chat-detail-component.css',
})

export class ChatDetailComponent {
  chatSignal!: Signal<Chat | undefined>
  newText = ''
  private id?: string

  //lo extraje de new-chat-component.ts
  nombre = ''
  inicial = ''

  constructor(private route: ActivatedRoute, public chatService: ChatService, private router: Router) {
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

  open(id: string) {
    //rediceccion
    this.router.navigate(['/chats', id])
  }

  irInicio() {
    this.router.navigate(['/'])
  }

  nuevo(id: string) {
    this.router.navigate(['/nuevo', this.id])
  }

  //lo extraje de new-chat-component.ts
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
}

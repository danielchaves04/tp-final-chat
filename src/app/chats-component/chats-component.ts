import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ChatService } from '../servicios/chat';
import { FechaPipesPipe } from '../pipes/fecha-pipes-pipe';


@Component({
  selector: 'app-chats-component',
  imports: [CommonModule, RouterLink, FechaPipesPipe],
  templateUrl: './chats-component.html',
  styleUrl: './chats-component.css',
})
export class ChatsComponent {

  constructor(public chatService: ChatService, public router: Router) {
  }

  open(id: string) {
    //redireccion
    this.router.navigate(['/chats', id])
  }

  irInicio() {
    this.router.navigate(['/'])
  }


  filterBy(nameInput: HTMLInputElement) {
    //this.chatService.chats.update(p  => p.filter(p => p.nombre === nameInput.value))
  }

}

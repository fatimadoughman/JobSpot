import { Component, Input, OnInit } from '@angular/core';
import { MessageboxComponent } from '../messagebox/messagebox.component';
import { ChattingComponent } from '../Chatting/Chatting.component';
import { EmptyComponent } from '../Empty/Empty.component';

@Component({
  selector: 'app-Chat',
  templateUrl: './Chat.component.html',
  styleUrls: ['./Chat.component.scss'],
  standalone:true,
  imports:[MessageboxComponent,ChattingComponent,EmptyComponent]
})
export class ChatComponent implements OnInit {
  @Input() receiverId: string | null = null;
  constructor() { }

  ngOnInit() {
  }
  selectedUser: any;

  onContactSelected(user: any) {
    this.selectedUser = user;
  }
  onCloseChat() {
    this.selectedUser = null;
  }
}

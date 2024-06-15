import { NgClass } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { getFirestore, collection, addDoc, where, getDocs, orderBy, query, onSnapshot } from 'firebase/firestore';

@Component({
  selector: 'app-Chatting',
  templateUrl: './Chatting.component.html',
  styleUrls: ['./Chatting.component.css'],
  standalone: true,
  imports:[NgClass]
})
export class ChattingComponent implements OnInit {
  @Input() selectedUser: any;
  messages: any[] = [];

  private unsubscribe: any;

  constructor() {}
userid=localStorage.getItem('userId')
  ngOnChanges(changes: SimpleChanges) {
    if (changes.selectedUser && !changes.selectedUser.firstChange) {
      this.loadMessages();
      this.subscribeToMessages();
    }
  }

  ngOnDestroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  subscribeToMessages() {
    try {
      const db = getFirestore();
      const messagesRef = collection(db, 'Messages');

      const q = query(
        messagesRef,
        where('senderId', 'in', [localStorage.getItem('userId'), this.selectedUser.uid]),
        where('receiverId', 'in', [localStorage.getItem('userId'), this.selectedUser.uid]),
        orderBy('createdAt', 'asc')
      );

      this.unsubscribe = onSnapshot(q, (snapshot) => {
        snapshot.docChanges().forEach((change) => {
          const messageData = { id: change.doc.id, ...change.doc.data() };
          const existingMessageIndex = this.messages.findIndex(msg => msg.id === messageData.id);

          if (change.type === 'added') {
            if (existingMessageIndex === -1) {
              this.messages.push(messageData);
            }
          } else if (change.type === 'modified') {
            if (existingMessageIndex !== -1) {
              this.messages[existingMessageIndex] = messageData;
            }
          } else if (change.type === 'removed') {
            if (existingMessageIndex !== -1) {
              this.messages.splice(existingMessageIndex, 1);
            }
          }
        });
        console.log('Messages updated:', this.messages);
      });
    } catch (error) {
      console.error('Error subscribing to messages:', error);
    }
  }

  ngOnInit() {
    if (this.selectedUser) {
      this.loadMessages();
    }
  }

  async loadMessages() {
    if (!this.selectedUser || !this.selectedUser.uid) {
      console.error('No selected user or uid available.');
      return;
    }

    try {
      const db = getFirestore();
      const messagesRef = collection(db, 'Messages');

      const q = query(
        messagesRef,
        where('senderId', 'in', [localStorage.getItem('userId'), this.selectedUser.uid]),
        where('receiverId', 'in', [localStorage.getItem('userId'), this.selectedUser.uid]),
        orderBy('createdAt', 'asc')
      );

      const querySnapshot = await getDocs(q);

      this.messages = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      console.log('Messages loaded successfully:', this.messages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }

  async addMessage(messageText: string) {
    try {
      if (!this.selectedUser || !this.selectedUser.uid) {
        console.error('No selected user or uid available.');
        return;
      }

      const db = getFirestore();
      const messagesRef = collection(db, 'Messages');

      const newMessage = {
        senderId: localStorage.getItem('userId'),
        receiverId: this.selectedUser.uid,
        text: messageText,
        createdAt: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
      }),
      };

      const docRef = await addDoc(messagesRef, newMessage);

      console.log('Message added successfully with ID:', docRef.id);
    } catch (error) {
      console.error('Error adding message:', error);
    }
  }
}

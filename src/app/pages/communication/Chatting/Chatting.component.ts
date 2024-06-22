import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { getFirestore, collection, addDoc, where, getDocs, orderBy, query, onSnapshot, doc, updateDoc, limit, getDoc,   } from 'firebase/firestore';
import { EmptyComponent } from '../Empty/Empty.component';

@Component({
  selector: 'app-Chatting',
  templateUrl: './Chatting.component.html',
  styleUrls: ['./Chatting.component.css'],
  standalone: true,
  imports:[NgClass,FormsModule,EmptyComponent]
})
export class ChattingComponent implements OnInit {
  @Input() selectedUser: any;
  @Input() selectedMessage: any;
  @Output() closeChat = new EventEmitter<void>();
  messages: any[] = [];
  private unsubscribe: any;
  userid = localStorage.getItem('userId');
  messageInput: string;

  constructor( ) {}

  async ngOnInit() {
    const targetElement = document.getElementById('chatting')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "start" });
      }
    if (this.selectedUser) {
      this.loadMessages();
      this.subscribeToMessages();

    }


  }

  ngOnChanges(changes: SimpleChanges) {
    const targetElement = document.getElementById('chatting')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    if (changes.selectedUser && changes.selectedUser.currentValue) {
      this.loadMessages();
      if (this.unsubscribe) {
        this.unsubscribe();
      }
      this.subscribeToMessages();
    }
    if (changes.selectedMessage && changes.selectedMessage.currentValue) {
      this.loadMessages();
    }
  }

  ngOnDestroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  subscribeToMessages() {
    if (!this.selectedUser || !this.selectedUser.uid) {
      console.error('No selected user or uid available for subscription.');
      return;
    }

    try {
      const db = getFirestore();
      const messagesRef = collection(db, 'Messages');
      const q = query(
        messagesRef,
        where('senderId', 'in', [this.userid, this.selectedUser.uid]),
        where('receiverId', 'in', [this.userid, this.selectedUser.uid]),
        orderBy('createdAt', 'asc')
      );

      this.unsubscribe = onSnapshot(q, (snapshot) => {
        snapshot.docChanges().forEach((change) => {
          const messageData = { id: change.doc.id, ...change.doc.data() };
          const existingMessageIndex = this.messages.findIndex(msg => msg.id === messageData.id);

          if (change.type === 'added' && this.isValidMessage(messageData)) {
            if (existingMessageIndex === -1) {
              this.messages.push(messageData);
            }
          } else if (change.type === 'modified' && this.isValidMessage(messageData)) {
            if (existingMessageIndex !== -1) {
              this.messages[existingMessageIndex] = messageData;
            }
          } else if (change.type === 'removed') {
            if (existingMessageIndex !== -1) {
              this.messages.splice(existingMessageIndex, 1);
            }
          }
        });


        this.messages.sort((a, b) => a.createdAt - b.createdAt);

        console.log('Messages updated:', this.messages);
      });
    } catch (error) {
      console.error('Error subscribing to messages:', error);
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
        where('senderId', 'in', [this.userid, this.selectedUser.uid]),
        where('receiverId', 'in', [this.userid, this.selectedUser.uid]),
        orderBy('createdAt', 'asc')
      );

      const querySnapshot = await getDocs(q);
      this.messages = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return this.isValidMessage(data) ? { id: doc.id, ...data } : null;
      }).filter(message => message !== null);

      console.log('Messages loaded successfully:', this.messages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }
  async addMessage(messageText: string) {
    try {
      const db = getFirestore();
      const userDocRef = doc(db, 'Users', localStorage.getItem('docid'));
      const userDoc = await getDoc(userDocRef);
      const userData = userDoc.data();
      console.log(userData)
      const messagesRef = collection(db, 'Messages');
      const newMessage = {
        senderId: this.userid,
        receiverId: this.selectedUser.uid,
        text: messageText,
        createdAt: new Date().toLocaleString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        sendername:localStorage.getItem('Username'),
        recivername:this.selectedUser.name,
        profileUrlReceiver: this.selectedUser.profileUrl,
        profileUrlSender:userDoc.data().profileUrl,
        read: false,
        messageCount: 1
      };

      await addDoc(messagesRef, newMessage);
      console.log('Message added successfully');


      await this.updateMessageCount();

      this.messageInput = '';
    } catch (error) {
      console.error('Error adding message:', error);
    }
  }

  private async updateMessageCount() {
    try {
      const db = getFirestore();
      const senderMessagesRef = collection(db, 'Messages');
      const q = query(
        senderMessagesRef,
        where('senderId', '==', this.userid),
        where('receiverId', '==', this.selectedUser.uid),
        orderBy('createdAt', 'desc'),
        where('read','==',false),
        limit(1)
      );

      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const latestMessageDoc = querySnapshot.docs[0];
        const latestMessageId = latestMessageDoc.id;

        const messageCount = latestMessageDoc.data().messageCount || 0;


        await updateDoc(doc(db, 'Messages', latestMessageId), {
          messageCount: messageCount + 1
        });

        console.log('Message count updated successfully');
      } else {
        console.error('No messages found for the sender and receiver');
      }
    } catch (error) {
      console.error('Error updating message count:', error);
    }
  }



  private isValidMessage(message: any): boolean {
    return message && message.text && message.senderId && message.receiverId && message.createdAt;
  }

  gotoempty() {
    this.closeChat.emit();
  }



}

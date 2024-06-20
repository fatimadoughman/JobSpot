import { NgClass } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { getFirestore, collection, addDoc, where, getDocs, orderBy, query, onSnapshot, doc, updateDoc, Firestore } from 'firebase/firestore';

@Component({
  selector: 'app-Chatting',
  templateUrl: './Chatting.component.html',
  styleUrls: ['./Chatting.component.css'],
  standalone: true,
  imports:[NgClass,FormsModule]
})
export class ChattingComponent implements OnInit {
  @Input() selectedUser: any;
  @Input() selectedMessage: any;  // Added to handle selected message
  messages: any[] = [];
  private unsubscribe: any;
  userid = localStorage.getItem('userId');
  messageInput: string;

  constructor() {}

  ngOnInit() {
    const targetElement = document.getElementById('chatting')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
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
      this.loadMessages();  // Load messages based on selected message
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

        // Sort messages by createdAt after changes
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
    if (!this.selectedUser || !this.selectedUser.uid) {
      console.error('No selected user or uid available.');
      return;
    }

    try {
      const db = getFirestore();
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
        name: this.selectedUser.name,
        profileUrl: this.selectedUser.profileUrl,
        read:false
      };

      const docRef = await addDoc(messagesRef, newMessage);
      localStorage.setItem('messid',docRef.id)
      console.log('Message added successfully with ID:', docRef.id);

      // No need to push to this.messages here; handled by onSnapshot

      this.messageInput = '';
        this.updateMessageReadStatus();
    } catch (error) {
      console.error('Error adding message:', error);
    }
  }

   updateMessageReadStatus() {
    // Calculate unread message count
    const unreadCount = this.messages.filter(msg => msg.receiverId === this.userid && !msg.read).length;

    // Update local storage with unread message count
    localStorage.setItem('unreadCount', unreadCount.toString());
  }
  private db: Firestore = getFirestore();
  markMessageAsRead(messageId: string) {
    // Find the message in messages array and mark it as read
    const messageToUpdate = this.messages.find(msg => msg.id === messageId);
    if (messageToUpdate) {
      messageToUpdate.read = true;
      // Update Firestore document with read status
      this.updateMessageFirestore(messageToUpdate);
      // Update local storage for message read status
      this.updateMessageReadStatus();
    }
  }
  async updateMessageFirestore(notificationId: string) {
    try {
      const notificationRef = doc(this.db, 'Messages', notificationId);
      await updateDoc(notificationRef, { read: true });
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }



  private isValidMessage(message: any): boolean {
    return message && message.text && message.senderId && message.receiverId && message.createdAt;
  }
}

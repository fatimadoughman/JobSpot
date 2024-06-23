import { AsyncPipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { getFirestore, getDocs, collection, where, query, orderBy, onSnapshot, updateDoc, } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import { MenuModule } from 'primeng/menu';
import { Observable } from 'rxjs';

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  createdAt: string;
  name: string;
  profileUrl: string;
  messageCount: number;
}


@Component({
  selector: 'app-messagebox',
  templateUrl: './messagebox.component.html',
  styleUrls: ['./messagebox.component.css'],
  standalone:true,
  imports:[MenuModule,MatMenuModule,FormsModule, AsyncPipe, MatProgressSpinnerModule],
})

export class MessageboxComponent implements OnInit {
  @Output() contactSelected = new EventEmitter<any>();
  @Output() empty = new EventEmitter<any>();
  users: any[] = [];
  messages: any[] = [];
  filteredUsers: any[] = [];
  filteredMessages: any[] = [];
  activeTab: string = 'all';
  activeIndex: number | null = null;
  userSearchTerm: string = '';
  messageSearchTerm: string = '';
  userid = localStorage.getItem('userId');
  username=localStorage.getItem('Username')
  isSpinning$: Observable<boolean>;
  constructor(private spinnerService: SpinnerService,) {}

  ngOnInit() {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.getAllUsersWithprofileUrls();
    this.fetchMessagesToCurrentUser();
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }

  async getAllUsersWithprofileUrls() {
    try {
      const db = getFirestore();
      const storage = getStorage();
      const currentUserId = localStorage.getItem('userId');
      const querySnapshot = await getDocs(query(collection(db, 'Users'), where('uid', '!=', currentUserId)));
      this.users = await Promise.all(querySnapshot.docs.map(async doc => {
        const userData = doc.data();
        const profileUrl = userData?.profileUrl ;
        try {
          const logoRef = ref(storage, profileUrl);
          userData.profileUrl = await getDownloadURL(logoRef);
        } catch (error) {
          console.error('Error fetching logo:', error);
          userData.profileUrl = 'assets/images/profile-avatar.jpeg';
        }
        return userData;
      }));
      this.filteredUsers = this.users;
    } catch (error) {
      console.error('Error retrieving users data:', error);
      this.users = [];
      this.filteredUsers = [];
    }
  }
  async markMessagesAsRead() {
    try {
      const db = getFirestore();
      const currentUserId = localStorage.getItem('userId');

      if (!currentUserId) {
        console.error('No current user ID found in localStorage');
        return;
      }

      const messagesQuery = query(
        collection(db, 'Messages'),
        // where('senderId', '==', receiverId),
        where('receiverId', '==', currentUserId),
        where('read', '==', false)
      );

      const querySnapshot = await getDocs(messagesQuery);



      const updatePromises = querySnapshot.docs.map(doc => {
        const messageRef = doc.ref;
        return updateDoc(messageRef, { read: true });
      });

      await Promise.all(updatePromises);

    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  }



  private unsubscribe: () => void;

  async fetchMessagesToCurrentUser() {
    try {
      const db = getFirestore();
      const currentUserId = localStorage.getItem('userId');

      if (!currentUserId) {
        console.error('No current user ID found in localStorage');
        return;
      }

      const messagesQuery = query(
        collection(db, 'Messages'),
        orderBy('createdAt', 'desc')
      );

      this.unsubscribe = onSnapshot(messagesQuery, (querySnapshot) => {
        const latestMessagesMap = new Map<string, Message>();

        querySnapshot.forEach((doc) => {
          const messageData = doc.data() as Message;
          const otherUserId = messageData.senderId === currentUserId ? messageData.receiverId : messageData.senderId;
          if (messageData.senderId === currentUserId || messageData.receiverId === currentUserId) {
            if (!latestMessagesMap.has(otherUserId) || messageData.createdAt > latestMessagesMap.get(otherUserId)!.createdAt) {
              latestMessagesMap.set(otherUserId, { id: doc.id, ...messageData });
            }
          }
        });

        this.messages = Array.from(latestMessagesMap.values());
        this.messages.sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1));
        this.filteredMessages = this.messages;
      });
    } catch (error) {
      console.error('Error retrieving messages:', error);
      this.messages = [];
      this.filteredMessages = [];
    }
  }





  ngOnDestroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }}

  setActive(index: number) {
    this.activeIndex = index;
    this.contactSelected.emit(this.users[index]);
  }

  setActiveMessage(index: number) {
    this.activeIndex = index;
    this.contactSelected.emit(this.messages[index]);
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  filterUsers() {
    this.filteredUsers = this.users.filter(user => user.name.toLowerCase().includes(this.userSearchTerm.toLowerCase()));
  }

  filterMessages() {
    this.filteredMessages = this.messages.filter(message => message.sendername.toLowerCase().includes(this.messageSearchTerm.toLowerCase()) || message.text.toLowerCase().includes(this.messageSearchTerm.toLowerCase())
    // message.receivername.toLowerCase().includes(this.messageSearchTerm.toLowerCase())
  );
  }
  gotochat(){
this.empty
  }



}


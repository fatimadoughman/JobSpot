import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';
import { getFirestore, getDocs, collection, where, query, orderBy, onSnapshot, } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import { MenuModule } from 'primeng/menu';

  interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    text: string;
    createdAt: string;
    name: string;
    profileUrl: string;
  }

@Component({
  selector: 'app-messagebox',
  templateUrl: './messagebox.component.html',
  styleUrls: ['./messagebox.component.css'],
  standalone:true,
  imports:[MenuModule,MatMenuModule,FormsModule],
})

export class MessageboxComponent implements OnInit {
  @Output() contactSelected = new EventEmitter<any>();
  users: any[] = [];
  messages: any[] = [];
  filteredUsers: any[] = [];
  filteredMessages: any[] = [];
  activeTab: string = 'all';
  activeIndex: number | null = null;
  userSearchTerm: string = '';
  messageSearchTerm: string = '';

  constructor() {}

  ngOnInit() {
    this.getAllUsersWithprofileUrls();
    this.fetchMessagesToCurrentUser();
  }

  async getAllUsersWithprofileUrls() {
    try {
      const db = getFirestore();
      const storage = getStorage();
      const currentUserId = localStorage.getItem('userId');
      const querySnapshot = await getDocs(query(collection(db, 'Users'), where('uid', '!=', currentUserId)));
      this.users = await Promise.all(querySnapshot.docs.map(async doc => {
        const userData = doc.data();
        const profileUrl = userData?.question?.profileUrl ;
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


  private unsubscribe: () => void;

  fetchMessagesToCurrentUser() {
    try {
      const db = getFirestore();
      const currentUserId = localStorage.getItem('userId');

      if (!currentUserId) {
        console.error('No current user ID found in localStorage');
        return;
      }

      const messagesQuery = query(
        collection(db, 'Messages'),
        where('senderId', '==', currentUserId)
         ||where('receiverId', '==', currentUserId),
        orderBy('createdAt', 'desc')
      );

      this.unsubscribe = onSnapshot(messagesQuery, (querySnapshot) => {
        const allMessages: Message[] = [];
        querySnapshot.forEach((doc) => {
          allMessages.push({ id: doc.id, ...doc.data() } as Message);
        });

        // Create a map to store the latest message for each user
        const latestMessagesMap = new Map<string, Message>();

        allMessages.forEach((message) => {
          const otherUserId = message.senderId === currentUserId ? message.receiverId : message.senderId;

          if (!latestMessagesMap.has(otherUserId)) {
            latestMessagesMap.set(otherUserId, message);
          }
        });

        this.messages = Array.from(latestMessagesMap.values());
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
    this.filteredMessages = this.messages.filter(message => message.name.toLowerCase().includes(this.messageSearchTerm.toLowerCase()) || message.text.toLowerCase().includes(this.messageSearchTerm.toLowerCase()));
  }
}


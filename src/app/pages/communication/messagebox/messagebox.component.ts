import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { getFirestore, getDocs, collection, addDoc, where, query } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';

@Component({
  selector: 'app-messagebox',
  templateUrl: './messagebox.component.html',
  styleUrls: ['./messagebox.component.css'],
  standalone:true
})
export class MessageboxComponent implements OnInit {
@Output() contactSelected = new EventEmitter<any>();
    users: any[] = [];

    constructor() {}

    ngOnInit() {

      this.getAllUsersWithLogoUrls().then(users => {
        this.users = users;
      });
    }
    activeTab: string = 'all';

    setActiveTab(tab: string) {
      this.activeTab = tab;
    }

    async getAllUsersWithLogoUrls(): Promise<any[]> {
      try {
        const db = getFirestore();
        const storage = getStorage();
        const currentUserId = localStorage.getItem('userId');

        const querySnapshot = await getDocs(query(collection(db, 'Users'), where('uid', '!=', currentUserId)));

        const users: any[] = [];

        for (const doc of querySnapshot.docs) {
          const userData = doc.data();

          const user = {
            name: userData.name,
            logoUrl: '',
            uid: userData.uid
          };

          try {
            const logoRef = ref(storage, userData.question?.logoUrl);
            user.logoUrl = await getDownloadURL(logoRef);
          } catch (error) {
            user.logoUrl = 'assets/images/profile-avatar.jpeg';
          }

          users.push(user);
        }

        return users;
      } catch (error) {
        console.error('Error retrieving users data from Firestore:', error);
        return [];
      }
    }

    activeIndex: number | null = null;

    async setActive(index: number) {
      this.activeIndex = index;
      const receiverId = this.users[index].uid;

      try {
        const db = getFirestore();
        await addDoc(collection(db, 'Messages'), {
          senderId: localStorage.getItem('userId'),
          receiverId: receiverId,
          createdAt: new Date().toLocaleString('en-US', {
            // year: 'numeric',
            // month: '2-digit',
            // day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }),
        });

        console.log('Message document created successfully');
      } catch (error) {
        console.error('Error creating message document:', error);
      }
      this.contactSelected.emit(this.users[index]);
    }

  }




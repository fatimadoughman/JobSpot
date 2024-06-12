import { Injectable } from '@angular/core';
import { getFirestore, collection, query, where, onSnapshot, doc, updateDoc, getDocs} from 'firebase/firestore';

import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private db = getFirestore();

  private notificationsSubject = new BehaviorSubject<any[]>([]);
  notifications$ = this.notificationsSubject.asObservable();
  private unreadCountSubject = new BehaviorSubject<number>(0);
  unreadCount$ = this.unreadCountSubject.asObservable();

  constructor() {
    const storedCount = Number(localStorage.getItem('unreadCount'));
  this.unreadCountSubject.next(storedCount || 0);
    this.fetchNotifications();
  }

  private fetchNotifications() {
    const notificationsRef = collection(this.db, 'Notifications');
    const q = query(notificationsRef, where('read', '==', false));
    onSnapshot(q, (querySnapshot) => {
      const notifications = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      this.notificationsSubject.next(notifications);
      this.unreadCountSubject.next(notifications.length);
    });
  }

  async resetUnreadCount() {
    const querySnapshot = await getDocs(query(collection(this.db, 'Notifications'), where('message', '!=',null)))
    querySnapshot.forEach(doc => {
      this.markAsRead(doc.id);
    });

    this.unreadCountSubject.next(0);
    localStorage.setItem('unreadCount', '0');
  }

  markAsRead(notificationId: string) {

    const notificationRef = doc(this.db, 'Notifications', notificationId);
    updateDoc(notificationRef, { read: true }).then(() => {
      console.log(`Notification ${notificationId} marked as read`);
    }).catch(error => {
      console.error('Error updating document: ', error);
    });
  }


  async getAllPostedusers(collectionName: string): Promise<any[]> {
    try {
      const db = getFirestore();
      const querySnapshot = await getDocs(query(collection(db, collectionName), where('message', '!=', null)));

      const usersData: any[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        data.id = doc.id;
        usersData.push(data);
      });

      return usersData;
    } catch (error) {
      console.error('Error retrieving posted users data from Firestore:', error);
      return [];
    }
  }



}

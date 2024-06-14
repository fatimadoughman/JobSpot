import { Injectable } from '@angular/core';
import { getFirestore, collection, query, where, doc, updateDoc, getDocs, Firestore, onSnapshot } from 'firebase/firestore';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationCompService {

  private db: Firestore = getFirestore();

  private notificationsSubject = new BehaviorSubject<any[]>([]);
  notifications$ = this.notificationsSubject.asObservable();
  private unreadCountSubject = new BehaviorSubject<number>(0);
  unreadCount$ = this.unreadCountSubject.asObservable();

  constructor() {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.setupNotificationListener(userId);
    }
  }

  private setupNotificationListener(userId: string) {
    const notificationsRef = collection(this.db, 'NotificationsComp');
    const notificationsQuery = query(notificationsRef, where('uid', '==', userId), where('jobtitle', '!=', null));
    onSnapshot(notificationsQuery, (snapshot) => {
      const notifications: any[] = [];
      snapshot.forEach(doc => {
        notifications.push({ id: doc.id, ...doc.data() });
      });
      this.notificationsSubject.next(notifications);
      const unreadCount = notifications.filter(notification => !notification.read).length;
      this.unreadCountSubject.next(unreadCount);
      localStorage.setItem('unreadCount', unreadCount.toString());
    });
  }

  async resetUnreadCount() {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) return;
      const notificationsRef = collection(this.db, 'NotificationsComp');
      const unreadNotificationsQuery = query(notificationsRef, where('uid', '==', userId), where('read', '==', false));
      const unreadNotificationsSnapshot = await getDocs(unreadNotificationsQuery);
      unreadNotificationsSnapshot.forEach(async (doc) => {
        await updateDoc(doc.ref, { read: true });
      });
    } catch (error) {
      console.error('Error resetting unread count:', error);
    }
  }

  async markAsRead(notificationId: string) {
    try {
      const notificationRef = doc(this.db, 'NotificationsComp', notificationId);
      await updateDoc(notificationRef, { read: true });
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  async getAllPostedusers(collectionName: string): Promise<any[]> {
    try {
      const querySnapshot = await getDocs(query(collection(this.db, collectionName), where('uid', '==', localStorage.getItem('userId')), where('jobtitle', '!=', null)));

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

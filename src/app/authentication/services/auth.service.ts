import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { BehaviorSubject } from 'rxjs';
import { UserRoleService } from './user-role.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private authStatusSubject = new BehaviorSubject<boolean>(false);
  authStatusChanged$ = this.authStatusSubject.asObservable();
  private initialized = false;
  private userRoleSubject = new BehaviorSubject<string | null>(null);
  userRole$ = this.userRoleSubject.asObservable();
  userId: string;
  docId: string;
  public auth = getAuth();
  private isauthenticated: boolean = false;

constructor(private userRoleService: UserRoleService,private router:Router) {}

  getAuthStatus(): boolean {
    return this.authStatusSubject.value;
  }

  setUserId(userId: string) {
    this.userId = userId;
  }

  getUserId(): string {
    return this.userId;
  }

  setDocId(docId: string) {
    this.docId = docId;
    localStorage.setItem('docId', docId);
  }

  getDocId(): string | null {
    return this.docId;
  }
  setDocIdposting(docId: string) {
    this.docId = docId;
    localStorage.setItem('docId', docId);
  }

  getDocIdposting(): string | null {
    return this.docId;
  }


  checkAuthOnInit() {
    const token = localStorage.getItem('authToken');
    const userId = localStorage.getItem('userId');
    const docId = localStorage.getItem('docId');
    if (token && docId) {
      this.setAuthStatus(true);
      this.setUserId(userId);
      this.setDocId(docId);
    } else {
      this.setAuthStatus(false);
      this.userRoleService.clearUserRole();
      this.router.navigate([`${ApplicationRoutes.Login}`]);
    }

    async signIn(token: string, userId: string) {
      localStorage.setItem('authToken', token);
      localStorage.setItem('userId', userId);
      const userData = await this.getUserDataFromFirestore(userId);
      if (userData) {
        const role = userData.type;
        this.userRoleService.setUserRole(role);
        this.setAuthStatus(true);
      }
    }

     async getUserDataFromFirestore(userId: string): Promise<any | null> {
      try {
        const db = getFirestore();
        const docRef = doc(db, "Users", userId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data();
        } else {
          return null;
        }
      } catch (error) {
        console.error("Error getting user data:", error);
        return null;
      }
    }
    async checkAuthOnInit() {
      if (this.initialized) return;
      this.initialized = true;

      const token = localStorage.getItem('authToken');
      if (token) {
        const userId = localStorage.getItem('userId');
        if (userId) {
          const userData = await this.getUserDataFromFirestore(userId);
          if (userData) {
            const role = userData.type;
            this.userRoleService.setUserRole(role);
            this.setAuthStatus(true);
            return;
          }
        }
      }
      this.setAuthStatus(false);
    }
    isAuthenticated(): boolean {
      return this.authStatusSubject.value;
    }
  }

  signOut() {
    this.auth.signOut().then(() => {
      this.setAuthStatus(false);
      localStorage.clear();
      this.router.navigate([`${ApplicationRoutes.Login}`]);
    }).catch(error => {
      console.error('Error signing out:', error);
    });
  }


  login() {
    this.isauthenticated = true;
  }

  logout() {
    this.isauthenticated = false;
  }

  isLoggedIn(): boolean {
    return this.isauthenticated;
  }
}

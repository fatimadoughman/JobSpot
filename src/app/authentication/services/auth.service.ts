import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { getAuth } from 'firebase/auth';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  public isAuthenticated = new BehaviorSubject<boolean>(false);
  authStatusChanged$ = this.isAuthenticated.asObservable();
  userId: string;
  docId: string;
  public auth = getAuth();
  private isauthenticated: boolean = false;

  constructor(private router: Router) {
    this.checkAuthOnInit();
  }

  setAuthStatus(status: boolean) {
    this.isAuthenticated.next(status);
  }

  getAuthStatus(): boolean {
    return this.isAuthenticated.value;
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

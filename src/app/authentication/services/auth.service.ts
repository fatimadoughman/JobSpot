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
  docidposting:string;
  public auth = getAuth();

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
    localStorage.setItem('docid', docId);
  }
  getDocId(): string | null {
    return this.docId;
  }

  private docIdposting: string | null = null;
    setDocIdposting(postingId: string): void {
    this.docIdposting = postingId;
  }

  // Function to get the posting ID
  getDocIdposting(): string | null {
    return this.docIdposting;
  }

  checkAuthOnInit() {
    const token = localStorage.getItem('authToken');
    const userId = localStorage.getItem('userId');
    const docId = localStorage.getItem('docid');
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



}

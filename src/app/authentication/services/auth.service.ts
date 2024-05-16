// auth.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = new BehaviorSubject<boolean>(false);
  authStatusChanged$ = this.isAuthenticated.asObservable();
  userId: string;
  docId:string;
  constructor() { }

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


  setDocId(id: string) {
    this.docId = id;
  }

  getDocId(): string {
    return this.docId;
  }
}

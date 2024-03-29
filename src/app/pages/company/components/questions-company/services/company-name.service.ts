import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompanyNameService {

  private companyNameSubject = new BehaviorSubject<string>('');

  setCompanyName(name: string): void {
    this.companyNameSubject.next(name);
  }

  getCompanyNameObservable(): Observable<string> {
    return this.companyNameSubject.asObservable();
  }

}

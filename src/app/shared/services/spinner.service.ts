import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {
  private isSpinning = new BehaviorSubject<boolean>(false);
  private isMediaSpinning = new BehaviorSubject<boolean>(false);

  startSpinner(): void {
    this.isSpinning.next(true);
  }

  stopSpinner(): void {
    this.isSpinning.next(false);
  }

  getSpinner(): Observable<boolean> {
    return this.isSpinning.asObservable();
  }

  startMediaSpinner(): void {
    this.isMediaSpinning.next(true);
  }

  stopMediaSpinner(): void {
    this.isMediaSpinning.next(false);
  }

  getMediaSpinner(): Observable<boolean> {
    return this.isMediaSpinning.asObservable();
  }

}

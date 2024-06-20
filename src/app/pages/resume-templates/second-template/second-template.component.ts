import { Component, OnInit } from '@angular/core';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-second-template',
  templateUrl: './second-template.component.html',
  styleUrls: ['./second-template.component.scss'],
  standalone: true,
  imports:[AsyncPipe, MatProgressSpinnerModule]
})
export class SecondTemplateComponent implements OnInit {

  isEditMode: boolean = false
  info: any;
  isSpinning$: Observable<boolean>;
  
  constructor(private router:Router, private spinnerService: SpinnerService,) { }

  async ngOnInit() {
    this.spinnerService.startSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
    const docid=localStorage.getItem('docid')
    this.info = await this.getUserDataFromFirestore('Users',docid);
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }

  onClickEdit() {
    this.isEditMode = true;
  }

  onClickCancel() {
    this.isEditMode = false;
  }

  OnClickExport() {
    this.spinnerService.startSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
    const elementToPrint = document.getElementById('secondTemplate');
    html2canvas(elementToPrint, {scale:2}).then((canvas) => {
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 211, 298);
      pdf.save('myResume.pdf');
    })
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }

  backToChooseTemplate() {
    this.router.navigate([`${ApplicationRoutes.ChooseTemplate}`]);
  }

  async getUserDataFromFirestore(collection: string, docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, collection, docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.error(`No document found with ID: ${docId}`);
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data from Firestore:', error);
      return null;
    }
  }

}

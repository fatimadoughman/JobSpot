import { Component, OnInit } from '@angular/core';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

@Component({
  selector: 'app-first-template',
  templateUrl: './first-template.component.html',
  styleUrls: ['./first-template.component.scss'],
  standalone: true,
  imports: []
})
export class FirstTemplateComponent implements OnInit {

  isEditMode: boolean = false
  info: any;

  constructor(private router:Router,) { }

  async ngOnInit() {
    const docid=localStorage.getItem('docid')
    this.info = await this.getUserDataFromFirestore('Users',docid);
    console.log(this.info)
  }

  onClickEdit() {
    this.isEditMode = true;
  }

  onClickCancel() {
    this.isEditMode = false;
  }

  OnClickExport() {
    const elementToPrint = document.getElementById('firstTemplate');
    html2canvas(elementToPrint, {scale:2}).then((canvas) => {
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 211, 298);
      pdf.save('myResume.pdf');
    })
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

import { Component, OnInit } from '@angular/core';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';

@Component({
  selector: 'app-first-template',
  templateUrl: './first-template.component.html',
  styleUrls: ['./first-template.component.scss'],
  standalone: true,
  imports: []
})
export class FirstTemplateComponent implements OnInit {

  isEditMode: boolean = false
  
  constructor(private router:Router,) { }

  ngOnInit() {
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

}

import { Component, OnInit } from '@angular/core';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-third-template',
  templateUrl: './third-template.component.html',
  styleUrls: ['./third-template.component.scss'],
  standalone: true,
  imports: [MatDividerModule]
})
export class ThirdTemplateComponent implements OnInit {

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
    const elementToPrint = document.getElementById('thirdTemplate');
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

import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss']
})
export class ResumeComponent implements OnInit {
  visible: boolean = false;

  constructor(private dialogRef: MatDialogRef<ResumeComponent>) { }

  ngOnInit() {
  }

  close() {
    this.dialogRef.close();
  }
}

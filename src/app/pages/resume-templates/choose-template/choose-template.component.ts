import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-choose-template',
  templateUrl: './choose-template.component.html',
  styleUrls: ['./choose-template.component.scss'],
  standalone: true,
  imports: []
})
export class ChooseTemplateComponent implements OnInit {

  constructor(private router:Router,) { }

  ngOnInit() {
  }

  openFirstTemplate() {
    this.router.navigate([`${ApplicationRoutes.FirstTemplate}`]);
  }

  openSecondTemplate() {
    this.router.navigate([`${ApplicationRoutes.SecondTemplate}`]);
  }

  openThirdTemplate() {
    this.router.navigate([`${ApplicationRoutes.ThirdTemplate}`]);
  }

}

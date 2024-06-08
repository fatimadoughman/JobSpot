import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-cardfeature',
  standalone: true,
  imports:[NgClass],
  templateUrl: './cardfeature.component.html',
  styleUrl: './cardfeature.component.scss'
})
export class CardfeatureComponent {
  @Input() icon: string;
  @Input() title: string;
  @Input() location: string;
  @Input() description:string;
  @Input() buttons:{text:string,bgcolor:string,color:string}[];
  @Input() jobsnum:string;
  @Input() recommended:boolean = false;

  constructor(private router: Router) { }

  navigateToSignUp(){
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }
  jobsCountMap: Map<string, number> = new Map();



  ngOnInit(): void {

  }


}

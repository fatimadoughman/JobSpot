import { Component, Input, } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-cardfeature',
  standalone: true,
  imports:[],
  templateUrl: './cardfeature.component.html',
  styleUrl: './cardfeature.component.scss'
})
export class CardfeatureComponent {
  @Input() icon: string;
  @Input() title: string;
  @Input() location: string;
  @Input() description:string;
  @Input() buttons:{text:string,bgcolor:string,color:string}[];
  recommended:boolean=false
  @Input() jobsnum:string;
  constructor(private router: Router) { }

  navigateToSignUp(){
    this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.SignUp}`]);
  }

}

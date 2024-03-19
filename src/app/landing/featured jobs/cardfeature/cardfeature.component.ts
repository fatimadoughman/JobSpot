import { Component, Input, } from '@angular/core';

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

}

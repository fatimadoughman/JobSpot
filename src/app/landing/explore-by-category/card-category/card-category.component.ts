import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-category',
  standalone: true,
  imports: [],
  templateUrl: './card-category.component.html',
  styleUrl: './card-category.component.scss'
})
export class CardCategoryComponent {
  @Input() icon: string;
  @Input() title: string;
  @Input() jobsAvailable: number;

}

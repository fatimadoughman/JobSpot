import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { MessageService } from 'primeng/api';
import { MessagesModule } from 'primeng/messages';

@Component({
  selector: 'app-choose-template',
  templateUrl: './choose-template.component.html',
  styleUrls: ['./choose-template.component.scss'],
  standalone: true,
  providers: [MessageService],
  imports: [MessagesModule]
})
export class ChooseTemplateComponent implements OnInit {

  constructor(private router:Router,
    private messageService: MessageService,
  ) { }

  ngOnInit() {
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.messageService.add({severity:'info', summary:'', life: 3000, 
         detail:'Fill in your profile details before building your resume.'});
    }, 1500);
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

import { Component, OnInit } from '@angular/core';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-private-settings',
  templateUrl: './private-settings.component.html',
  styleUrls: ['./private-settings.component.scss'],
  standalone:true,
  imports:[MatDivider]
})
export class PrivateSettingsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    const targetElement = document.getElementById('private-settings')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }

}

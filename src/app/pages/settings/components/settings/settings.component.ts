import { NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AccountSettingsComponent } from '../account-settings/account-settings.component';
import { PrivateSettingsComponent } from '../private-settings/private-settings.component';
import { Router, RouterOutlet } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
  standalone:true,
  imports:[AccountSettingsComponent,PrivateSettingsComponent,RouterOutlet, NgClass]
})
export class SettingsComponent implements OnInit {
  activeSection: string;
  constructor(private router :Router) { }

  ngOnInit() {
    this.router.navigate([`${ApplicationRoutes.Settings}/${ApplicationRoutes.AccountSettings}`]);
    this.activeSection = 'account';
  }

  setActiveSection(section: string) {
    this.activeSection = section;
    if (section === 'account') {
      this.router.navigate([`${ApplicationRoutes.Settings}/${ApplicationRoutes.AccountSettings}`]);
    } else if (section === 'privacy') {
      this.router.navigate([`${ApplicationRoutes.Settings}/${ApplicationRoutes.PrivacySettings}`]);
    }

  }

}

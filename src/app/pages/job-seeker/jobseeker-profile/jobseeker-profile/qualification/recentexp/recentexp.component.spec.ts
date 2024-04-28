/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { RecentexpComponent } from './recentexp.component';

describe('RecentexpComponent', () => {
  let component: RecentexpComponent;
  let fixture: ComponentFixture<RecentexpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecentexpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecentexpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { HideJobComponent } from './hide-job.component';

describe('HideJobComponent', () => {
  let component: HideJobComponent;
  let fixture: ComponentFixture<HideJobComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HideJobComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HideJobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

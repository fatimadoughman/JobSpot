/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { MinpayComponent } from './minpay.component';

describe('MinpayComponent', () => {
  let component: MinpayComponent;
  let fixture: ComponentFixture<MinpayComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MinpayComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MinpayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

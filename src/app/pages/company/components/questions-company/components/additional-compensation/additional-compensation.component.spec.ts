import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionalCompensationComponent } from './additional-compensation.component';

describe('AdditionalCompensationComponent', () => {
  let component: AdditionalCompensationComponent;
  let fixture: ComponentFixture<AdditionalCompensationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdditionalCompensationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdditionalCompensationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

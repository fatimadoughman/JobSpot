import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayAndBenefitsComponent } from './pay-and-benefits.component';

describe('PayAndBenefitsComponent', () => {
  let component: PayAndBenefitsComponent;
  let fixture: ComponentFixture<PayAndBenefitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayAndBenefitsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PayAndBenefitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

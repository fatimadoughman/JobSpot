import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardfeatureComponent } from './cardfeature.component';

describe('CardfeatureComponent', () => {
  let component: CardfeatureComponent;
  let fixture: ComponentFixture<CardfeatureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardfeatureComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CardfeatureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

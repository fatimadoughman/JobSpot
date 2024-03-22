import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinimumPayComponent } from './minimum-pay.component';

describe('MinimumPayComponent', () => {
  let component: MinimumPayComponent;
  let fixture: ComponentFixture<MinimumPayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinimumPayComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MinimumPayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

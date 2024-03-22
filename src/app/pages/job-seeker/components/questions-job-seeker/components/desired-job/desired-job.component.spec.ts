import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesiredJobComponent } from './desired-job.component';

describe('DesiredJobComponent', () => {
  let component: DesiredJobComponent;
  let fixture: ComponentFixture<DesiredJobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesiredJobComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DesiredJobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

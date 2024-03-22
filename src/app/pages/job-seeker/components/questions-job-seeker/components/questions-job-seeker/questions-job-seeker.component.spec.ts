import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionsJobSeekerComponent } from './questions-job-seeker.component';

describe('QuestionsJobSeekerComponent', () => {
  let component: QuestionsJobSeekerComponent;
  let fixture: ComponentFixture<QuestionsJobSeekerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionsJobSeekerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(QuestionsJobSeekerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

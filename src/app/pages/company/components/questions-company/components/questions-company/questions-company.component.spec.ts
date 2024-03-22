import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionsCompanyComponent } from './questions-company.component';

describe('QuestionsCompanyComponent', () => {
  let component: QuestionsCompanyComponent;
  let fixture: ComponentFixture<QuestionsCompanyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionsCompanyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(QuestionsCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

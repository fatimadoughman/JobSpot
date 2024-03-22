import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationJobSeekerComponent } from './location-job-seeker.component';

describe('LocationJobSeekerComponent', () => {
  let component: LocationJobSeekerComponent;
  let fixture: ComponentFixture<LocationJobSeekerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationJobSeekerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LocationJobSeekerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

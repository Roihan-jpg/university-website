import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCareerProspectsComponent } from './admin-career-prospects.component';

describe('AdminCareerProspectsComponent', () => {
  let component: AdminCareerProspectsComponent;
  let fixture: ComponentFixture<AdminCareerProspectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCareerProspectsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminCareerProspectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

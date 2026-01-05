import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramDetail1Component } from './program-detail-1.component';

describe('ProgramDetail1Component', () => {
  let component: ProgramDetail1Component;
  let fixture: ComponentFixture<ProgramDetail1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramDetail1Component],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramDetail1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

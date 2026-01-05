import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramDetail3Component } from './program-detail-3.component';

describe('ProgramDetail3Component', () => {
  let component: ProgramDetail3Component;
  let fixture: ComponentFixture<ProgramDetail3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramDetail3Component],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramDetail3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

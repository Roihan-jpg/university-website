import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramDetail2Component } from './program-detail-2.component';

describe('ProgramDetail2Component', () => {
  let component: ProgramDetail2Component;
  let fixture: ComponentFixture<ProgramDetail2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramDetail2Component],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramDetail2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

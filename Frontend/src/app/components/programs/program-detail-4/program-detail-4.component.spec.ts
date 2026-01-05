import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramDetail4Component } from './program-detail-4.component';

describe('ProgramDetail4Component', () => {
  let component: ProgramDetail4Component;
  let fixture: ComponentFixture<ProgramDetail4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramDetail4Component],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgramDetail4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

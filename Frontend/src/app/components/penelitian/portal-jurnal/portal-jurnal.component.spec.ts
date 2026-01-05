import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PortalJurnalComponent } from './portal-jurnal.component';

describe('PortalJurnalComponent', () => {
  let component: PortalJurnalComponent;
  let fixture: ComponentFixture<PortalJurnalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortalJurnalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PortalJurnalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have jurnal list data', () => {
    expect(component.jurnalList.length).toBe(3);
  });

  it('should have correct jurnal names', () => {
    const jurnalNames = component.jurnalList.map(j => j.singkatan);
    expect(jurnalNames).toContain('JITIKA');
    expect(jurnalNames).toContain('JAKBI');
    expect(jurnalNames).toContain('JIMB');
  });

  it('should have stats data', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have panduan steps', () => {
    expect(component.panduanSteps.length).toBe(6);
  });

  it('should have correct ISSN format', () => {
    component.jurnalList.forEach(jurnal => {
      expect(jurnal.issn).toMatch(/^\d{4}-\d{4}$/);
    });
  });

  it('should have SINTA accreditation', () => {
    component.jurnalList.forEach(jurnal => {
      expect(jurnal.sinta).toContain('SINTA');
    });
  });

  it('should have publication frequency', () => {
    component.jurnalList.forEach(jurnal => {
      expect(jurnal.terbit).toContain('2x/tahun');
    });
  });
});

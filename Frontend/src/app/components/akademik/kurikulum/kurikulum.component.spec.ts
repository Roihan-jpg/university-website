import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KurikulumComponent } from './kurikulum.component';

describe('KurikulumComponent', () => {
  let component: KurikulumComponent;
  let fixture: ComponentFixture<KurikulumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KurikulumComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(KurikulumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have semester data', () => {
    expect(component.semester1.length).toBeGreaterThan(0);
    expect(component.semester2.length).toBeGreaterThan(0);
    expect(component.semester3.length).toBeGreaterThan(0);
    expect(component.semester4.length).toBeGreaterThan(0);
  });

  it('should calculate total SKS correctly', () => {
    const total = component.getTotalSKS(component.semester1);
    expect(total).toBeGreaterThan(0);
  });

  it('should have CPL data', () => {
    expect(component.cplList.length).toBe(4);
  });

  it('should have MBKM programs', () => {
    expect(component.mbkmPrograms.length).toBeGreaterThan(0);
  });
});

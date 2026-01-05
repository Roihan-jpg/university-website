import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StrukturComponent } from './struktur.component';

describe('StrukturComponent', () => {
  let component: StrukturComponent;
  let fixture: ComponentFixture<StrukturComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrukturComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StrukturComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have organizational chart', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.org-chart')).toBeTruthy();
  });

  it('should have prodi leadership section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.prodi-leadership-section')).toBeTruthy();
  });

  it('should have unit cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const unitCards = compiled.querySelectorAll('.unit-card');
    expect(unitCards.length).toBeGreaterThan(0);
  });

  it('should have contact information', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.contact-info-section')).toBeTruthy();
  });
});

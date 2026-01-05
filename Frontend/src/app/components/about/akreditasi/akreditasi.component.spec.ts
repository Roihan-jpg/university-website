import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AkreditasiComponent } from './akreditasi.component';

describe('AkreditasiComponent', () => {
  let component: AkreditasiComponent;
  let fixture: ComponentFixture<AkreditasiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AkreditasiComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AkreditasiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have institusi section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.institusi-section')).toBeTruthy();
  });

  it('should have prodi akreditasi cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const prodiCards = compiled.querySelectorAll('.prodi-akreditasi-card');
    expect(prodiCards.length).toBe(4);
  });

  it('should have importance section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.importance-section')).toBeTruthy();
  });

  it('should have target timeline', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.target-timeline')).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VisiMisiComponent } from './visi-misi.component';

describe('VisiMisiComponent', () => {
  let component: VisiMisiComponent;
  let fixture: ComponentFixture<VisiMisiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisiMisiComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VisiMisiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have vision section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.vision-section')).toBeTruthy();
  });

  it('should have mission cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const missionCards = compiled.querySelectorAll('.mission-card');
    expect(missionCards.length).toBe(6);
  });

  it('should have values section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.values-section')).toBeTruthy();
  });

  it('should have goals list', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const goalItems = compiled.querySelectorAll('.goal-item');
    expect(goalItems.length).toBeGreaterThan(0);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KalenderAkademikComponent } from './kalender-akademik.component';

describe('KalenderAkademikComponent', () => {
  let component: KalenderAkademikComponent;
  let fixture: ComponentFixture<KalenderAkademikComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KalenderAkademikComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(KalenderAkademikComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have kalender ganjil data', () => {
    expect(component.kalenderGanjil.length).toBeGreaterThan(0);
  });

  it('should have kalender genap data', () => {
    expect(component.kalenderGenap.length).toBeGreaterThan(0);
  });

  it('should have hari libur data', () => {
    expect(component.hariLibur.length).toBeGreaterThan(0);
  });
});

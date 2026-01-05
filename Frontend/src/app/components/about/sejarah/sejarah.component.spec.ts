import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SejarahComponent } from './sejarah.component';

describe('SejarahComponent', () => {
  let component: SejarahComponent;
  let fixture: ComponentFixture<SejarahComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SejarahComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SejarahComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have content sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = compiled.querySelectorAll('.content-section');
    expect(sections.length).toBeGreaterThan(0);
  });

  it('should have timeline section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.timeline')).toBeTruthy();
  });

  it('should have timeline items', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const timelineItems = compiled.querySelectorAll('.timeline-item');
    expect(timelineItems.length).toBeGreaterThan(0);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DosenComponent } from './dosen.component';

describe('DosenComponent', () => {
  let component: DosenComponent;
  let fixture: ComponentFixture<DosenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DosenComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DosenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have stats data', () => {
    expect(component.stats.length).toBe(4);
  });

  it('should have dosen data', () => {
    expect(component.dosenInformatika.length).toBeGreaterThan(0);
    expect(component.dosenAkuntansi.length).toBeGreaterThan(0);
    expect(component.dosenManajemen.length).toBeGreaterThan(0);
  });

  it('should filter dosen correctly', () => {
    component.setFilter('informatika');
    expect(component.filteredDosen).toEqual(component.dosenInformatika);

    component.setFilter('akuntansi');
    expect(component.filteredDosen).toEqual(component.dosenAkuntansi);

    component.setFilter('manajemen');
    expect(component.filteredDosen).toEqual(component.dosenManajemen);

    component.setFilter('all');
    expect(component.filteredDosen.length).toBe(
      component.dosenInformatika.length + 
      component.dosenAkuntansi.length + 
      component.dosenManajemen.length
    );
  });

  it('should have active filter as "all" by default', () => {
    expect(component.activeFilter).toBe('all');
  });
});

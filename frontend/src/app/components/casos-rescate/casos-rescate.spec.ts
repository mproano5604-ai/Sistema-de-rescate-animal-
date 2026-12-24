import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CasosRescate } from './casos-rescate';

describe('CasosRescate', () => {
  let component: CasosRescate;
  let fixture: ComponentFixture<CasosRescate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CasosRescate],
    }).compileComponents();

    fixture = TestBed.createComponent(CasosRescate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

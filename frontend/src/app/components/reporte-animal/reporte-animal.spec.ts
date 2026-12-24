import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReporteAnimal } from './reporte-animal';

describe('ReporteAnimal', () => {
  let component: ReporteAnimal;
  let fixture: ComponentFixture<ReporteAnimal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReporteAnimal],
    }).compileComponents();

    fixture = TestBed.createComponent(ReporteAnimal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

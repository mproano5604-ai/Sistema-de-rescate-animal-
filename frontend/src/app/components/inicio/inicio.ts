import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnimalService } from '../../services/animal';
import { Animal } from '../../models/animal';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {

  private animalService = inject(AnimalService);

  animales = signal<Animal[]>([]);
  cargando = signal(true);
  error = signal('');

  totalAnimales = computed(() =>
    this.animales().length
  );

  reportados = computed(() =>
    this.animales().filter(a => a.estado === 'Reportado').length
  );

  tratamiento = computed(() =>
    this.animales().filter(a => a.estado === 'En tratamiento').length
  );

  adopcion = computed(() =>
    this.animales().filter(a => a.estado === 'En adopción').length
  );

  recientes = computed(() =>
    this.animales().slice(0, 3)
  );

  ngOnInit(): void {
    this.cargarAnimales();
  }

  cargarAnimales(): void {
    this.cargando.set(true);
    this.error.set('');

    this.animalService.listarAnimales().subscribe({
      next: (datos) => {
        this.animales.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo obtener la información del servidor.');
        this.cargando.set(false);
      }
    });
  }

  obtenerIcono(especie: string): string {
    switch (especie) {
      case 'perro': return '🐶';
      case 'gato': return '🐱';
      case 'fauna-silvestre': return '🦜';
      default: return '🐾';
    }
  }
}
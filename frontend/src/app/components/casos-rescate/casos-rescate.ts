import {
  Component,
  OnInit,
  inject,
  signal,
  computed
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';

import { AnimalService } from '../../services/animal';
import { Animal } from '../../models/animal';

@Component({
  selector: 'app-casos-rescate',
  imports: [RouterLink, FormsModule, TitleCasePipe],
  templateUrl: './casos-rescate.html',
  styleUrl: './casos-rescate.css'
})
export class CasosRescate implements OnInit {

  private servicio = inject(AnimalService);

  animales = signal<Animal[]>([]);

  busqueda = signal('');
  especie = signal('');
  estado = signal('');

  cargando = signal(true);
  eliminando = signal(false);

  mensaje = signal('');
  error = signal('');

  seleccionado = signal<Animal | null>(null);

  // Filtrar los animales registrados
  animalesFiltrados = computed(() => {

    const texto = this.busqueda().toLowerCase().trim();

    return this.animales().filter(animal => {

      const coincideTexto =
        animal.nombre.toLowerCase().includes(texto) ||
        animal.descripcion.toLowerCase().includes(texto);

      const coincideEspecie =
        !this.especie() ||
        animal.especie === this.especie();

      const coincideEstado =
        !this.estado() ||
        animal.estado === this.estado();

      return coincideTexto &&
             coincideEspecie &&
             coincideEstado;

    });

  });

  ngOnInit(): void {
    this.cargarAnimales();
  }

  cargarAnimales(): void {

    this.cargando.set(true);
    this.error.set('');

    this.servicio.listarAnimales().subscribe({

      next: (datos) => {
        this.animales.set(datos);
        this.cargando.set(false);
      },

      error: () => {
        this.error.set('No se pudieron cargar los registros.');
        this.cargando.set(false);
      }

    });

  }

  limpiarFiltros(): void {
    this.busqueda.set('');
    this.especie.set('');
    this.estado.set('');
  }

  confirmarEliminacion(animal: Animal): void {
    this.seleccionado.set(animal);
    this.mensaje.set('');
    this.error.set('');
  }

  cancelarEliminacion(): void {
    if (!this.eliminando()) {
      this.seleccionado.set(null);
    }
  }

  eliminarAnimal(): void {

    const animal = this.seleccionado();

    if (!animal?._id || this.eliminando()) {
      return;
    }

    this.eliminando.set(true);

    this.servicio.eliminarAnimal(animal._id).subscribe({

      next: () => {

        this.animales.update(lista =>
          lista.filter(item => item._id !== animal._id)
        );

        this.mensaje.set(
          `El registro de ${animal.nombre} fue eliminado correctamente.`
        );

        this.seleccionado.set(null);
        this.eliminando.set(false);

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

      },

      error: () => {

        this.error.set('No se pudo eliminar el registro.');
        this.eliminando.set(false);
        this.seleccionado.set(null);

        window.scrollTo({ top: 0 });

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
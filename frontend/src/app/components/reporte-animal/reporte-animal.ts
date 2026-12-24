import { Component, OnInit, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, RouterLink } from '@angular/router';
import { AnimalService } from '../../services/animal';

@Component({
  selector: 'app-reporte-animal',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reporte-animal.html',
  styleUrl: './reporte-animal.css'
})
export class ReporteAnimal implements OnInit {

  private fb = inject(FormBuilder).nonNullable;
  private servicio = inject(AnimalService);
  private ruta = inject(ActivatedRoute);

  id: string | null = null;

  guardando = signal(false);
  cargando = signal(false);
  errorCarga = signal(false);
  mensaje = signal('');
  error = signal('');

  formulario = this.fb.group({

    nombre: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(80),
      Validators.pattern(/\S/)
    ]],

    edad: [0, [
      Validators.required,
      Validators.min(0)
    ]],

    especie: ['', Validators.required],

    categoria: ['', Validators.required],

    descripcion: ['', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(1000),
      Validators.pattern(/\S/)
    ]],

    salud: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(500),
      Validators.pattern(/\S/)
    ]],

    urgencia: ['', Validators.required],

    estado: ['Reportado', Validators.required]

  });

  ngOnInit(): void {

    this.id = this.ruta.snapshot.paramMap.get('id');

    if (this.id) {
      this.cargarAnimal(this.id);
    }

  }

  cargarAnimal(id: string): void {

    this.cargando.set(true);
    this.errorCarga.set(false);

    this.servicio.obtenerAnimal(id).subscribe({

      next: (animal) => {

        this.formulario.patchValue(animal);
        this.cargando.set(false);

      },

      error: () => {

        this.error.set(
          'No se pudo recuperar la información del animal.'
        );

        this.errorCarga.set(true);
        this.cargando.set(false);

      }

    });

  }

  campoInvalido(campo: string): boolean {

    const control = this.formulario.get(campo);

    return !!(control && control.invalid && control.touched);

  }

  guardar(): void {

    if (this.guardando() || this.cargando() || this.errorCarga()) {
      return;
    }

    this.mensaje.set('');
    this.error.set('');

    const valores = this.formulario.getRawValue();

    this.formulario.patchValue({
      nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim(),
      salud: valores.salud.trim()
    });

    if (this.formulario.invalid) {

      this.formulario.markAllAsTouched();

      this.error.set(
        'Revise los campos señalados antes de continuar.'
      );

      return;

    }

    this.guardando.set(true);

    const datos = this.formulario.getRawValue();

    const solicitud = this.id
      ? this.servicio.actualizarAnimal(this.id, datos)
      : this.servicio.registrarAnimal(datos);

    solicitud.subscribe({

      next: (respuesta) => {

        this.guardando.set(false);

        this.mensaje.set(respuesta.mensaje);

        if (!this.id) {
          this.formulario.reset();
        }

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

      },

      error: (err) => {

        this.guardando.set(false);

        this.error.set(
          err.error?.errores?.join(' ') ||
          err.error?.mensaje ||
          'No se pudo guardar la información.'
        );

      }

    });

  }

  limpiar(): void {

    this.mensaje.set('');
    this.error.set('');

    if (this.id) {
      this.cargarAnimal(this.id);
    } else {
      this.formulario.reset();
    }

  }
}
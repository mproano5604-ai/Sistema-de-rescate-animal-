import { Injectable, inject, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Animal } from '../models/animal';

@Injectable({
  providedIn: 'root'
})
export class AnimalService {

  private http = inject(HttpClient);

  // Dirección de la API REST
  // Dirección de la API según el entorno
private apiUrl = isDevMode()
  ? 'http://127.0.0.1:3000/api/animales'
  : 'https://sistema-de-rescate-animal-production.up.railway.app/api/animales';

  // Consultar todos los animales
  listarAnimales(): Observable<Animal[]> {
    return this.http.get<Animal[]>(this.apiUrl);
  }

  // Consultar un animal por su identificador
  obtenerAnimal(id: string): Observable<Animal> {
    return this.http.get<Animal>(
      `${this.apiUrl}/${id}`
    );
  }

  // Registrar un nuevo animal
  registrarAnimal(animal: Animal) {
    return this.http.post<{
      mensaje: string;
      animal: Animal;
    }>(this.apiUrl, animal);
  }

  // Actualizar los datos de un animal
  actualizarAnimal(id: string, animal: Partial<Animal>) {
    return this.http.put<{
      mensaje: string;
      animal: Animal;
    }>(`${this.apiUrl}/${id}`, animal);
  }

  // Eliminar un registro
  eliminarAnimal(id: string) {
    return this.http.delete<{
      mensaje: string;
      animal: Animal;
    }>(`${this.apiUrl}/${id}`);
  }
}
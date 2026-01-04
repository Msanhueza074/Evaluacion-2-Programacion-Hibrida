import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model';

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  private citas: Cita[] = [
    { frase: 'El éxito consiste en obtener lo que se desea.', autor: 'Ralph Waldo Emerson' },
    { frase: 'La felicidad depende de nosotros mismos.', autor: 'Aristóteles' },
    { frase: 'La vida es simple, pero insistimos en complicarla.', autor: 'Confucio' }
  ];

  constructor() {
    this.cargar();
  }

  /** 🔹 Cargar citas desde LocalStorage */
  private cargar(): void {
    const data = localStorage.getItem('citas');
    if (data) {
      this.citas = JSON.parse(data);
    }
  }

  /** 🔹 Guardar citas en LocalStorage */
  private guardar(): void {
    localStorage.setItem('citas', JSON.stringify(this.citas));
  }

  getCitas(): Cita[] {
    return this.citas;
  }

  getRandomCita(): Cita {
    const index = Math.floor(Math.random() * this.citas.length);
    return this.citas[index];
  }

  agregarCita(cita: Cita): void {
    this.citas.push(cita);
    this.guardar();
  }

  eliminarCita(index: number): void {
    this.citas.splice(index, 1);
    this.guardar();
  }
}

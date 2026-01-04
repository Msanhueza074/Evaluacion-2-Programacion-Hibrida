import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitasService } from '../../service/citas';
import { Cita } from '../../models/cita.model';

@Component({
  selector: 'app-gestion-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-citas.component.html',
  styleUrls: ['./gestion-citas.component.scss']
})
export class GestionCitasComponent {

  citas: Cita[];
  nuevaCita: Cita = { frase: '', autor: '' };

  constructor(private citasService: CitasService) {
    this.citas = this.citasService.getCitas();
  }

agregar() {
  if (
    this.nuevaCita.frase.length < 5 ||
    this.nuevaCita.autor.length < 2
  ) {
    return;
  }

  this.citasService.agregarCita(this.nuevaCita);
  this.nuevaCita = { frase: '', autor: '' };
}


  eliminar(index: number) {
    this.citasService.eliminarCita(index);
  }
}

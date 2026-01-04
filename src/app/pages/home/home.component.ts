import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CitasService } from '../../service/citas';
import { SettingsService } from '../../service/settings.service';
import { CitaComponent } from '../../components/cita/cita.component';
import { Cita } from '../../models/cita.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, CitaComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  cita: Cita;

  constructor(
    private citasService: CitasService,
    public settingsService: SettingsService
  ) {
    this.cita = this.citasService.getRandomCita();
  }

  eliminarCita() {
    alert('Eliminar cita desde inicio (simulado)');
  }
}

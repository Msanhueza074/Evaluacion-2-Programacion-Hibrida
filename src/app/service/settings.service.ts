import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  permitirEliminarInicio = false;

  constructor() {
    const valor = localStorage.getItem('permitirEliminarInicio');
    this.permitirEliminarInicio = valor === 'true';
  }

  guardar() {
    localStorage.setItem(
      'permitirEliminarInicio',
      String(this.permitirEliminarInicio)
    );
  }
}

import { TestBed } from '@angular/core/testing';
import { CitasService } from './citas';
import { Cita } from '../models/cita.model';

describe('CitasService', () => {
  let service: CitasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CitasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a random cita', () => {
    const cita: Cita = service.getRandomCita();
    expect(cita).toBeDefined();
    expect(cita.frase).toBeDefined();
    expect(cita.autor).toBeDefined();
  });

  it('should add a cita', () => {
    const nuevaCita: Cita = {
      frase: 'Prueba de cita',
      autor: 'Autor prueba'
    };

    service.agregarCita(nuevaCita);
    const citas = service.getCitas();

    expect(citas).toContain(nuevaCita);
  });

  it('should remove a cita', () => {
    const cantidadInicial = service.getCitas().length;
    service.eliminarCita(0);
    const cantidadFinal = service.getCitas().length;

    expect(cantidadFinal).toBe(cantidadInicial - 1);
  });
});

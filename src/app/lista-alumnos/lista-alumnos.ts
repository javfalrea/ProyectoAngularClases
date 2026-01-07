import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Alumno } from '../alumno';

@Component({
  selector: 'app-lista-alumnos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-alumnos.html',
  styleUrl: './lista-alumnos.css'
})
export class ListaAlumnos {

  @Input() alumnos: Alumno[] = [];

  @Output() cambiarPuntos = new EventEmitter<{ id: number; delta: number }>();

  subirPuntos(id: number) {
    this.cambiarPuntos.emit({ id, delta: 1 });
  }

  bajarPuntos(id: number) {
    this.cambiarPuntos.emit({ id, delta: -1 });
  }
}

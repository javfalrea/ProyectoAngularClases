import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alumno } from '../alumno';
import { ListaAlumnos } from '../lista-alumnos/lista-alumnos';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [CommonModule, FormsModule, ListaAlumnos],
  templateUrl: './ranking.html',
  styleUrl: './ranking.css'
})
export class Ranking {

  alumnos: Alumno[] = [];
  nuevoNombre: string = '';
  private siguienteId: number = 1;

  agregarAlumno() {
    const nombreLimpio = this.nuevoNombre.trim();
    if (!nombreLimpio) return;

    const nuevo: Alumno = {
      id: this.siguienteId++,
      nombre: nombreLimpio,
      puntos: 0
    };

    this.alumnos.push(nuevo);
    this.nuevoNombre = '';
    this.ordenarPorPuntos();
  }

  cambiarPuntos(id: number, delta: number) {
    const alumno = this.alumnos.find(a => a.id === id);
    if (!alumno) return;

    alumno.puntos += delta;
    this.ordenarPorPuntos();
  }

  private ordenarPorPuntos() {
    this.alumnos.sort((a, b) => b.puntos - a.puntos);
  }
}
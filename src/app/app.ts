import { Component, signal } from '@angular/core';
import { Ranking } from './ranking/ranking';

@Component({
  selector: 'app-root',
  imports: [Ranking],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ProyectoClases');
}

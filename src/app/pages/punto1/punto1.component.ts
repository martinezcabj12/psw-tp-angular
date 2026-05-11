import { Component, signal } from '@angular/core';
import { Evento } from '../../interfaces';
import { EVENTOS } from '../../mocks';

@Component({
  selector: 'page-punto1',
  templateUrl: './punto1.component.html',
  styleUrls: ['./punto1.component.css'],
})
export class Punto1PageComponent {
  protected eventos = signal<Evento[]>(EVENTOS);
}

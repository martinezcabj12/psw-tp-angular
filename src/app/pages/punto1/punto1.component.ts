import { Component, signal } from '@angular/core';
import { Evento } from '../../interfaces';

@Component({
  selector: 'page-punto1',
  templateUrl: './punto1.component.html',
})
export class Punto1PageComponent {
  protected eventos = signal<Evento[]>([
    {
      id: 1,
      nombre: 'Botanica',
      descripcion: 'Paseo Nocturno para explorar y ver de fondo la naturaleza',
      img: 'slide/botanica.jpg',
    },
    {
      id: 2,
      nombre: 'Turismo Quebrada del Norte',
      descripcion: 'Recorrer cada pueblo norteño ',
      img: 'slide/turismo.jpg',
    },
    {
      id: 3,
      nombre: 'Taller de Folklore',
      descripcion: 'Baile folklorico desde chararera hasta zamba',
      img: 'slide/folklore.jpg',
    },
    {
      id: 4,
      nombre: 'Peña',
      descripcion: 'Gran noche de peña con grupo musical folklorico',
      img: 'slide/peña.jpg',
    },
  ]);
}

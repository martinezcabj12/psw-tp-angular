import { Component, computed, effect, signal } from '@angular/core';
import type { Product } from '../../interfaces';
import { CarritoModalComponent } from '../../components/modal/carrito/carrito.component';

@Component({
  templateUrl: './punto2.component.html',
  imports: [CarritoModalComponent],
})
export class Punto2PageComponent {
  carrito = signal<Product[]>([]);

  cantidadCarrito = computed(() => this.carrito().length);

  products = signal<Product[]>([
    {
      nombre: "Monitor Samsung 24'",
      descripcion: 'oled',
      img: 'example.com',
      precio: 10,
    },
    {
      nombre: 'Teclado',
      descripcion: 'teclado mecanico',
      img: 'example.com',
      precio: 20,
    },
  ]);

  // constructor() {
  //   effect(() => console.log('Carrito se actulizo', this.carrito()));
  // }

  addCarrito = (product: Product) => {
    this.carrito.update((prev) => [...prev, product]);
  };
}

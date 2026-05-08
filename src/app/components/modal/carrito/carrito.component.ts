import { Component, input } from '@angular/core';
import type { Product } from '../../../interfaces';

@Component({
  selector: 'carrito-modal',
  templateUrl: './carrito.component.html',
})
export class CarritoModalComponent {
  listaCarrito = input.required<Product[]>();
}

import { Component, input, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import type { CartItem } from '../../../interfaces';

@Component({
  selector: 'carrito-modal',
  templateUrl: './carrito.component.html',
  imports: [CommonModule],
})
export class CarritoModalComponent {
  listaCarrito = input.required<CartItem[]>();
  updateCantidad = output<{ nombre: string; cantidad: number }>();

  precioTotal = computed(() => {
    return this.listaCarrito().reduce((total, item) => total + item.precio * item.cantidad, 0);
  });

  incrementarCantidad = (nombre: string, cantidadActual: number) => {
    if (cantidadActual < 10) {
      this.updateCantidad.emit({ nombre, cantidad: cantidadActual + 1 });
    }
  };

  decrementarCantidad = (nombre: string, cantidadActual: number) => {
    if (cantidadActual > 1) {
      this.updateCantidad.emit({ nombre, cantidad: cantidadActual - 1 });
    }
  };
}

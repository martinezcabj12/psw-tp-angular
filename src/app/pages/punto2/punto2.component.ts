import { Component, computed, effect, signal } from '@angular/core';
import type { Product, CartItem } from '../../interfaces';
import { CarritoModalComponent } from '../../components/modal/carrito/carrito.component';
import { PRODUCTOS } from '../../mocks';

@Component({
  templateUrl: './punto2.component.html',
  imports: [CarritoModalComponent],
})
export class Punto2PageComponent {
  carrito = signal<CartItem[]>([]);

  cantidadCarrito = computed(() => this.carrito().length);

  products = signal<Product[]>(PRODUCTOS);

  addCarrito = (product: Product) => {
    const existingItem = this.carrito().find((item) => item.nombre === product.nombre);

    if (existingItem && existingItem.cantidad < 10) {
      // Si el producto ya existe y no ha alcanzado 10, aumentar cantidad
      this.carrito.update((prev) =>
        prev.map((item) =>
          item.nombre === product.nombre ? { ...item, cantidad: item.cantidad + 1 } : item,
        ),
      );
    } else if (!existingItem) {
      // Si no existe, agregarlo con cantidad 1
      this.carrito.update((prev) => [...prev, { ...product, cantidad: 1 }]);
    }
  };

  updateCantidadCarrito = (data: { nombre: string; cantidad: number }) => {
    this.carrito.update((prev) =>
      prev.map((item) =>
        item.nombre === data.nombre ? { ...item, cantidad: data.cantidad } : item,
      ),
    );
  };
}

import { Component, inject } from '@angular/core';
import { InscripcionService } from '../../../services';
import { CurrencyPipe, DatePipe, NgClass } from '@angular/common';

@Component({
  templateUrl: './tabla.component.html',
  selector: 'tabla-registrado',
  imports: [NgClass, DatePipe, CurrencyPipe],
})
export class TablaComponent {
  // Inyectamos el servicio para acceder a los datos y a los computed
  public inscripcionService = inject(InscripcionService);

  // Obtenemos la lista de inscriptos (es un Readonly Signal)
  public inscriptos = this.inscripcionService.getInscritos();

  // Método para el botón eliminar (opcional, pero profesional)
  eliminar(dni: number) {
    // Como definimos el delete con desestructuración { dni }, pasamos un objeto
    this.inscripcionService.deleteInscripto({ dni } as any);
  }
}

import { computed, Injectable, Signal, signal } from '@angular/core';
import { Inscripcion } from '../interfaces';
import { INSCRIPCIONES_MOCK } from '../mocks';

@Injectable({
  providedIn: 'root',
})
export class InscripcionService {
  // private inscripciones = signal<Inscripcion[]>([]);

  // MOCK
  private inscripciones = signal<Inscripcion[]>(INSCRIPCIONES_MOCK);

  // GET - Obtener lista (READ)
  getInscritos() {
    return this.inscripciones.asReadonly();
  }

  // POST - Registrar (CREATE)
  registerInscrpcion(inscribir: Inscripcion) {
    this.inscripciones.update((inscriptos) => [...inscriptos, inscribir]);
  }

  // PUT - Actualizar (UPDATE)
  updateInscripcion(datosActualizados: Inscripcion) {
    this.inscripciones.update((listado) =>
      listado.map((i) => (i.dni === datosActualizados.dni ? datosActualizados : i)),
    );
  }

  // DELETE - Eliminar (DELETE)
  deleteInscripto({ dni }: Inscripcion) {
    this.inscripciones.update((inscriptos) => inscriptos.filter((i) => i.dni !== dni));
  }

  // MÉTODOS:

  totalInscriptos: Signal<number> = computed(() => this.inscripciones().length);

  resumenPorCategory = computed(() => {
    const lista = this.inscripciones();
    return {
      estudiante: lista.filter((i) => i.categoriaAlumno === 'Estudiante').length,
      egresado: lista.filter((i) => i.categoriaAlumno === 'Egresado').length,
      particular: lista.filter((i) => i.categoriaAlumno === 'Particular').length,
    };
  });

  // Lógica de cálculo de descuentos
  calcularTotal(precio: number, categoria: string): number {
    if (!precio || !categoria) return 0;

    const descuentos: Record<string, number> = {
      Estudiante: 0.65,
      Egresado: 0.5,
      Particular: 1,
    };

    const factor = descuentos[categoria] ?? 1;
    return precio * factor;
  }
}

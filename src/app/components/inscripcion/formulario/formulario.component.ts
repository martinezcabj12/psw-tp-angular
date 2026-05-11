import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InscripcionService } from '../../../services/inscripcion.service';
import { Inscripcion } from '../../../interfaces/inscripcion.interface';

@Component({
  selector: 'formulario-inscripcion',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.component.html',
})
export class FormularioComponent {
  private inscripcionService = inject(InscripcionService);

  // Definición del formulario con tipado estricto
  // nonNullable: true evita que los valores vuelvan a null al hacer reset()
  public miFormulario = new FormGroup({
    dni: new FormControl<number | null>(null, [Validators.required, Validators.min(1000000)]),
    precio: new FormControl<number>(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
    categoriaAlumno: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    email: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    curso: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    fechaInscripcion: new FormControl<Date>(new Date(), {
      nonNullable: true,
    }),
  });

  /**
   * Getter para calcular el precio con descuento en tiempo real.
   * Se utiliza en el HTML para el requerimiento del Label con ngIf.
   */
  get precioCalculado(): number {
    const p = this.miFormulario.controls.precio.value;
    const c = this.miFormulario.controls.categoriaAlumno.value;
    return this.inscripcionService.calcularTotal(p, c);
  }

  /**
   * Método disparado por el evento (change) en el HTML.
   * Aunque el getter 'precioCalculado' es reactivo, este método cumple
   * con la consigna de programar el evento (cambio).
   */
  actualizarCalculo(): void {
    console.log('Recalculando precio para la vista...');
  }

  /**
   * Registra la inscripción en el Service.
   */
  registrar(): void {
    if (this.miFormulario.invalid) {
      this.miFormulario.markAllAsTouched();
      return;
    }

    // Creamos el objeto final asegurando que el precio guardado
    // sea el precio ya calculado con el descuento aplicado.
    const nuevaInscripcion: Inscripcion = {
      dni: this.miFormulario.controls.dni.value!,
      email: this.miFormulario.controls.email.value,
      curso: this.miFormulario.controls.curso.value,
      categoriaAlumno: this.miFormulario.controls.categoriaAlumno.value as any,
      precio: this.precioCalculado, // Guardamos el valor final
      fechaInscripcion: new Date(),
    };

    // Llamada al método POST del servicio
    this.inscripcionService.registerInscrpcion(nuevaInscripcion);

    // Limpiamos el formulario para una nueva carga
    this.resetFormulario();
  }

  private resetFormulario(): void {
    this.miFormulario.reset({
      dni: null,
      precio: 0,
      categoriaAlumno: '',
      email: '',
      curso: '',
      fechaInscripcion: new Date(),
    });
  }
}

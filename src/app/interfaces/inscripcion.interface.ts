export interface Inscripcion {
  dni: number;
  precio: number;
  categoriaAlumno: TipoAlumno;
  fechaInscripcion: Date | string;
  email: string;
  curso: string;
}

export type TipoAlumno = 'Estudiante' | 'Egresado' | 'Particular';

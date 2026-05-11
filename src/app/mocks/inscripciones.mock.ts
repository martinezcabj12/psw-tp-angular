import { Inscripcion } from '../interfaces';

export const INSCRIPCIONES_MOCK: Inscripcion[] = [
  {
    dni: 20444555,
    precio: 6500,
    categoriaAlumno: 'Estudiante',
    fechaInscripcion: new Date(),
    email: 'alumno.ingenieria@unju.edu.ar',
    curso: 'Angular Avanzado',
  },
  {
    dni: 30888999,
    precio: 10000,
    categoriaAlumno: 'Particular',
    fechaInscripcion: new Date(),
    email: 'pedro.perez@gmail.com',
    curso: 'Node.js con Clean Architecture',
  },
  {
    dni: 25111222,
    precio: 5000,
    categoriaAlumno: 'Egresado',
    fechaInscripcion: new Date(),
    email: 'ana.egresada@gmail.com',
    curso: 'Desarrollo con Astro',
  },
];

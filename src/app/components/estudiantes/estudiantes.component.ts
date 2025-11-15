import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { CommonModule } from '@angular/common';


interface Estudiante {
  nombre: string;
  apellido: string;
  cedula: number;
  carrera: string;
  notas: number;
}

@Component({
  selector: 'app-estudiantes',
  imports: [NavbarComponent, FooterComponent, CommonModule],
  templateUrl: './estudiantes.component.html',
  styleUrl: './estudiantes.component.css'
})
export class EstudiantesComponent {

 estudiantes: Estudiante[] = [
  {
    nombre: "Valeria",
    apellido: "Mendoza",
    cedula: 1154789021,
    carrera: "Ingeniería Civil",
    notas: 7.3
  },
  {
    nombre: "Andrés",
    apellido: "Jaramillo",
    cedula: 1154678912,
    carrera: "Economía",
    notas: 7.4
  },
  {
    nombre: "Sofía",
    apellido: "Vargas",
    cedula: 1154567893,
    carrera: "Psicología",
    notas: 8
  },
  {
    nombre: "Leonardo",
    apellido: "Cedeño",
    cedula: 1154456784,
    carrera: "Derecho",
    notas: 9.9
  },
  {
    nombre: "Camila",
    apellido: "Ríos",
    cedula: 1154345675,
    carrera: "Ingeniería Industrial",
    notas: 10
  },
  {
    nombre: "Bruno",
    apellido: "Navarrete",
    cedula: 1183920456,
    carrera: "Diseño Gráfico",
    notas: 7
  },
  {
    nombre: "Isabela",
    apellido: "Cordero",
    cedula: 1154123456,
    carrera: "Contabilidad",
    notas: 8.6
  },
  {
    nombre: "Fernando",
    apellido: "Acosta",
    cedula: 1154012347,
    carrera: "Marketing Digital",
    notas: 9.1
  },
  {
    nombre: "Nicole",
    apellido: "Peñafiel",
    cedula: 1153987654,
    carrera: "Enfermería",
    notas: 9.4
  },
  {
    nombre: "Héctor",
    apellido: "Suárez",
    cedula: 1153876543,
    carrera: "Educación Inicial",
    notas: 8.5
  }
];

  MostrarDatos(estudiante: any){
  console.log('Nombre de usuario:', estudiante);
  }
}
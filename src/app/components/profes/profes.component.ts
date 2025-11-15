import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { CommonModule } from '@angular/common';

interface Usuario {
  nombre: string,
  profesion: string,
  descripcion: string,
  redes?: { nombre: string, icono: string, link: string }[];
}

@Component({
  selector: 'app-profes',
  imports: [NavbarComponent, FooterComponent, CommonModule],
  templateUrl: './profes.component.html',
  styleUrl: './profes.component.css'
})
export class ProfesComponent {

  usuarios: Usuario[] = [
    {
      nombre: 'El vis Pachacama',
      profesion: 'Ing. en Sistemas',
      descripcion: 'Apasionado por la IA.'
    },
    {
      nombre: 'Gabriel Hoyos',
      profesion: 'Analisis de datos',
      descripcion: 'Amante del codigo limpio y las soluciones eficientes.',
      redes: [
        { nombre: 'GitHub', icono: 'fab fa-github', link: 'https://github.com/' },
        { nombre: 'Stack-Overflow', icono: 'fab fa-stack-overflow', link: 'https://elibro.net/es/lc/itq/login_usuario/' }
      ]
    },
    {
      nombre: 'Monica ramirez',
      profesion: 'Analista de datos',
      descripcion: 'Experta en encontrar patrones y extraer informacion valiosa.'
    },
    {
      nombre: 'Ximena Macrillo',
      profesion: 'Ing en sistemas',
      descripcion: 'Experta en soluciones tecnologicas en el area de redes de la informacion.'
    },
    {
      nombre: 'Eduardo Aviles',
      profesion: 'Ing en ciencias de la computacion',
      descripcion: 'Experto en internet of things, Inteligencia artificial y desarollo de aplicaciones moviles.'
    }
  ]
  mostrarDatos(usuario: any) {
    console.log('Datos del usuario:', usuario);
  }
  mostrarRedesSociales: boolean=true;
}

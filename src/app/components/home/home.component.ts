import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { CarruselComponent } from '../carrusel/carrusel.component';
import { NostrosComponent } from '../nostros/nostros.component';
import { SeccionBienvenidaComponent } from '../seccion-bienvenida/seccion-bienvenida.component';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, FooterComponent, SeccionBienvenidaComponent,NostrosComponent,CarruselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}

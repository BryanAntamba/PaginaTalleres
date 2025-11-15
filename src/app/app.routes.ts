import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ProfesComponent } from './components/profes/profes.component';
import { EstudiantesComponent } from './components/estudiantes/estudiantes.component';

export const routes: Routes = [
    {path: '', component:HomeComponent},
    {path: 'navbar', component:NavbarComponent},
    {path: 'footer', component:FooterComponent},
    {path: 'profes', component:ProfesComponent},
    {path: 'estudiantes', component:EstudiantesComponent}
];

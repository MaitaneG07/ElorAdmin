import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { Reuniones } from './components/reuniones/reuniones';


export const routes: Routes = [

{path: 'login', component: LoginComponent},
{path: 'home', component: Home},
{ path: 'reuniones', component: Reuniones }, // Añadir esta
{path: '', redirectTo:'login', pathMatch: 'full'},
{path: '**', redirectTo: 'login'}



];

import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component/home.component';
import { AboutComponent } from './components/about.component/about.component';

export const routes: Routes = [
  { 
    path: 'home', 
    component: HomeComponent, 
    title: 'Home Page carregada e funcionando' // O Angular cuidará disso!
  },
  { 
    path: 'sobre', 
    component: AboutComponent, 
    title: 'Sobre Nós carregada e funcionando' // O Angular cuidará disso!
  }
];

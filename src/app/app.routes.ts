import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'cep',
    loadComponent: () => import('./view/cep/cep.page').then( m => m.CepPage)
  },
  {
    path: 'pessoa',
    loadComponent: () => import('./view/pessoa/pessoa.page').then( m => m.PessoaPage)
  },
  {
    path: 'conversor-de-moeda',
    loadComponent: () => import('./conversor-de-moeda/conversor-de-moeda.page').then( m => m.ConversorDeMoedaPage)
  },
];

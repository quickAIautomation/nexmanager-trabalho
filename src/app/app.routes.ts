import { Routes } from '@angular/router';
import { ProdutoComponent } from './pages/produto/produto.component';

export const routes: Routes = [
  { path: 'produto/:id', component: ProdutoComponent },
  { path: '**', redirectTo: '' }
];


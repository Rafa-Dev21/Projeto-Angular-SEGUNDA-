import { Routes } from '@angular/router';
import { CadastrarComponent } from './pages/cadastrar/cadastrar.component';
import { ConsultarComponent } from './pages/consultar/consultar.component';
import { AlterarComponent } from './pages/alterar/alterar.component';
import { ExcluirComponent } from './pages/excluir/excluir.component';
import { ListagemComponent } from './pages/listagem/listagem.component';

export const routes: Routes = [
  // rota padrão (quando entra no sistema)
  { path: '', redirectTo: 'listagem', pathMatch: 'full' },

  { path: 'cadastrar', component: CadastrarComponent, title: 'Cadastrar' },
  { path: 'consultar', component: ConsultarComponent },
  { path: 'alterar', component: AlterarComponent },
  { path: 'excluir', component: ExcluirComponent },
  { path: 'listagem', component: ListagemComponent },

  // rota inválida
  { path: '**', redirectTo: 'listagem' }
];
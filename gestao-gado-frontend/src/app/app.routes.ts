import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AlimentacoesComponent } from './pages/alimentacoes/alimentacoes.component';
import { VacinasComponent } from './pages/vacinas/vacinas.component';
import { GestacoesEspeciaisComponent } from './pages/gestacoes-especiais/gestacoes-especiais.component';
import { RebanhoComponent } from './pages/rebanho/rebanho.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'alimentacoes', component: AlimentacoesComponent },
  { path: 'vacinas', component: VacinasComponent },
  { path: 'gestacoes-especiais', component: GestacoesEspeciaisComponent },
  { path: 'rebanho', component: RebanhoComponent },
  { path: '**', redirectTo: '' }
];

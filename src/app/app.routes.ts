import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { HomeComponent } from './pages/home/home.component';
import { ManutencaoComponent } from './pages/manutencao/manutencao.component';
import { ManutencaoDetalheComponent } from './pages/manutencao-detalhe/manutencao-detalhe.component';
import { CadastroVeiculoComponent } from './pages/cadastro-veiculo/cadastro-veiculo.component';
import { VeiculoDetalheComponent } from './pages/veiculo-detalhe/veiculo-detalhe.component';
import { PneuDetalheComponent } from './pages/pneu-detalhe/pneu-detalhe.component';
import { NovoVeiculoComponent } from './pages/novo-veiculo/novo-veiculo.component';
import { AtualizarPneuComponent } from './pages/atualizar-pneu/atualizar-pneu.component';
import { RelatoriosComponent } from './pages/relatorios/relatorios.component';
import { RelatorioVeiculosComponent } from './pages/relatorio-veiculos/relatorio-veiculos.component';
import { RelatorioPneusComponent } from './pages/relatorio-pneus/relatorio-pneus.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'cadastrar', component: RegisterComponent },
  { path: 'alterar-senha', component: ForgotPasswordComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'manutencao', component: ManutencaoComponent, canActivate: [AuthGuard] },
  { path: 'manutencao/:placa', component: ManutencaoDetalheComponent, canActivate: [AuthGuard] },
  { path: 'cadastro-veiculos', component: CadastroVeiculoComponent, canActivate: [AuthGuard] },
  { path: 'veiculo/:placa', component: VeiculoDetalheComponent, canActivate: [AuthGuard] },
  { path: 'pneu/:placa/:numeroFogo', component: PneuDetalheComponent, canActivate: [AuthGuard] },
  { path: 'atualizar-pneu/:placa/:numeroFogo', component: AtualizarPneuComponent, canActivate: [AuthGuard] },
  { path: 'novo-veiculo', component: NovoVeiculoComponent, canActivate: [AuthGuard] },
  { path: 'relatorios', component: RelatoriosComponent, canActivate: [AuthGuard] },
  { path: 'relatorios/veiculos/:mes/:ano', component: RelatorioVeiculosComponent, canActivate: [AuthGuard] },
  { path: 'relatorios/pneus/:mes/:ano', component: RelatorioPneusComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];

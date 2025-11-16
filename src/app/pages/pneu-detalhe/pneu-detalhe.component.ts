import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

interface PneuInfo {
  label: string;
  value: string;
}

@Component({
  selector: 'app-pneu-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pneu-detalhe.component.html',
  styleUrls: ['./pneu-detalhe.component.css']
})
export class PneuDetalheComponent implements OnInit {
  currentUser: User | null = null;
  placa = '';
  numeroFogo = '';
  infos: PneuInfo[] = [
    { label: 'Tempo de uso', value: '123 dias' },
    { label: 'Quilometragem', value: '123456 Km' },
    { label: 'Manutenção', value: 'Em dia' },
    { label: 'Pressão', value: '120 psi' },
    { label: 'Rodízio', value: 'Em dia' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.placa = this.route.snapshot.paramMap.get('placa') || '';
    this.numeroFogo = this.route.snapshot.paramMap.get('numeroFogo') || '';
  }

  atualizar(): void {
    this.router.navigate(['/atualizar-pneu', this.placa, this.numeroFogo]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/veiculo', this.placa]);
  }

  voltar(): void {
    this.goBack();
  }
}

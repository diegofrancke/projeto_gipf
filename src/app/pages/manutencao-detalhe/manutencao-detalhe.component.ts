import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

interface Tire {
  numeroFogo: string;
  condicao: 'OK' | 'ALERTA';
}

@Component({
  selector: 'app-manutencao-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manutencao-detalhe.component.html',
  styleUrls: ['./manutencao-detalhe.component.css']
})
export class ManutencaoDetalheComponent implements OnInit {
  currentUser: User | null = null;
  placa = '';
  tires: Tire[] = [
    { numeroFogo: '201300187', condicao: 'OK' },
    { numeroFogo: '201300188', condicao: 'ALERTA' },
    { numeroFogo: '201300189', condicao: 'OK' },
    { numeroFogo: '201300190', condicao: 'OK' },
    { numeroFogo: '201300191', condicao: 'ALERTA' }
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
  }

  selectTire(numeroFogo: string): void {
    this.router.navigate(['/pneu', this.placa, numeroFogo]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/manutencao']);
  }
}

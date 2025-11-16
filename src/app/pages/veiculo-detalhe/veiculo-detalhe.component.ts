import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-veiculo-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './veiculo-detalhe.component.html',
  styleUrls: ['./veiculo-detalhe.component.css']
})
export class VeiculoDetalheComponent implements OnInit {
  currentUser: User | null = null;
  placa = '';
  numerosFogo: string[] = [
    '201300187',
    '201300188',
    '201300189',
    '201300190',
    '201300191'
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
    this.router.navigate(['/cadastro-veiculos']);
  }
}

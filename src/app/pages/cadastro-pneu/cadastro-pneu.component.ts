import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-cadastro-pneu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro-pneu.component.html',
  styleUrls: ['./cadastro-pneu.component.css']
})
export class CadastroPneuComponent implements OnInit {
  currentUser: User | null = null;
  placa = '';
  numeroFogo = '';
  condicao = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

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

  onSubmit(): void {
    if (!this.numeroFogo || !this.condicao) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Simular cadastro
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Pneu cadastrado com sucesso!';
      setTimeout(() => {
        this.router.navigate(['/manutencao', this.placa]);
      }, 1500);
    }, 500);
  }

  onCancel(): void {
    this.router.navigate(['/manutencao', this.placa]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/manutencao', this.placa]);
  }
}

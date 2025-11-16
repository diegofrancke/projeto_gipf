import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-novo-veiculo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './novo-veiculo.component.html',
  styleUrls: ['./novo-veiculo.component.css']
})
export class NovoVeiculoComponent {
  currentUser: User | null = null;
  marca = '';
  modelo = '';
  placa = '';
  ano = '';
  quilometragem = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  onSubmit(): void {
    if (!this.marca || !this.modelo || !this.placa || !this.ano || !this.quilometragem) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Simular cadastro
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Veículo cadastrado com sucesso!';
      setTimeout(() => {
        this.router.navigate(['/cadastro-veiculos']);
      }, 1500);
    }, 500);
  }

  onCancel(): void {
    this.router.navigate(['/cadastro-veiculos']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/cadastro-veiculos']);
  }

  voltar(): void {
    this.goBack();
  }
}

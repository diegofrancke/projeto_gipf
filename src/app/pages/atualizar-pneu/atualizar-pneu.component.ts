import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-atualizar-pneu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './atualizar-pneu.component.html',
  styleUrls: ['./atualizar-pneu.component.css']
})
export class AtualizarPneuComponent implements OnInit {
  currentUser: User | null = null;
  placa = '';
  numeroFogo = '';
  tempoUso = '';
  quilometragem = '';
  manutencao = '';
  pressao = '';
  rodizio = '';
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
    this.numeroFogo = this.route.snapshot.paramMap.get('numeroFogo') || '';
  }

  onSubmit(): void {
    if (!this.tempoUso || !this.quilometragem || !this.manutencao || !this.pressao || !this.rodizio) {
      this.errorMessage = 'Por favor, preencha todos os campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Simular atualização
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Pneu atualizado com sucesso!';
      setTimeout(() => {
        this.router.navigate(['/pneu', this.placa, this.numeroFogo]);
      }, 1500);
    }, 500);
  }

  onCancel(): void {
    this.router.navigate(['/pneu', this.placa, this.numeroFogo]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/pneu', this.placa, this.numeroFogo]);
  }

  voltar(): void {
    this.goBack();
  }
}

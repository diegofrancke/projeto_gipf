import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relatorios.component.html',
  styleUrl: './relatorios.component.css'
})
export class RelatoriosComponent {
  mesAtual: number = new Date().getMonth() + 1;
  anoAtual: number = new Date().getFullYear();
  
  meses = [
    { numero: 1, nome: 'Janeiro' },
    { numero: 2, nome: 'Fevereiro' },
    { numero: 3, nome: 'Março' },
    { numero: 4, nome: 'Abril' },
    { numero: 5, nome: 'Maio' },
    { numero: 6, nome: 'Junho' },
    { numero: 7, nome: 'Julho' },
    { numero: 8, nome: 'Agosto' },
    { numero: 9, nome: 'Setembro' },
    { numero: 10, nome: 'Outubro' },
    { numero: 11, nome: 'Novembro' },
    { numero: 12, nome: 'Dezembro' }
  ];

  anos: number[] = [];

  constructor(private router: Router) {
    // Generate last 5 years
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 5; i++) {
      this.anos.push(currentYear - i);
    }
  }

  gerarRelatorioVeiculos() {
    this.router.navigate(['/relatorios/veiculos', this.mesAtual, this.anoAtual]);
  }

  gerarRelatorioPneus() {
    this.router.navigate(['/relatorios/pneus', this.mesAtual, this.anoAtual]);
  }

  voltar() {
    this.router.navigate(['/home']);
  }
}

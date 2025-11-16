import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface PneuRelatorio {
  numeroFogo: string;
  placa: string;
  modelo: string;
  tempoUso: number; // dias
  quilometragem: number;
  pressao: number; // psi
  manutencao: 'Em dia' | 'Em atraso';
  rodizio: 'Em dia' | 'Em atraso';
  condicaoGeral: 'Excelente' | 'Bom' | 'Regular' | 'Crítico';
}

@Component({
  selector: 'app-relatorio-pneus',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './relatorio-pneus.component.html',
  styleUrl: './relatorio-pneus.component.css'
})
export class RelatorioPneusComponent implements OnInit {
  mes!: string;
  ano!: string;
  mesNome: string = '';
  
  pneus: PneuRelatorio[] = [];
  
  totalPneus: number = 0;
  pneusExcelente: number = 0;
  pneusBom: number = 0;
  pneusRegular: number = 0;
  pneusCritico: number = 0;
  manutencaoEmAtraso: number = 0;
  rodizioEmAtraso: number = 0;

  mesesNomes = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.mes = this.route.snapshot.paramMap.get('mes') || '';
    this.ano = this.route.snapshot.paramMap.get('ano') || '';
    this.mesNome = this.mesesNomes[parseInt(this.mes) - 1] || '';
    
    this.carregarDadosMock();
  }

  carregarDadosMock() {
    // Mock data for tire reports
    this.pneus = [
      {
        numeroFogo: '001',
        placa: 'ABC-1234',
        modelo: 'Caterpillar 797F',
        tempoUso: 45,
        quilometragem: 12500,
        pressao: 120,
        manutencao: 'Em dia',
        rodizio: 'Em dia',
        condicaoGeral: 'Excelente'
      },
      {
        numeroFogo: '002',
        placa: 'ABC-1234',
        modelo: 'Caterpillar 797F',
        tempoUso: 90,
        quilometragem: 25000,
        pressao: 115,
        manutencao: 'Em dia',
        rodizio: 'Em atraso',
        condicaoGeral: 'Bom'
      },
      {
        numeroFogo: '003',
        placa: 'ABC-1234',
        modelo: 'Caterpillar 797F',
        tempoUso: 180,
        quilometragem: 48000,
        pressao: 110,
        manutencao: 'Em atraso',
        rodizio: 'Em dia',
        condicaoGeral: 'Regular'
      },
      {
        numeroFogo: '004',
        placa: 'ABC-1234',
        modelo: 'Caterpillar 797F',
        tempoUso: 30,
        quilometragem: 8500,
        pressao: 125,
        manutencao: 'Em dia',
        rodizio: 'Em dia',
        condicaoGeral: 'Excelente'
      },
      {
        numeroFogo: '005',
        placa: 'ABC-1234',
        modelo: 'Caterpillar 797F',
        tempoUso: 240,
        quilometragem: 65000,
        pressao: 105,
        manutencao: 'Em atraso',
        rodizio: 'Em atraso',
        condicaoGeral: 'Crítico'
      },
      {
        numeroFogo: '006',
        placa: 'XYZ-5678',
        modelo: 'Acúrio 7077',
        tempoUso: 60,
        quilometragem: 15000,
        pressao: 118,
        manutencao: 'Em dia',
        rodizio: 'Em dia',
        condicaoGeral: 'Excelente'
      },
      {
        numeroFogo: '007',
        placa: 'XYZ-5678',
        modelo: 'Acúrio 7077',
        tempoUso: 75,
        quilometragem: 18500,
        pressao: 120,
        manutencao: 'Em dia',
        rodizio: 'Em dia',
        condicaoGeral: 'Bom'
      },
      {
        numeroFogo: '008',
        placa: 'DEF-9012',
        modelo: 'Volvo FH16',
        tempoUso: 150,
        quilometragem: 42000,
        pressao: 112,
        manutencao: 'Em atraso',
        rodizio: 'Em dia',
        condicaoGeral: 'Regular'
      },
      {
        numeroFogo: '009',
        placa: 'DEF-9012',
        modelo: 'Volvo FH16',
        tempoUso: 210,
        quilometragem: 58000,
        pressao: 108,
        manutencao: 'Em atraso',
        rodizio: 'Em atraso',
        condicaoGeral: 'Crítico'
      },
      {
        numeroFogo: '010',
        placa: 'GHI-3456',
        modelo: 'Scania R450',
        tempoUso: 40,
        quilometragem: 11000,
        pressao: 122,
        manutencao: 'Em dia',
        rodizio: 'Em dia',
        condicaoGeral: 'Excelente'
      }
    ];

    this.calcularTotais();
  }

  calcularTotais() {
    this.totalPneus = this.pneus.length;
    this.pneusExcelente = this.pneus.filter(p => p.condicaoGeral === 'Excelente').length;
    this.pneusBom = this.pneus.filter(p => p.condicaoGeral === 'Bom').length;
    this.pneusRegular = this.pneus.filter(p => p.condicaoGeral === 'Regular').length;
    this.pneusCritico = this.pneus.filter(p => p.condicaoGeral === 'Crítico').length;
    this.manutencaoEmAtraso = this.pneus.filter(p => p.manutencao === 'Em atraso').length;
    this.rodizioEmAtraso = this.pneus.filter(p => p.rodizio === 'Em atraso').length;
  }

  voltar() {
    this.router.navigate(['/relatorios']);
  }

  getCondicaoClass(condicao: string): string {
    const classes: { [key: string]: string } = {
      'Excelente': 'bg-green-100 text-green-800',
      'Bom': 'bg-blue-100 text-blue-800',
      'Regular': 'bg-yellow-100 text-yellow-800',
      'Crítico': 'bg-red-100 text-red-800'
    };
    return classes[condicao] || 'bg-gray-100 text-gray-800';
  }

  getPressaoClass(pressao: number): string {
    if (pressao >= 115 && pressao <= 125) return 'text-green-600';
    if (pressao >= 110 && pressao < 115) return 'text-yellow-600';
    return 'text-red-600';
  }

  imprimirRelatorio() {
    window.print();
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface VeiculoRelatorio {
  placa: string;
  modelo: string;
  totalPneus: number;
  pneusOk: number;
  pneusAlerta: number;
  manutencaoEmDia: boolean;
  quilometragemMes: number;
}

@Component({
  selector: 'app-relatorio-veiculos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './relatorio-veiculos.component.html',
  styleUrl: './relatorio-veiculos.component.css'
})
export class RelatorioVeiculosComponent implements OnInit {
  mes!: string;
  ano!: string;
  mesNome: string = '';
  
  veiculos: VeiculoRelatorio[] = [];
  
  totalVeiculos: number = 0;
  veiculosOk: number = 0;
  veiculosAlerta: number = 0;
  totalQuilometragem: number = 0;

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
    // Mock data for vehicle reports
    this.veiculos = [
      {
        placa: 'ABC-1234',
        modelo: 'Caterpillar 797F',
        totalPneus: 5,
        pneusOk: 4,
        pneusAlerta: 1,
        manutencaoEmDia: true,
        quilometragemMes: 2500
      },
      {
        placa: 'XYZ-5678',
        modelo: 'Acúrio 7077',
        totalPneus: 5,
        pneusOk: 5,
        pneusAlerta: 0,
        manutencaoEmDia: true,
        quilometragemMes: 3200
      },
      {
        placa: 'DEF-9012',
        modelo: 'Volvo FH16',
        totalPneus: 6,
        pneusOk: 4,
        pneusAlerta: 2,
        manutencaoEmDia: false,
        quilometragemMes: 1800
      },
      {
        placa: 'GHI-3456',
        modelo: 'Scania R450',
        totalPneus: 6,
        pneusOk: 6,
        pneusAlerta: 0,
        manutencaoEmDia: true,
        quilometragemMes: 2900
      },
      {
        placa: 'JKL-7890',
        modelo: 'Mercedes-Benz Actros',
        totalPneus: 6,
        pneusOk: 3,
        pneusAlerta: 3,
        manutencaoEmDia: false,
        quilometragemMes: 2100
      }
    ];

    this.calcularTotais();
  }

  calcularTotais() {
    this.totalVeiculos = this.veiculos.length;
    this.veiculosOk = this.veiculos.filter(v => v.pneusAlerta === 0 && v.manutencaoEmDia).length;
    this.veiculosAlerta = this.totalVeiculos - this.veiculosOk;
    this.totalQuilometragem = this.veiculos.reduce((sum, v) => sum + v.quilometragemMes, 0);
  }

  voltar() {
    this.router.navigate(['/relatorios']);
  }

  getStatusVeiculo(veiculo: VeiculoRelatorio): string {
    if (veiculo.pneusAlerta > 0 || !veiculo.manutencaoEmDia) {
      return 'ALERTA';
    }
    return 'OK';
  }

  getStatusClass(veiculo: VeiculoRelatorio): string {
    return this.getStatusVeiculo(veiculo) === 'OK' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-yellow-100 text-yellow-800';
  }

  imprimirRelatorio() {
    window.print();
  }
}

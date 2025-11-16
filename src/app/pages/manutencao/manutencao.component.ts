import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

interface Vehicle {
  modelo: string;
  placa: string;
  situacao: 'OK' | 'ALERTA';
}

@Component({
  selector: 'app-manutencao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manutencao.component.html',
  styleUrls: ['./manutencao.component.css']
})
export class ManutencaoComponent {
  currentUser: User | null = null;
  searchPlaca = '';
  vehicles: Vehicle[] = [
    { modelo: 'Caterpillar 797F', placa: 'ABC-1234', situacao: 'OK' },
    { modelo: 'Acúrio 7077', placa: 'DFE-7895', situacao: 'ALERTA' },
    { modelo: 'Volvo FH16', placa: 'IKC-1984', situacao: 'OK' },
    { modelo: 'Scania R450', placa: 'IDH-7795', situacao: 'OK' },
    { modelo: 'Mercedes-Benz Actros', placa: 'IJH-1485', situacao: 'ALERTA' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  get filteredVehicles(): Vehicle[] {
    if (!this.searchPlaca) {
      return this.vehicles;
    }
    return this.vehicles.filter(v => 
      v.placa.toLowerCase().includes(this.searchPlaca.toLowerCase())
    );
  }

  selectVehicle(placa: string): void {
    this.router.navigate(['/manutencao', placa]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }
}

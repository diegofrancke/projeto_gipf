import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

interface Vehicle {
  veiculo: string;
  placa: string;
}

@Component({
  selector: 'app-cadastro-veiculo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cadastro-veiculo.component.html',
  styleUrls: ['./cadastro-veiculo.component.css']
})
export class CadastroVeiculoComponent {
  currentUser: User | null = null;
  vehicles: Vehicle[] = [
    { veiculo: 'Caterpillar 797F', placa: 'ABC-1234' },
    { veiculo: 'Acúrio 7077', placa: 'DFE-7895' },
    { veiculo: 'Volvo FH16', placa: 'IKC-1984' },
    { veiculo: 'Scania R450', placa: 'IDH-7795' },
    { veiculo: 'Mercedes-Benz Actros', placa: 'IJH-1485' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  selectVehicle(placa: string): void {
    this.router.navigate(['/veiculo', placa]);
  }

  cadastrarVeiculo(): void {
    this.router.navigate(['/novo-veiculo']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent {
  clientes = [
    { nome: 'Clínica Saúde Total', logo: '🏥' },
    { nome: 'Auto Center Premium', logo: '🚗' },
    { nome: 'Salão Glamour', logo: '💇' },
    { nome: 'Hospital Regional', logo: '🏥' },
    { nome: 'Concessionária Speed', logo: '🚗' },
    { nome: 'Clínica Estética Bella', logo: '💆' }
  ];
}


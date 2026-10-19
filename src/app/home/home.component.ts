import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  pedidos: any[] = [];
  nuevo = { cliente: '', producto: '', cantidad: 1 };
  mensaje = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.http.get<any[]>(`${environment.apiBaseUrl}/api/pedidos`).subscribe({
      next: (d) => this.pedidos = d,
      error: (e) => this.mensaje = 'Error al listar: ' + e.status
    });
  }

  crear(): void {
    this.http.post(`${environment.apiBaseUrl}/api/pedidos`, this.nuevo).subscribe({
      next: () => {
        this.mensaje = 'Pedido creado';
        this.nuevo = { cliente: '', producto: '', cantidad: 1 };
        this.cargar();
      },
      error: (e) => this.mensaje = 'Error al crear: ' + e.status
    });
  }
}
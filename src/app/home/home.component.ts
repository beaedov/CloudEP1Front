import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  pedidos: any[] = [];
  nuevo = { cliente: '', producto: '', cantidad: 1 };
  mensaje = '';
  metricas: any = null;

  private readonly api = `${environment.apiBaseUrl}/api`;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.http.get<any[]>(`${this.api}/pedidos`).subscribe({
      next: (d) => this.pedidos = d,
      error: (e) => this.mensaje = 'Error al listar: ' + e.status
    });
  }

  crear(): void {
    this.http.post(`${this.api}/pedidos`, this.nuevo).subscribe({
      next: () => {
        this.mensaje = 'Pedido creado (eventos enviados a RabbitMQ y Kafka)';
        this.nuevo = { cliente: '', producto: '', cantidad: 1 };
        this.cargar();
      },
      error: (e) => this.mensaje = 'Error al crear: ' + e.status
    });
  }

  eliminar(id: number): void {
    this.http.delete(`${this.api}/pedidos/${id}`).subscribe({
      next: () => {
        this.mensaje = 'Pedido #' + id + ' eliminado';
        this.cargar();
      },
      error: (e) => this.mensaje = 'Error al eliminar: ' + e.status
    });
  }

  // Métricas calculadas por ms-reporteria a partir de los eventos de Kafka
  verMetricas(): void {
    this.http.get(`${this.api}/reportes/metricas`).subscribe({
      next: (d) => this.metricas = d,
      error: (e) => this.mensaje = 'Error al obtener métricas: ' + e.status
    });
  }
}

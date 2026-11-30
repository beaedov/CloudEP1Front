import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MsalService } from '@azure/msal-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Pedidos360';

  constructor(private msal: MsalService) {}

  isLoggedIn(): boolean {
    return this.msal.instance.getAllAccounts().length > 0;
  }

  usuario(): string {
    const cuenta = this.msal.instance.getAllAccounts()[0];
    return cuenta ? (cuenta.name || cuenta.username) : '';
  }

  login(): void {
    this.msal.loginRedirect();
  }

  logout(): void {
    this.msal.logoutRedirect();
  }
}

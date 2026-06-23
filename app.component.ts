import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CartService } from './features/store/services/cart.service';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls:  ['./app.component.scss']
})
export class AppComponent {
  constructor(
    public auth:    AuthService,
    public cart:    CartService,
    public loading: LoadingService,
    private router: Router
  ) {}

  loginAsUser():  void { this.auth.loginAsUser(); }
  loginAsAdmin(): void { this.auth.loginAsAdmin(); }
  logout():       void { this.auth.logout(); this.router.navigate(['/']); }
}

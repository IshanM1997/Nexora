import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  canActivate(): boolean {
    if (this.auth.isLoggedIn) return true;
    this.snack.open('Please log in to access checkout.', 'OK', { duration: 3000 });
    this.router.navigate(['/store']);
    return false;
  }
}

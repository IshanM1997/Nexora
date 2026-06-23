import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  canActivate(): boolean {
    if (this.auth.isAdmin) return true;
    this.snack.open('Admin access required.', 'OK', { duration: 3000 });
    this.router.navigate(['/']);
    return false;
  }
}

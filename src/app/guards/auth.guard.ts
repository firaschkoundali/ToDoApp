import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { Observable, map, take, timeout, catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(): Observable<boolean> {
    return this.authService.user$.pipe(
      take(1),
      timeout(3000), // Attendre maximum 3 secondes
      map(user => {
        console.log('AuthGuard - User state:', user ? 'Authenticated' : 'Not authenticated');
        if (user) {
          return true;
        } else {
          this.router.navigate(['/login']);
          return false;
        }
      }),
      catchError(error => {
        console.log('AuthGuard - Timeout, redirecting to login');
        this.router.navigate(['/login']);
        return of(false);
      })
    );
  }
}

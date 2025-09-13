import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-auth-loading',
  templateUrl: './auth-loading.component.html',
  styleUrls: ['./auth-loading.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class AuthLoadingComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Attendre que l'authentification soit initialisée
    const checkAuth = () => {
      if (this.authService.isAuthInitialized()) {
        this.authService.user$.subscribe(user => {
          if (user) {
            this.router.navigate(['/todo-list']);
          } else {
            this.router.navigate(['/login']);
          }
        });
      } else {
        // Réessayer après 100ms
        setTimeout(checkAuth, 100);
      }
    };
    
    checkAuth();
  }
}


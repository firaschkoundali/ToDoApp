import { Injectable, inject, runInInjectionContext, EnvironmentInjector } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, authState } from '@angular/fire/auth';
import { Firestore, collection, doc, setDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<any>(null);
  public user$ = this.userSubject.asObservable();
  private isInitialized = false;
  
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);
  private injector = inject(EnvironmentInjector);

  constructor() {
    runInInjectionContext(this.injector, () => {
      authState(this.auth).subscribe(user => {
        this.userSubject.next(user);
        this.isInitialized = true;
        console.log('Auth state changed:', user ? 'User logged in' : 'User logged out');
      });
    });
  }

  // Méthode pour vérifier si l'auth est initialisé
  isAuthInitialized(): boolean {
    return this.isInitialized;
  }

  // Sign up with email and password
  async signUp(email: string, password: string, displayName: string) {
    try {
      const result = await createUserWithEmailAndPassword(this.auth, email, password);
      if (result.user) {
        await updateProfile(result.user, { displayName });
        await setDoc(doc(this.firestore, 'users', result.user.uid), {
          uid: result.user.uid,
          email: email,
          displayName: displayName,
          createdAt: new Date()
        });
      }
      return result;
    } catch (error) {
      throw error;
    }
  }

  // Sign in with email and password
  async signIn(email: string, password: string) {
    try {
      const result = await signInWithEmailAndPassword(this.auth, email, password);
      return result;
    } catch (error) {
      throw error;
    }
  }

  // Sign out
  async signOut() {
    try {
      await signOut(this.auth);
      this.router.navigate(['/login']);
    } catch (error) {
      throw error;
    }
  }

  // Get current user
  getCurrentUser() {
    return this.auth.currentUser;
  }

  // Check if user is authenticated
  isAuthenticated(): Observable<boolean> {
    return new Observable(observer => {
      authState(this.auth).subscribe(user => {
        observer.next(!!user);
      });
    });
  }
}

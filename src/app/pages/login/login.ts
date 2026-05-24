import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="login-container" style="max-width: 300px; margin: auto; padding-top: 50px;">
      <h1>Connexion</h1>
      @if (erreur) { <div style="color: red; margin-bottom: 10px;">{{ erreur }}</div> }
      
      <form (ngSubmit)="connecter()" style="display: flex; flex-direction: column; gap: 10px;">
        <input [(ngModel)]="email" name="email" type="email" placeholder="Adresse email" required>
        <input [(ngModel)]="password" name="password" type="password" placeholder="Mot de passe" required>
        <button type="submit">Se connecter</button>
        <button type="button" (click)="annuler()">Annuler</button>
      </form>
    </div>
  `
})
export class Login {
  email = '';
  password = '';
  erreur = '';

  constructor(private router: Router, private authService: AuthService) {}

  connecter(): void {
    if (!this.email || !this.password) {
      this.erreur = 'Veuillez remplir tous les champs.';
      return;
    }
    this.authService.connecter(this.email);
    this.router.navigate(['/admin']); // Redirection automatique post-login
  }

  annuler(): void {
    this.router.navigate(['/accueil']);
  }
}
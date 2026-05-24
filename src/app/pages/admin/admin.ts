import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout" style="display: flex; gap: 30px;">
      <aside class="admin-sidebar" style="width: 220px; background: #f0f0f0; padding: 15px; border-radius: 8px;">
        <h2>Administration</h2>
        <nav style="display: flex; flex-direction: column; gap: 10px;">
          <a routerLink="/admin" routerLinkActive="actif-sub" [routerLinkActiveOptions]="{exact:true}">Dashboard</a>
          <a routerLink="/admin/users" routerLinkActive="actif-sub">Utilisateurs</a>
          <a routerLink="/admin/produits" routerLinkActive="actif-sub">Produits Admin</a>
        </nav>
        <p style="margin-top: 20px; font-size: 0.85em;">Connecté en tant que : <br><strong>{{ authService.getUtilisateur() }}</strong></p>
      </aside>
      
      <main class="admin-content" style="flex: 1;">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    a { text-decoration: none; color: #333; padding: 5px; }
    .actif-sub { font-weight: bold; color: #DD0031; background: #e0e0e0; border-radius: 4px;}
  `]
})
export class Admin {
  constructor(public authService: AuthService) {}
}
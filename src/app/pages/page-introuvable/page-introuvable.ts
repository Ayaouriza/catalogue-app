import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-introuvable',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>404 - Page introuvable</h1>
    <p>L'URL demandée n'existe pas.</p>
    <a routerLink="/accueil">Retour à l'accueil</a>
  `
})
export class PageIntrouvable {}
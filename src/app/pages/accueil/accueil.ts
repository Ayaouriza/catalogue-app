import { Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
  standalone : true,
   template: ` 
    <h1>🏠 Bienvenue sur CatalogueApp !</h1> 
    <p>Navigation Angular 21 — Séance 4</p> 
  ` 
})
export class Accueil {}

import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../produit.service';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './produits.html'
})
export class Produits implements OnInit {
  produits: Produit[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.produits = this.produitService.getAll();
  }
}
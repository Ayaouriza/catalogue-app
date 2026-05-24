import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../produit.service';

@Component({
  selector: 'app-detail-produit',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './detail-produit.html'
})
export class DetailProduit implements OnInit {
  id: string = '';
  produit: Produit | undefined;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    // Récupération de l'ID depuis l'URL courante
    this.id = this.route.snapshot.params['id'];
    // Le '+' force le passage de string vers un format numérique
    this.produit = this.produitService.getById(+this.id);
  }
}
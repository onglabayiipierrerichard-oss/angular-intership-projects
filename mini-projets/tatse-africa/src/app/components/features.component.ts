import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

interface Atout {
  icone: string;
  titre: string;
  texte: string;
  image: string;
  alt: string;
}

/** Section « Nos atouts » : 3 cartes Material. */
@Component({
  selector: 'app-features',
  imports: [MatCardModule, MatIconModule],
  template: `
    <section class="band" id="atouts" aria-labelledby="atouts-titre">
      <h2 id="atouts-titre" class="band-title">Pourquoi Tatse Africa ?</h2>
      <div class="card-grid">
        @for (a of atouts; track a.titre) {
          <mat-card appearance="outlined" class="feature-card">
            <img mat-card-image [src]="a.image" [alt]="a.alt" width="400" height="300" loading="lazy" decoding="async" />
            <mat-card-header>
              <mat-icon mat-card-avatar aria-hidden="true">{{ a.icone }}</mat-icon>
              <mat-card-title>{{ a.titre }}</mat-card-title>
            </mat-card-header>
            <mat-card-content>{{ a.texte }}</mat-card-content>
          </mat-card>
        }
      </div>
    </section>
  `,
})
export class FeaturesComponent {
  readonly atouts: Atout[] = [
    {
      icone: 'local_fire_department',
      titre: 'Saveurs authentiques',
      texte: 'Ndolé, egusi, pepper soup : des recettes africaines préparées avec des ingrédients de qualité.',
      image: 'img/ndole.webp',
      alt: 'Assiette de ndolé fumant',
    },
    {
      icone: 'lunch_dining',
      titre: 'Fast-food généreux',
      texte: 'Burgers garnis, poulet frites et ailes BBQ pour les petites et grandes faims.',
      image: 'img/burger.webp',
      alt: 'Burger garni avec frites',
    },
    {
      icone: 'delivery_dining',
      titre: 'Commande par WhatsApp',
      texte: 'Composez votre panier, envoyez-le sur WhatsApp et recevez vos plats chauds chez vous.',
      image: 'img/jollof.webp',
      alt: 'Plat de riz jollof',
    },
  ];
}

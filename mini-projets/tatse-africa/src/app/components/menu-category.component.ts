import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Categorie, Plat } from '../models';
import { DishCardComponent } from './dish-card.component';

/** Une catégorie du menu (titre + grille de cartes). L'id sert d'ancre. */
@Component({
  selector: 'app-menu-category',
  imports: [DishCardComponent],
  template: `
    <div class="menu-category" [id]="categorie.id">
      <h2 class="category-title">
        {{ categorie.titre }}
        <span>{{ categorie.sousTitre }}</span>
      </h2>

      <div class="dish-grid">
        @for (plat of plats; track plat.id) {
          <app-dish-card [plat]="plat" (ajouter)="ajouter.emit($event)" />
        }
      </div>
    </div>
  `,
})
export class MenuCategoryComponent {
  @Input({ required: true }) categorie!: Categorie;
  @Input() plats: Plat[] = [];
  @Output() ajouter = new EventEmitter<Plat>();
}

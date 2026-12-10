import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Categorie } from '../models';

/** Boutons de filtre du menu. Émet l'id de la catégorie choisie (ou « all »). */
@Component({
  selector: 'app-filter-bar',
  template: `
    <div class="menu-filters" role="group" aria-label="Filtrer le menu">
      <button
        type="button"
        class="filter-btn"
        [class.is-active]="active === 'all'"
        [attr.aria-pressed]="active === 'all'"
        (click)="filterChange.emit('all')"
      >
        Tout
      </button>

      @for (categorie of categories; track categorie.id) {
        <button
          type="button"
          class="filter-btn"
          [class.is-active]="active === categorie.id"
          [attr.aria-pressed]="active === categorie.id"
          (click)="filterChange.emit(categorie.id)"
        >
          {{ categorie.titre }}
        </button>
      }
    </div>
  `,
})
export class FilterBarComponent {
  @Input() categories: Categorie[] = [];
  @Input() active = 'all';
  @Output() filterChange = new EventEmitter<string>();
}

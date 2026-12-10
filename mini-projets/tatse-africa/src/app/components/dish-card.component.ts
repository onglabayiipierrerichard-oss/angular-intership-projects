import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FcfaPipe } from '../fcfa.pipe';
import { Plat } from '../models';

/** Carte d'un plat. Émet le plat quand on clique sur « Commander ». */
@Component({
  selector: 'app-dish-card',
  imports: [FcfaPipe],
  template: `
    <article class="dish-card">
      @if (imageErreur()) {
        <div class="img-placeholder">Image à venir</div>
      } @else {
        <img [src]="source" [alt]="plat.alt ?? plat.nom" width="400" height="400" loading="lazy" decoding="async" (error)="imageErreur.set(true)" />
      }

      <div class="dish-info">
        <h3>{{ plat.nom }}</h3>
        <p>{{ plat.description }}</p>

        <div class="dish-bottom">
          <span class="price">{{ plat.prix | fcfa }}</span>
          <button
            type="button"
            class="card-order"
            [attr.aria-label]="'Ajouter ' + plat.nom + ' au panier'"
            (click)="ajouter.emit(plat)"
          >
            Commander
          </button>
        </div>
      </div>
    </article>
  `,
})
export class DishCardComponent {
  @Input({ required: true }) plat!: Plat;
  @Output() ajouter = new EventEmitter<Plat>();

  /** Passe à true si l'image est introuvable : on affiche un bloc de remplacement. */
  readonly imageErreur = signal(false);

  get source(): string {
    return encodeURI(this.plat.image);
  }
}

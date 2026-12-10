import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FcfaPipe } from '../fcfa.pipe';
import { LignePanier } from '../models';

/** Panier : liste des lignes, quantités, total et validation. */
@Component({
  selector: 'app-cart',
  imports: [FcfaPipe],
  template: `
    <div class="info-box" id="commande">
      <h2>Commander</h2>

      @if (lignes.length === 0) {
        <p class="cart-empty">Votre panier est vide. Ajoutez des plats depuis le menu.</p>
      } @else {
        <ul class="cart-list" aria-label="Contenu du panier">
          @for (ligne of lignes; track ligne.plat.id) {
            <li class="cart-item">
              <span class="cart-item-name">{{ ligne.plat.nom }}</span>

              <div class="cart-qty">
                <button type="button" [attr.aria-label]="'Retirer un ' + ligne.plat.nom" (click)="moins.emit(ligne.plat.id)">−</button>
                <span aria-live="polite">{{ ligne.quantite }}</span>
                <button type="button" [attr.aria-label]="'Ajouter un ' + ligne.plat.nom" (click)="plus.emit(ligne.plat.id)">+</button>
              </div>

              <span class="cart-item-price">{{ ligne.plat.prix * ligne.quantite | fcfa }}</span>
            </li>
          }
        </ul>

        <p class="cart-total">Total : <strong>{{ total | fcfa }}</strong></p>
      }

      <div class="cart-actions">
        <a
          href="#"
          class="order-button"
          [class.is-disabled]="lignes.length === 0"
          [attr.aria-disabled]="lignes.length === 0"
          (click)="valider($event)"
        >
          Commander sur WhatsApp
        </a>

        @if (lignes.length > 0) {
          <button type="button" class="link-btn" (click)="vider.emit()">Vider le panier</button>
        }
      </div>
    </div>
  `,
})
export class CartComponent {
  @Input() lignes: LignePanier[] = [];
  @Input() total = 0;

  @Output() plus = new EventEmitter<string>();
  @Output() moins = new EventEmitter<string>();
  @Output() vider = new EventEmitter<void>();
  @Output() commander = new EventEmitter<void>();

  valider(evt: Event): void {
    evt.preventDefault();
    this.commander.emit();
  }
}

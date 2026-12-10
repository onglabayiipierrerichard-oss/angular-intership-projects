import { Component, EventEmitter, Output, signal } from '@angular/core';

/** Formulaire de livraison avec validation. Émet le quartier saisi quand il est valide. */
@Component({
  selector: 'app-delivery-form',
  template: `
    <div class="info-box" id="livraison">
      <h2>Livraison</h2>
      <p>
        Nous livrons vos plats chauds, directement chez vous. Indiquez votre quartier pour
        recevoir les frais et le délai.
      </p>

      <form class="delivery-form" novalidate (submit)="soumettre($event)">
        <label for="quartier">Votre quartier</label>
        <input
          id="quartier"
          name="quartier"
          type="text"
          placeholder="Ex. Bastos, Yaoundé"
          autocomplete="off"
          [value]="quartier()"
          [attr.aria-invalid]="erreur() !== ''"
          (input)="saisir($event)"
        />
        <p class="field-error" role="alert">{{ erreur() }}</p>

        <button type="submit" class="delivery-button">Demander la livraison</button>
      </form>
    </div>
  `,
})
export class DeliveryFormComponent {
  @Output() envoyer = new EventEmitter<string>();

  readonly quartier = signal('');
  readonly erreur = signal('');

  saisir(evt: Event): void {
    this.quartier.set((evt.target as HTMLInputElement).value);
    this.erreur.set('');
  }

  soumettre(evt: Event): void {
    evt.preventDefault();

    const message = this.valider(this.quartier());
    this.erreur.set(message);

    if (!message) {
      this.envoyer.emit(this.quartier().trim());
    }
  }

  private valider(valeur: string): string {
    const quartier = valeur.trim();

    if (quartier.length === 0) return 'Indiquez votre quartier.';
    if (quartier.length < 3) return 'Le quartier doit contenir au moins 3 caractères.';
    if (!/\p{L}/u.test(quartier)) return 'Le quartier doit contenir des lettres.';
    return '';
  }
}

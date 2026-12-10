import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

/** Appel à l'action : renvoie vers le panier / la commande. */
@Component({
  selector: 'app-cta',
  imports: [MatButtonModule],
  template: `
    <section class="band cta" aria-labelledby="cta-titre">
      <h2 id="cta-titre" class="band-title">Une petite faim ?</h2>
      <p>Choisissez vos plats et envoyez votre commande en quelques secondes.</p>
      <a mat-flat-button class="cta-button" href="#commande">Commander maintenant</a>
    </section>
  `,
})
export class CtaComponent {}

import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

interface Avis {
  auteur: string;
  texte: string;
}

/**
 * Section « Avis ». Les avis ci-dessous sont des EXEMPLES FICTIFS de démonstration
 * (projet de formation) : ils sont signalés comme tels à l'écran.
 */
@Component({
  selector: 'app-testimonials',
  imports: [MatCardModule],
  template: `
    <section class="band" id="temoignages" aria-labelledby="avis-titre">
      <h2 id="avis-titre" class="band-title">Ce que disent nos clients</h2>
      <p class="band-note">Exemples fictifs, présentés à titre de démonstration.</p>
      <div class="card-grid">
        @for (a of avis; track a.auteur) {
          <mat-card appearance="outlined" class="testimonial-card">
            <mat-card-content>
              <blockquote>« {{ a.texte }} »</blockquote>
              <p class="author">{{ a.auteur }}</p>
            </mat-card-content>
          </mat-card>
        }
      </div>
    </section>
  `,
})
export class TestimonialsComponent {
  readonly avis: Avis[] = [
    { auteur: 'Client exemple 1', texte: 'Un ndolé bien relevé et une livraison rapide, exactement ce que j’attendais.' },
    { auteur: 'Client exemple 2', texte: 'Les ailes BBQ sont généreuses, et commander par WhatsApp est très simple.' },
    { auteur: 'Client exemple 3', texte: 'Le pepper soup m’a rappelé la cuisine de la maison. Je recommande.' },
  ];
}

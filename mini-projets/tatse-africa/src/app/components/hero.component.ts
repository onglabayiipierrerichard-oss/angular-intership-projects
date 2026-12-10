import { Component, Input } from '@angular/core';

/** Section d'accueil : mentions-ancres, titres, image, boutons. */
@Component({
  selector: 'app-hero',
  template: `
    <main class="landing" id="accueil">
      <div class="top-labels">
        <a href="#sale" class="label-left">SALE</a>
        <a href="#epice" class="label-center">EPICE</a>
        <a href="#fast-food" class="label-right">FAST-FOOD</a>
      </div>

      <h1 class="main-title">{{ titre }}</h1>

      <div class="outline-title">{{ sousTitre }}</div>

      <div class="bouillon-image">
        <img [src]="image" [alt]="imageAlt" width="401" height="335" fetchpriority="high" />
      </div>

      <section class="description">
        <h2>Combo Specials<br />Promotions</h2>
        <h3>Bienvenue chez Tatse Africa</h3>
        <p>
          Chez Tatse Africa, nous croyons que chaque bouchée doit être une expérience
          gourmande. Des burgers généreusement garnis, des ingrédients de qualité et des
          saveurs irrésistibles, préparés avec passion.
        </p>
      </section>

      <div class="hero-buttons">
        <a href="#commande" class="order-button">Commander</a>
        <a href="#livraison" class="delivery-button">Livraison</a>
      </div>

      <p class="bottom-text">
        Le plaisir des saveurs généreuses, des ingrédients de qualité et de la satisfaction
        de nos clients.
      </p>
    </main>
  `,
})
export class HeroComponent {
  @Input() titre = 'TASTE FOOD';
  @Input() sousTitre = 'RESTAURANT';
  @Input() image = 'img/soupe-tripes.webp';
  @Input() imageAlt = 'Bouillon de tripes fumant';
}

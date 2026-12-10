import { Component, HostListener, OnInit, computed, effect, inject, signal } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { FeaturesComponent } from './components/features.component';
import { TestimonialsComponent } from './components/testimonials.component';
import { CtaComponent } from './components/cta.component';
import { ContactFormComponent } from './components/contact-form.component';
import { ThemeService } from './theme.service';
import { CartComponent } from './components/cart.component';
import { DeliveryFormComponent } from './components/delivery-form.component';
import { FilterBarComponent } from './components/filter-bar.component';
import { FooterComponent } from './components/footer.component';
import { HeroComponent } from './components/hero.component';
import { MenuCategoryComponent } from './components/menu-category.component';
import { ToastComponent } from './components/toast.component';
import { LignePanier, Plat } from './models';
import { MenuService } from './menu.service';
import { FcfaPipe } from './fcfa.pipe';
import { CART_KEY, WHATSAPP } from './config';


@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HeroComponent,
    FeaturesComponent,
    TestimonialsComponent,
    CtaComponent,
    ContactFormComponent,
    FilterBarComponent,
    MenuCategoryComponent,
    CartComponent,
    DeliveryFormComponent,
    FooterComponent,
    ToastComponent,
  ],
  template: `
    <app-header />
    <app-hero />

    <section class="menu" id="menu">
      <app-filter-bar
        [categories]="categories()"
        [active]="filtre()"
        (filterChange)="filtre.set($event)"
      />

      @if (loading()) {
        <p class="menu-status">Chargement du menu…</p>
      }

      @if (error(); as message) {
        <div class="menu-error" role="alert">
          <p>{{ message }}</p>
          <button type="button" class="card-order" (click)="recharger()">Réessayer</button>
        </div>
      }

      @for (categorie of categoriesVisibles(); track categorie.id) {
        <app-menu-category
          [categorie]="categorie"
          [plats]="platsParCategorie()[categorie.id] ?? []"
          (ajouter)="ajouter($event)"
        />
      }
    </section>

    <app-features />
    <app-testimonials />
    <app-cta />

    <section class="info-section">
      <app-cart
        [lignes]="lignes()"
        [total]="total()"
        (plus)="changerQuantite($event, 1)"
        (moins)="changerQuantite($event, -1)"
        (vider)="viderPanier()"
        (commander)="commander()"
      />
      <app-delivery-form (envoyer)="demanderLivraison($event)" />
    </section>

    <app-contact-form />

    <a href="#commande" class="cart-fab" [class.has-items]="nombre() > 0" aria-label="Voir le panier">
      <span aria-hidden="true">🛒</span>
      <span>{{ nombre() }}</span>
    </a>

    <app-toast [message]="toast()" />
    <app-footer />
  `,
})
export class AppComponent implements OnInit {
  private readonly menu = inject(MenuService);
  // Instancié ici pour que le thème enregistré soit appliqué dès le démarrage
  private readonly theme = inject(ThemeService);
  private readonly fcfa = new FcfaPipe();
  private toastTimer?: ReturnType<typeof setTimeout>;

  /* ---------- État (signals) ---------- */

  readonly categories = this.menu.categories;
  readonly plats = this.menu.plats;
  readonly loading = this.menu.loading;
  readonly error = this.menu.error;

  readonly filtre = signal('all');
  readonly panier = signal<Record<string, number>>(this.lireStockage());
  readonly toast = signal('');

  /* ---------- État dérivé (computed) ---------- */

  readonly categoriesVisibles = computed(() =>
    this.categories().filter((c) => this.filtre() === 'all' || c.id === this.filtre()),
  );

  readonly platsParCategorie = computed(() => {
    const groupes: Partial<Record<string, Plat[]>> = {};
    for (const plat of this.plats()) {
      (groupes[plat.categorie] ??= []).push(plat);
    }
    return groupes;
  });

  readonly lignes = computed<LignePanier[]>(() => {
    const panier = this.panier();
    return this.plats()
      .filter((plat) => (panier[plat.id] ?? 0) > 0)
      .map((plat) => ({ plat, quantite: panier[plat.id] }));
  });

  readonly total = computed(() =>
    this.lignes().reduce((somme, { plat, quantite }) => somme + plat.prix * quantite, 0),
  );

  readonly nombre = computed(() =>
    this.lignes().reduce((somme, { quantite }) => somme + quantite, 0),
  );

  constructor() {
    // Sauvegarde automatique du panier à chaque changement
    effect(() => {
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(this.panier()));
      } catch (err) {
        console.warn('Impossible de sauvegarder le panier :', err);
      }
    });
  }

  ngOnInit(): void {
    this.menu.charger();
  }

  recharger(): void {
    this.menu.charger();
  }

  /* ---------- Actions du panier ---------- */

  ajouter(plat: Plat): void {
    this.panier.update((p) => ({ ...p, [plat.id]: (p[plat.id] ?? 0) + 1 }));
    this.afficherToast(`${plat.nom} ajouté au panier`);
  }

  changerQuantite(id: string, delta: number): void {
    this.panier.update((p) => {
      const quantite = (p[id] ?? 0) + delta;
      const { [id]: _retire, ...reste } = p;
      return quantite > 0 ? { ...reste, [id]: quantite } : reste;
    });
  }

  viderPanier(): void {
    this.panier.set({});
  }

  /* ---------- WhatsApp ---------- */

  commander(): void {
    if (this.lignes().length === 0) {
      this.afficherToast("Votre panier est vide : choisissez un plat d'abord.");
      return;
    }
    this.ouvrirWhatsApp(this.messageCommande());
  }

  demanderLivraison(quartier: string): void {
    const commande = this.lignes().length > 0 ? `\n\n${this.messageCommande()}` : '';
    this.ouvrirWhatsApp(`Bonjour Tatse Africa, je souhaite me faire livrer. Quartier : ${quartier}.${commande}`);
  }

  private messageCommande(): string {
    const detail = this.lignes()
      .map(({ plat, quantite }) => `- ${quantite} x ${plat.nom} (${this.fcfa.transform(plat.prix * quantite)})`)
      .join('\n');

    return `Bonjour Tatse Africa, je souhaite commander :\n${detail}\nTotal : ${this.fcfa.transform(this.total())}`;
  }

  private ouvrirWhatsApp(message: string): void {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  }

  /* ---------- Divers ---------- */

  /** Les ancres SALE / EPICE / FAST-FOOD doivent marcher même si un filtre est actif. */
  @HostListener('window:hashchange')
  surAncre(): void {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!this.categories().some((c) => c.id === id)) return;

    if (this.filtre() !== 'all') this.filtre.set('all');
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));
  }

  private afficherToast(message: string): void {
    this.toast.set(message);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(''), 2200);
  }

  private lireStockage(): Record<string, number> {
    try {
      const brut = localStorage.getItem(CART_KEY);
      if (!brut) return {};

      const donnees: unknown = JSON.parse(brut);
      if (typeof donnees !== 'object' || donnees === null || Array.isArray(donnees)) return {};

      return Object.fromEntries(
        Object.entries(donnees).filter(([, q]) => Number.isInteger(q) && (q as number) > 0),
      ) as Record<string, number>;
    } catch {
      return {};
    }
  }
}

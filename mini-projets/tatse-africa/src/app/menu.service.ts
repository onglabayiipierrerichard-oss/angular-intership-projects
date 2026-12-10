import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Categorie, MenuData, Plat } from './models';

/** Charge le menu depuis data/menu.json et expose son état via des signals. */
@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly http = inject(HttpClient);

  readonly categories = signal<Categorie[]>([]);
  readonly plats = signal<Plat[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  charger(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<MenuData>('data/menu.json').subscribe({
      next: (data) => {
        this.loading.set(false);

        if (!this.estValide(data)) {
          this.error.set('Le fichier du menu est invalide.');
          return;
        }
        this.categories.set(data.categories);
        this.plats.set(data.plats);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.error.set(this.messageErreur(err));
      },
    });
  }

  private estValide(data: MenuData | null): data is MenuData {
    return (
      !!data &&
      Array.isArray(data.categories) &&
      Array.isArray(data.plats) &&
      data.plats.every((p) => !!p.id && !!p.nom && Number.isFinite(p.prix))
    );
  }

  private messageErreur(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return 'Impossible de joindre le menu. Vérifiez votre connexion.';
    }
    if (err.status === 200) {
      return 'Le fichier du menu est illisible (JSON invalide).';
    }
    return `Le menu n'a pas pu être chargé (erreur HTTP ${err.status}).`;
  }
}

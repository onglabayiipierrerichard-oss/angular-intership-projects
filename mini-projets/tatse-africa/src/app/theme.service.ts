import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'dark' | 'light';
const THEME_KEY = 'tatse-theme';

/** Thème clair / sombre. Sombre par défaut (le look d'origine de Tatse Africa). */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.lire());

  constructor() {
    // Applique le thème sur <html data-theme="..."> et le mémorise
    effect(() => {
      const theme = this.theme();
      document.documentElement.dataset['theme'] = theme;
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch {
        /* stockage indisponible : on ignore */
      }
    });
  }

  basculer(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  private lire(): Theme {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }
}

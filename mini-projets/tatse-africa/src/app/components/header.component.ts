import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ThemeService } from '../theme.service';

/** Barre de navigation fixe (Material Toolbar) avec le bouton de changement de thème. */
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar class="site-header" role="banner">
      <a class="brand" href="#accueil" aria-label="Tatse Africa, retour à l'accueil">Tatse Africa</a>

      <nav class="site-nav" aria-label="Navigation principale">
        <a mat-button href="#menu">Menu</a>
        <a mat-button href="#atouts">Atouts</a>
        <a mat-button href="#temoignages">Avis</a>
        <a mat-button href="#contact">Contact</a>
      </nav>

      <button
        mat-icon-button
        type="button"
        class="theme-toggle"
        (click)="theme.basculer()"
        [attr.aria-label]="theme.theme() === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'"
      >
        <mat-icon aria-hidden="true">{{ theme.theme() === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
      </button>
    </mat-toolbar>
  `,
})
export class HeaderComponent {
  readonly theme = inject(ThemeService);
}

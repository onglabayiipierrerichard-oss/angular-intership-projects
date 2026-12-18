import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { OffersService } from '../../offers/offers.service';
import { OfferDetail } from '../../api/generated/models/offer-detail';
import { ApplicationsService } from '../applications.service';
import { CV_MAX_SIZE_BYTES, cvFileValidator } from './cv-file.validator';

export const COVER_LETTER_MIN_LENGTH = 50;
export const COVER_LETTER_MAX_LENGTH = 3000;

@Component({
  selector: 'app-application-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './application-form.html',
  styleUrl: './application-form.scss'
})
export class ApplicationFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly offersService = inject(OffersService);
  private readonly applicationsService = inject(ApplicationsService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly coverLetterMin = COVER_LETTER_MIN_LENGTH;
  protected readonly coverLetterMax = COVER_LETTER_MAX_LENGTH;
  protected readonly cvMaxSizeMb = CV_MAX_SIZE_BYTES / (1024 * 1024);

  readonly offer = signal<OfferDetail | null>(null);
  readonly loadingOffer = signal(true);
  readonly offerError = signal('');

  /** Vrai pendant l'envoi : désactive le bouton (anti double-envoi). */
  readonly submitting = signal(false);

  readonly form = new FormGroup({
    coverLetter: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(COVER_LETTER_MIN_LENGTH),
        Validators.maxLength(COVER_LETTER_MAX_LENGTH)
      ]
    }),
    cv: new FormControl<File | null>(null, { validators: [cvFileValidator] })
  });

  protected offerId = '';

  ngOnInit(): void {
    this.offerId = this.route.snapshot.paramMap.get('id') ?? '';

    if (!this.offerId) {
      this.offerError.set('Identifiant de l’offre introuvable.');
      this.loadingOffer.set(false);
      return;
    }

    this.offersService
      .getOfferById(this.offerId)
      .then((offer) => this.offer.set(offer))
      .catch((error: unknown) => {
        console.error('Erreur lors du chargement de l’offre :', error);
        this.offerError.set('Impossible de charger cette offre.');
      })
      .finally(() => this.loadingOffer.set(false));
  }

  /** Mémorise le fichier choisi dans le formulaire. */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.item(0) ?? null;

    this.form.controls.cv.setValue(file);
    this.form.controls.cv.markAsTouched();
  }

  async submit(): Promise<void> {
    if (this.submitting()) {
      return;
    }

    if (this.form.invalid) {
      // Affiche toutes les erreurs in-line et empêche l'envoi (AC4).
      this.form.markAllAsTouched();
      return;
    }

    const { coverLetter, cv } = this.form.getRawValue();
    this.submitting.set(true);

    try {
      await this.applicationsService.createApplication({
        offerId: this.offerId,
        coverLetter,
        cv: cv as File
      });

      this.snackBar.open('Candidature envoyée avec succès.', 'Fermer', { duration: 5000 });
      await this.router.navigate(['/applications']);
    } catch (error: unknown) {
      this.snackBar.open(this.toErrorMessage(error), 'Fermer', { duration: 7000 });
    } finally {
      this.submitting.set(false);
    }
  }

  private toErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 400:
          return 'Candidature invalide : vérifiez vos informations et votre CV.';
        case 404:
          return 'Cette offre n’existe plus.';
        case 409:
          return 'Vous avez déjà postulé à cette offre.';
      }
    }
    return 'Impossible d’envoyer votre candidature. Veuillez réessayer.';
  }
}

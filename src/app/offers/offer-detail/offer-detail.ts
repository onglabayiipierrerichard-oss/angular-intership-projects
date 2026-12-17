
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { OffersService } from '../offers.service';
import { OfferDetail } from '../../api/generated/models/offer-detail';

@Component({
  selector: 'app-offer-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './offer-detail.html',
  styleUrl: './offer-detail.scss'
})
export class OfferDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly offersService = inject(OffersService);

  offer: OfferDetail | null = null;
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage = 'Identifiant de l’offre introuvable.';
      this.loading = false;
      return;
    }

    this.offersService.getOfferById(id)
      .then((response) => {
        this.offer = response;
      })
      .catch((error: unknown) => {
        console.error('Erreur lors du chargement du détail :', error);
        this.errorMessage = 'Impossible de récupérer les détails de cette offre.';
      })
      .finally(() => {
        this.loading = false;
      });
  }
}

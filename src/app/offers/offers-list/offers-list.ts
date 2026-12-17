
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { OffersService } from '../offers.service';
import { OfferSummary } from '../../api/generated/models/offer-summary';
import { EmploymentType } from '../../api/generated/models/employment-type';

@Component({
  selector: 'app-offers-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './offers-list.html',
  styleUrl: './offers-list.scss'
})
export class OffersListComponent implements OnInit {
  private readonly offersService = inject(OffersService);

  allOffers: OfferSummary[] = [];
  offers: OfferSummary[] = [];

  searchKeyword = '';
  selectedCity = '';
  selectedEmploymentType: EmploymentType | '' = '';

  cities: string[] = [];
  employmentTypes: EmploymentType[] = [];

  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadOffers();
  }

  loadOffers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.offersService.getOffers()
      .then((response) => {
        this.allOffers = response.items ?? [];

        this.cities = [
          ...new Set(
            this.allOffers
              .map(offer => offer.city)
              .filter((city): city is string => !!city)
          )
        ];

        this.employmentTypes = [
          ...new Set(
            this.allOffers
              .map(offer => offer.employmentType)
              .filter((type): type is EmploymentType => !!type)
          )
        ];

        this.applyFilters();
      })
      .catch((error: unknown) => {
        console.error('Erreur lors du chargement des offres :', error);
        this.errorMessage =
          'Impossible de charger les offres. Veuillez réessayer.';
      })
      .finally(() => {
        this.loading = false;
      });
  }

  private normalizeText(value: string | undefined): string {
  return (value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  }


  
applyFilters(): void {
  const keyword = this.normalizeText(this.searchKeyword);

  this.offers = this.allOffers.filter((offer) => {
    const searchableText = this.normalizeText(
      `${offer.title ?? ''} ${offer.companyName ?? ''} ${offer.city ?? ''}`
    );

    const matchesKeyword =
      !keyword || searchableText.includes(keyword);

    const matchesCity =
      !this.selectedCity ||
      offer.city === this.selectedCity;

    const matchesEmploymentType =
      !this.selectedEmploymentType ||
      offer.employmentType === this.selectedEmploymentType;

    return (
      matchesKeyword &&
      matchesCity &&
      matchesEmploymentType
    );
  });
}


  resetFilters(): void {
    this.searchKeyword = '';
    this.selectedCity = '';
    this.selectedEmploymentType = '';

    this.applyFilters();
  }
}

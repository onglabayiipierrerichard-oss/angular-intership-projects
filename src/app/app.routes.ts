
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'offers/:id',
    loadComponent: () =>
      import('./offers/offer-detail/offer-detail')
        .then((m) => m.OfferDetailComponent)
  },
  {
    path: '',
    loadComponent: () =>
      import('./offers/offers-list/offers-list')
        .then((m) => m.OffersListComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

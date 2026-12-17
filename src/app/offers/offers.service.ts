import { Injectable, inject } from '@angular/core';

import { Api } from '../api/generated/api';
import {
  getOffers,
  getOfferById,
  GetOffers$Params,
} from '../api/generated/functions';

import { OfferListResponse } from '../api/generated/models/offer-list-response';
import { OfferDetail } from '../api/generated/models/offer-detail';

@Injectable({
  providedIn: 'root',
})
export class OffersService {
  private readonly api = inject(Api);

  /**
   * Récupère la liste des offres avec les filtres éventuels.
   */
  getOffers(params?: GetOffers$Params): Promise<OfferListResponse> {
    return this.api.invoke(getOffers, params);
  }

  /**
   * Récupère les informations détaillées d'une offre.
   */
  getOfferById(id: string): Promise<OfferDetail> {
    return this.api.invoke(getOfferById, { id });
  }
}

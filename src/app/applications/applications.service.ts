import { Injectable, inject } from '@angular/core';

import { Api } from '../api/generated/api';
import { createApplication, getMyApplications } from '../api/generated/functions';

import { Application } from '../api/generated/models/application';
import { ApplicationListResponse } from '../api/generated/models/application-list-response';
import { CreateApplicationRequest } from '../api/generated/models/create-application-request';

/**
 * Accès aux candidatures via le client généré depuis le contrat OpenAPI.
 * Aucun appel HTTP n'est écrit à la main ici.
 */
@Injectable({
  providedIn: 'root',
})
export class ApplicationsService {
  private readonly api = inject(Api);

  /**
   * Envoie une candidature (multipart : offerId, coverLetter, cv).
   */
  createApplication(body: CreateApplicationRequest): Promise<Application> {
    return this.api.invoke(createApplication, { body });
  }

  /**
   * Récupère les candidatures du candidat avec leur statut.
   */
  getMyApplications(): Promise<ApplicationListResponse> {
    return this.api.invoke(getMyApplications);
  }
}

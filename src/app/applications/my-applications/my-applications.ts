import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { ApplicationsService } from '../applications.service';
import { Application } from '../../api/generated/models/application';
import { ApplicationStatus } from '../../api/generated/models/application-status';

/** Libellé affiché pour chaque statut du contrat. */
export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  submitted: 'Envoyée',
  in_review: 'En cours d’examen',
  interview: 'Entretien',
  accepted: 'Acceptée',
  rejected: 'Refusée'
};

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './my-applications.html',
  styleUrl: './my-applications.scss'
})
export class MyApplicationsComponent implements OnInit {
  private readonly applicationsService = inject(ApplicationsService);

  readonly applications = signal<Application[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.applicationsService
      .getMyApplications()
      .then((response) => this.applications.set(response.items ?? []))
      .catch((error: unknown) => {
        console.error('Erreur lors du chargement des candidatures :', error);
        this.errorMessage.set('Impossible de charger vos candidatures. Veuillez réessayer.');
      })
      .finally(() => this.loading.set(false));
  }

  statusLabel(status: ApplicationStatus): string {
    return STATUS_LABELS[status] ?? status;
  }
}

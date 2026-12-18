import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MyApplicationsComponent } from './my-applications';
import { ApplicationsService } from '../applications.service';
import { ApplicationListResponse } from '../../api/generated/models/application-list-response';

const RESPONSE: ApplicationListResponse = {
  items: [
    {
      id: 'app-001',
      offerId: 'offer-001',
      offerTitle: 'Développeur Frontend Angular',
      companyName: 'Formuloo',
      status: 'submitted',
      submittedAt: '2026-12-18T08:30:00Z',
      cvFileName: 'cv-pierre.pdf'
    },
    {
      id: 'app-002',
      offerId: 'offer-002',
      offerTitle: 'Développeur Backend Node.js',
      companyName: 'Tech Africa',
      status: 'interview',
      submittedAt: '2026-12-15T14:10:00Z'
    }
  ]
};

describe('MyApplicationsComponent', () => {
  let fixture: ComponentFixture<MyApplicationsComponent>;
  let service: jasmine.SpyObj<ApplicationsService>;

  async function setup(): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [MyApplicationsComponent],
      providers: [provideRouter([]), { provide: ApplicationsService, useValue: service }]
    }).compileComponents();

    fixture = TestBed.createComponent(MyApplicationsComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function el(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(() => {
    service = jasmine.createSpyObj('ApplicationsService', ['getMyApplications']);
  });

  it('affiche l’état de chargement tant que la requête est en cours', async () => {
    service.getMyApplications.and.returnValue(new Promise(() => undefined));
    await TestBed.configureTestingModule({
      imports: [MyApplicationsComponent],
      providers: [provideRouter([]), { provide: ApplicationsService, useValue: service }]
    }).compileComponents();

    fixture = TestBed.createComponent(MyApplicationsComponent);
    fixture.detectChanges();

    expect(el().textContent).toContain('Chargement de vos candidatures');
  });

  // AC3
  it('affiche les candidatures et leurs statuts', async () => {
    service.getMyApplications.and.resolveTo(RESPONSE);
    await setup();

    const items = el().querySelectorAll('.application-item');
    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain('Développeur Frontend Angular');
    expect(items[0].textContent).toContain('Formuloo');
    expect(items[0].textContent).toContain('Envoyée');
    expect(items[0].textContent).toContain('cv-pierre.pdf');
    expect(items[1].textContent).toContain('Entretien');
  });

  it('affiche un état vide sans candidature', async () => {
    service.getMyApplications.and.resolveTo({ items: [] });
    await setup();

    expect(el().textContent).toContain('Aucune candidature pour le moment');
    expect(el().querySelectorAll('.application-item').length).toBe(0);
  });

  it('affiche une erreur avec un bouton Réessayer qui relance le chargement', async () => {
    service.getMyApplications.and.rejectWith(new Error('network'));
    spyOn(console, 'error');
    await setup();

    expect(el().textContent).toContain('Impossible de charger vos candidatures');

    service.getMyApplications.and.resolveTo(RESPONSE);
    (el().querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(el().querySelectorAll('.application-item').length).toBe(2);
  });
});

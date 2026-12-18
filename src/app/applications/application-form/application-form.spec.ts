import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router, provideRouter } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

import { ApplicationFormComponent } from './application-form';
import { CV_MAX_SIZE_BYTES, cvFileValidator } from './cv-file.validator';
import { ApplicationsService } from '../applications.service';
import { OffersService } from '../../offers/offers.service';
import { Application } from '../../api/generated/models/application';
import { OfferDetail } from '../../api/generated/models/offer-detail';
import { FormControl } from '@angular/forms';

const OFFER: OfferDetail = {
  id: 'offer-001',
  title: 'Développeur Frontend Angular',
  companyName: 'Formuloo',
  city: 'Douala',
  description: 'Description'
};

const CREATED: Application = {
  id: 'app-001',
  offerId: 'offer-001',
  offerTitle: OFFER.title,
  companyName: OFFER.companyName,
  status: 'submitted',
  submittedAt: '2026-12-18T08:30:00Z'
};

const VALID_LETTER = 'a'.repeat(60);

function makeFile(name = 'cv.pdf', size = 1024): File {
  return new File([new Uint8Array(size)], name, { type: 'application/pdf' });
}

describe('cvFileValidator', () => {
  it('exige un fichier', () => {
    expect(cvFileValidator(new FormControl(null))).toEqual({ required: true });
  });

  it('refuse une extension non autorisée', () => {
    expect(cvFileValidator(new FormControl(makeFile('cv.exe')))).toEqual({ cvType: true });
  });

  it('refuse un fichier trop volumineux', () => {
    const big = makeFile('cv.pdf', CV_MAX_SIZE_BYTES + 1);
    expect(cvFileValidator(new FormControl(big))).toEqual({ cvSize: true });
  });

  it('accepte pdf, doc et docx (casse ignorée)', () => {
    for (const name of ['cv.pdf', 'cv.DOC', 'cv.docx']) {
      expect(cvFileValidator(new FormControl(makeFile(name)))).toBeNull();
    }
  });
});

describe('ApplicationFormComponent', () => {
  let fixture: ComponentFixture<ApplicationFormComponent>;
  let component: ApplicationFormComponent;
  let applications: jasmine.SpyObj<ApplicationsService>;
  let offers: jasmine.SpyObj<OffersService>;
  let snackBar: jasmine.SpyObj<MatSnackBar>;
  let navigateSpy: jasmine.Spy;

  async function setup(): Promise<void> {
    applications = jasmine.createSpyObj('ApplicationsService', ['createApplication']);
    offers = jasmine.createSpyObj('OffersService', ['getOfferById']);
    offers.getOfferById.and.resolveTo(OFFER);
    snackBar = jasmine.createSpyObj('MatSnackBar', ['open']);

    await TestBed.configureTestingModule({
      imports: [ApplicationFormComponent],
      providers: [
        provideRouter([]),
        { provide: ApplicationsService, useValue: applications },
        { provide: OffersService, useValue: offers },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => 'offer-001' } } } }
      ]
    })
      // MatSnackBar est fourni au niveau du composant : on remplace donc aussi ce provider.
      .overrideComponent(ApplicationFormComponent, {
        add: { providers: [{ provide: MatSnackBar, useValue: snackBar }] }
      })
      .compileComponents();

    navigateSpy = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    fixture = TestBed.createComponent(ApplicationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function el(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  function submitButton(): HTMLButtonElement {
    return el().querySelector('button[type="submit"]') as HTMLButtonElement;
  }

  function fillValidForm(): void {
    component.form.controls.coverLetter.setValue(VALID_LETTER);
    component.form.controls.cv.setValue(makeFile());
  }

  beforeEach(setup);

  // AC1
  it('affiche le formulaire (lettre + CV) pour l’offre', () => {
    expect(el().querySelector('h1')?.textContent).toContain(OFFER.title);
    expect(el().querySelector('textarea')).not.toBeNull();
    expect(el().querySelector('input[type="file"]')).not.toBeNull();
    expect(offers.getOfferById).toHaveBeenCalledWith('offer-001');
  });

  // AC4
  it('empêche l’envoi et affiche les erreurs in-line si des champs manquent', async () => {
    await component.submit();
    fixture.detectChanges();

    expect(applications.createApplication).not.toHaveBeenCalled();
    expect(el().textContent).toContain('La lettre de motivation est obligatoire.');
    expect(el().textContent).toContain('Le CV est obligatoire.');
  });

  it('signale une lettre trop courte', async () => {
    component.form.controls.coverLetter.setValue('trop court');
    component.form.controls.cv.setValue(makeFile());

    await component.submit();
    fixture.detectChanges();

    expect(applications.createApplication).not.toHaveBeenCalled();
    expect(el().textContent).toContain('au moins 50 caractères');
  });

  it('signale un CV au mauvais format', async () => {
    component.form.controls.coverLetter.setValue(VALID_LETTER);
    component.form.controls.cv.setValue(makeFile('cv.exe'));

    await component.submit();
    fixture.detectChanges();

    expect(applications.createApplication).not.toHaveBeenCalled();
    expect(el().textContent).toContain('Format non accepté');
  });

  // AC2
  it('envoie offerId, lettre et CV via le client généré (multipart)', async () => {
    applications.createApplication.and.resolveTo(CREATED);
    const cv = makeFile('mon-cv.pdf');
    component.form.controls.coverLetter.setValue(VALID_LETTER);
    component.form.controls.cv.setValue(cv);

    await component.submit();

    expect(applications.createApplication).toHaveBeenCalledOnceWith({
      offerId: 'offer-001',
      coverLetter: VALID_LETTER,
      cv
    });
  });

  it('affiche un snackbar de succès puis redirige vers le dashboard', async () => {
    applications.createApplication.and.resolveTo(CREATED);
    fillValidForm();

    await component.submit();

    expect(snackBar.open).toHaveBeenCalledWith(
      'Candidature envoyée avec succès.',
      'Fermer',
      jasmine.anything()
    );
    expect(navigateSpy).toHaveBeenCalledWith(['/applications']);
  });

  it('affiche un message adapté en cas de doublon (409)', async () => {
    applications.createApplication.and.rejectWith(new HttpErrorResponse({ status: 409 }));
    fillValidForm();

    await component.submit();

    expect(snackBar.open).toHaveBeenCalledWith(
      'Vous avez déjà postulé à cette offre.',
      'Fermer',
      jasmine.anything()
    );
    expect(navigateSpy).not.toHaveBeenCalled();
    expect(component.submitting()).toBeFalse();
  });

  it('affiche un message générique pour les autres erreurs', async () => {
    applications.createApplication.and.rejectWith(new HttpErrorResponse({ status: 500 }));
    fillValidForm();

    await component.submit();

    expect(snackBar.open).toHaveBeenCalledWith(
      'Impossible d’envoyer votre candidature. Veuillez réessayer.',
      'Fermer',
      jasmine.anything()
    );
  });

  // Anti double-envoi
  it('désactive le bouton pendant l’envoi et ignore un second clic', async () => {
    let resolveRequest!: (value: Application) => void;
    applications.createApplication.and.returnValue(
      new Promise<Application>((resolve) => (resolveRequest = resolve))
    );
    fillValidForm();

    const first = component.submit();
    fixture.detectChanges();

    expect(component.submitting()).toBeTrue();
    expect(submitButton().disabled).toBeTrue();

    await component.submit(); // second envoi pendant le premier
    expect(applications.createApplication).toHaveBeenCalledTimes(1);

    resolveRequest(CREATED);
    await first;
    fixture.detectChanges();

    expect(component.submitting()).toBeFalse();
    expect(submitButton().disabled).toBeFalse();
  });
});

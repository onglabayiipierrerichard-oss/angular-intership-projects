import { Component, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';

/** Formulaire de contact en Reactive Forms (Material Form Field + Snackbar). */
@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <section class="band" id="contact" aria-labelledby="contact-titre">
      <h2 id="contact-titre" class="band-title">Contactez-nous</h2>

      <form class="contact-form" [formGroup]="form" (ngSubmit)="envoyer()" novalidate>
        <mat-form-field appearance="outline">
          <mat-label>Nom</mat-label>
          <input matInput formControlName="nom" autocomplete="name" />
          @if (form.controls.nom.hasError('required')) {
            <mat-error>Le nom est obligatoire.</mat-error>
          } @else if (form.controls.nom.hasError('minlength')) {
            <mat-error>Au moins 2 caractères.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>E-mail</mat-label>
          <input matInput type="email" formControlName="email" autocomplete="email" />
          @if (form.controls.email.hasError('required')) {
            <mat-error>L'e-mail est obligatoire.</mat-error>
          } @else if (form.controls.email.hasError('email')) {
            <mat-error>Format d'e-mail invalide.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Message</mat-label>
          <textarea matInput rows="4" formControlName="message"></textarea>
          @if (form.controls.message.hasError('required')) {
            <mat-error>Le message est obligatoire.</mat-error>
          } @else if (form.controls.message.hasError('minlength')) {
            <mat-error>Au moins 10 caractères.</mat-error>
          } @else if (form.controls.message.hasError('maxlength')) {
            <mat-error>500 caractères maximum.</mat-error>
          }
        </mat-form-field>

        <button mat-flat-button type="submit">Envoyer le message</button>
      </form>
    </section>
  `,
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly snackBar = inject(MatSnackBar);

  @ViewChild(FormGroupDirective) private directive?: FormGroupDirective;

  readonly form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
  });

  envoyer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // affiche toutes les erreurs d'un coup
      return;
    }
    // Pas de back-end dans ce projet : on confirme l'envoi à l'écran.
    this.snackBar.open('Message envoyé. Merci !', 'Fermer', { duration: 4000 });
    this.directive?.resetForm();
  }
}

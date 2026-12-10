import { Pipe, PipeTransform } from '@angular/core';

/** Affiche un montant au format « 3 500 FCFA ». */
@Pipe({ name: 'fcfa' })
export class FcfaPipe implements PipeTransform {
  private readonly format = new Intl.NumberFormat('fr-FR');

  transform(montant: number): string {
    return `${this.format.format(montant)} FCFA`;
  }
}

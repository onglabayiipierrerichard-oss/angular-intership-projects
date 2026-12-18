import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Taille maximale du CV, alignée sur la description du contrat (5 Mo). */
export const CV_MAX_SIZE_BYTES = 5 * 1024 * 1024;

/** Extensions acceptées, alignées sur la description du contrat. */
export const CV_ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx'];

/**
 * Valide le CV joint : fichier obligatoire, extension PDF/DOC/DOCX, taille <= 5 Mo.
 * Erreurs possibles : `required`, `cvType`, `cvSize`.
 */
export function cvFileValidator(control: AbstractControl): ValidationErrors | null {
  const file = control.value as File | null;

  if (!file) {
    return { required: true };
  }

  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!CV_ALLOWED_EXTENSIONS.includes(extension)) {
    return { cvType: true };
  }

  if (file.size > CV_MAX_SIZE_BYTES) {
    return { cvSize: true };
  }

  return null;
}

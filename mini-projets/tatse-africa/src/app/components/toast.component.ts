import { Component, Input } from '@angular/core';

/** Petit message temporaire en bas de l'écran. */
@Component({
  selector: 'app-toast',
  template: `<div class="toast" [class.is-visible]="message !== ''" role="status" aria-live="polite">{{ message }}</div>`,
})
export class ToastComponent {
  @Input() message = '';
}

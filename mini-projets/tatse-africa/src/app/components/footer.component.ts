import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `<footer class="footer">&copy; {{ nom }} : le plaisir des saveurs généreuses.</footer>`,
})
export class FooterComponent {
  @Input() nom = 'Tatse Africa';
}

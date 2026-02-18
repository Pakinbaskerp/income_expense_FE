import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

declare const bootstrap: any;

@Component({
  selector: 'app-app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive,],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.css',
})
export class AppShellComponent {
  closeSidebar(): void {
    const el = document.getElementById('sidebar');
    if (!el) return;

    const instance = bootstrap.Offcanvas.getInstance(el) || new bootstrap.Offcanvas(el);
    instance.hide();
  }
}

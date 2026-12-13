import { Component } from '@angular/core';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  isDark = false;
  constructor() {
    defineCustomElements(window);
    this.isDark = (localStorage.getItem("app_darkmode") ?? 'false') === 'true';
    document.documentElement.classList.toggle('ion-palette-dark', this.isDark);
  }

  toggleDarkMode(event: CustomEvent) {
    this.isDark = event.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', this.isDark);
    localStorage.setItem("app_darkmode", this.isDark.toString());
  }
}


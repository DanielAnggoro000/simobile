import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  isDark = false;

  constructor(private router: Router) {
    defineCustomElements(window);
    this.isDark = (localStorage.getItem("app_darkmode") ?? 'false') === 'true';
    document.documentElement.classList.toggle('ion-palette-dark', this.isDark);
  }

  ngOnInit() {
    if (!navigator.onLine) {
      this.router.navigateByUrl('/offline');
    }

    window.addEventListener('offline', () => {
      this.router.navigateByUrl('/offline');
    });
  }

  toggleDarkMode(event: CustomEvent) {
    this.isDark = event.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', this.isDark);
    localStorage.setItem("app_darkmode", this.isDark.toString());
  }
}
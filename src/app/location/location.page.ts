import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-location',
  templateUrl: './location.page.html',
  styleUrls: ['./location.page.scss'],
  standalone: false
})
export class LocationPage implements OnInit {
  lat: number = 0;
  lon: number = 0;
  map: any;
  markerLokasi: any;
  markerCabang1: any;
  markerCabang2: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.getCoordinates();
  }

  getCoordinates() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.lat = position.coords.latitude;
          this.lon = position.coords.longitude;
          this.initializeMap();
          this.cdr.markForCheck();
        },
        (error) => {
          console.error('Error getting location', error);
        }
      );
    } else {
      console.error('Geolocation is not supported in this browser.');
    }
  }

  initializeMap() {
    this.map = L.map('map').setView([this.lat, this.lon], 13);

    const googleStreets = L.tileLayer(
      'http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] }
    );
    googleStreets.addTo(this.map);

    var markerIcon = L.icon({
      iconUrl:
        'https://toppng.com/uploads/preview/in-location-map-icon-navigation-symbol-ma-google-maps-marker-blue-11562916561qaf3tyejum.png',
      iconSize: [50, 50],
      iconAnchor: [25, 50],
    });

    this.markerLokasi = L.marker([this.lat, this.lon], { icon: markerIcon });
    this.markerLokasi.addTo(this.map);

    this.markerCabang1 = L.marker([-7.3204, 112.7671], { icon: markerIcon });
    this.markerCabang1
      .addTo(this.map)
      .bindPopup(
        '<b>SIMOBILE Cabang Rungkut</b><br>Alamat: Jl. Raya Kali Rungkut No. 45<br>Jam Operasional: 08.00 - 21.00'
      );

    this.markerCabang2 = L.marker([-7.3155, 112.7295], { icon: markerIcon });
    this.markerCabang2
      .addTo(this.map)
      .bindPopup(
        '<b>SIMOBILE Cabang Ketintang</b><br>Alamat: Jl. Ketintang Madya No. 112<br>Jam Operasional: 09.00 - 22.00'
      );
  }
}
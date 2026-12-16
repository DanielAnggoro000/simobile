import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AnimationController } from '@ionic/angular';
import { Product } from '../product';
import { TransactionService } from '../transaksi';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit {

  jumlahProduk: number = 0;
  jumlahTransaksiHariIni: number = 0;
  totalTransaksiHariIni: number = 0;
  produkTerlaris: string = '-';
  qtyTerlaris: number = 0;
  isLoading = false;

  errorTerlaris: string = '';
  errorTransaksi: string = '';
  errorProduk: string = '';

  constructor(private productservice: Product, private transaksiservice: TransactionService,
    private animationCtrl: AnimationController, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.hitungRingkasan();
    this.cdr.markForCheck();
  }

  // refresh() {
  //   this.hitungRingkasan();
  // }

  // dipanggil tiap halaman dashboard dibuka lagi supaya angkanya selalu update
  ionViewWillEnter() {
    this.hitungRingkasan();
  }

  ionViewDidEnter() {
    this.animationKartu();
  }

  hitungRingkasan() {
    // this.jumlahProduk = this.productservice.getJumlahProduk();
    // this.jumlahTransaksiHariIni = this.transaksiservice.getJumlahTransaksiHariIni();
    // this.totalTransaksiHariIni = this.transaksiservice.getTotalTransaksiHariIni();
    this.isLoading = true;
    this.transaksiservice.getRingkasanHariIni().subscribe(
      (data: any) => {
        this.produkTerlaris = data['produkTerlaris'].name;
        this.qtyTerlaris = data['produkTerlaris'].jumlahTerjual;
        this.jumlahProduk = data.jumlahProduk
        this.jumlahTransaksiHariIni = data.jumlahTransaksi
        this.totalTransaksiHariIni = data.totalTransaksi
        this.isLoading = false;
        this.errorTerlaris = data.errorTerlaris;
        this.errorProduk = data.errorProduk;
        this.errorTransaksi = data.errorTransaksi;
        this.cdr.detectChanges();
      }
    );
  }

  animationKartu() {
    this.animationCtrl
      .create()
      .addElement(document.querySelectorAll('.kartu-dashboard'))
      .duration(700)
      .easing('ease-out')
      .fromTo('opacity', '0', '1')
      .fromTo('transform', 'translateY(40px)', 'translateY(0)')
      .play();
  }
}

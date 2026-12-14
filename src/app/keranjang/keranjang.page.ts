import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Keranjang } from '../keranjang';
import { Product } from '../product';
import { TransactionService } from '../transaksi';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {
  products: any[] = [];
  isikeranjang: any[] = [];
  atasNama: string = '';
  isLoading = false;
  constructor(private keranjangservice: Keranjang, private productservice: Product,
    private transaksiservice: TransactionService, private router: Router, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.isikeranjang = this.keranjangservice.isikeranjang;
    this.cdr.detectChanges();
  }

  ionViewWillEnter() {
    this.isikeranjang = this.keranjangservice.isikeranjang;
    this.cdr.detectChanges();
  }

  // refresh() {
  //   // this.products = this.productservice.products;
  //   this.isikeranjang = this.keranjangservice.isikeranjang
  // }

  getIsi() {
    return this.isikeranjang;
  }

  getTotal() {
    return this.keranjangservice.getTotalPrice();
  }

  kosongkan() {
    this.keranjangservice.cancelCart();
    this.isikeranjang = this.keranjangservice.isikeranjang;
  }

  konfirmasi() {
    // this.transaksiservice.konfirmasiTransaksi();
    //  id: 'PX-' + Date.now(),
    //         tanggal: new Date(),
    //         totalPrice: totalBayar,
    //         items: sakinanKeranjang
    this.isLoading = true;
    let kodeTransaksi: string = 'PX-' + Date.now();
    this.transaksiservice.submitTransaksi(kodeTransaksi, this.getTotal(), this.atasNama, this.isikeranjang)
      .subscribe(() => {
        this.atasNama = '';
        this.isLoading = false;
        this.router.navigate(['/transaksi']);
      });
  }

  getCount(): number {
    return this.isikeranjang.length;
  }
}
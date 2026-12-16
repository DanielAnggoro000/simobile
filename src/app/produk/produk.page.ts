import { ChangeDetectorRef, Component, OnInit, OnDestroy } from '@angular/core';
import { Product } from '../product';
import { Keranjang } from '../keranjang';
import { AnimationController } from '@ionic/angular';
import { TransactionService } from '../transaksi';
import { ActivatedRoute, Router } from '@angular/router';
import { DexieService } from '../dexie';
import { interval, Subscription, timeout } from 'rxjs';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit {
  products: any[] = [];
  hasil: any[] = [];
  baris: any[][] = [];
  keyword: string = '';
  tab: string = 'produk';

  isOffline = false;
  isLoading = false;
  errorMessage = '';
  timerSubscription: Subscription | undefined;

  atasNama: string = '';
  isLoadingKeranjang = false;

  constructor(private productservice: Product, private keranjangservice: Keranjang,
    private transaksiservice: TransactionService, private animationCtrl: AnimationController,
    private router: Router, private cdr: ChangeDetectorRef, private dex: DexieService) {
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.loadProducts();
    this.startTimer();
    this.isLoadingKeranjang = false;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
  }

  refresh() {
    this.loadProducts();
  }

  startTimer() {
    if (this.timerSubscription) {
      return;
    }
    this.timerSubscription = interval(10000).subscribe(() => {
      this.loadProducts();
    });
  }

  stopTimer() {
    this.timerSubscription?.unsubscribe();
    this.timerSubscription = undefined;
  }

  loadProducts() {
    if (this.isLoading) {
      return;
    }
    this.isLoading = true;
    this.errorMessage = '';
    this.productservice.productList()
      .pipe(timeout(10000))
      .subscribe({
        next: async (data) => {
          if (!Array.isArray(data)) {
            await this.loadOfflineProducts();
            return;
          }

          this.products = data.map(product => ({ ...product, id: Number(product.id) }));
          this.isOffline = false;
          try {
            await this.dex.saveProducts(this.products);
          } catch (error) {
            console.error(error);
            this.errorMessage = 'Gagal menyimpan cache produk.';
          }
          this.cari();
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: async (error) => {
          console.error(error);
          await this.loadOfflineProducts();
        }
      });
  }

  async loadOfflineProducts() {
    this.isOffline = true;
    try {
      this.products = await this.dex.getAllItems();
      if (this.products.length == 0) {
        this.errorMessage = 'Belum ada data produk offline.';
      } else {
        this.errorMessage = 'Menampilkan data produk terakhir.';
      }
      this.cari();
    } catch (error) {
      console.error('Error fetching items:', error);
      this.errorMessage = 'Gagal mengambil data IndexedDB.';
    } finally {
      this.isLoading = false;
      this.cdr.markForCheck();
    }
  }

  cari() {
    let kata = (this.keyword || '').toLowerCase().trim();
    this.hasil = [];
    for (let i = 0; i < this.products.length; i++) {
      let nama = (this.products[i].name || '').toLowerCase();
      let kategori = (this.products[i].category || '').toLowerCase();
      if (nama.includes(kata) || kategori.includes(kata)) {
        this.hasil.push(this.products[i]);
      }

    }
    this.baris = this.chunkArray(this.hasil, 2);
  }

  getIndex(product: any) {
    return product.index;
  }

  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  tambahKeranjang(index: number, stock: number, sellPrice: number, nama: string) {
    this.keranjangservice.tambahKeKeranjang(index, 1, stock, sellPrice, nama);
    //this.refresh();
  }

  animasiTombol(event: any) {
    this.animationCtrl
      .create()
      .addElement(event.currentTarget)
      .duration(300)
      .keyframes([
        { offset: 0, transform: 'scale(1)' },
        { offset: 0.5, transform: 'scale(1.3)' },
        { offset: 1, transform: 'scale(1)' }
      ])
      .play();
  }

  keranjangCount(): number {
    return this.keranjangservice.getCount();
  }

  jumlahDiKeranjang(produkIndex: number): number {
    let indexInCart: number = this.keranjangservice.findInCart(produkIndex);
    if (indexInCart == -1)
      return 0;
    return this.keranjangservice.isikeranjang[indexInCart].jumlah;
  }

  // METHOD KERANJANG
  getIsi() {
    return this.keranjangservice.isikeranjang;
  }

  getTotal() {
    return this.keranjangservice.getTotalPrice();
  }

  kosongkan() {
    this.keranjangservice.cancelCart();
  }

  konfirmasi() {
    this.isLoadingKeranjang = true;
    let kodeTransaksi: string = 'PX-' + Date.now();
    this.transaksiservice.submitTransaksi(kodeTransaksi, this.getTotal(), this.atasNama, this.keranjangservice.isikeranjang);
  }

  getCount(): number {
    return this.keranjangservice.isikeranjang.length;
  }
}
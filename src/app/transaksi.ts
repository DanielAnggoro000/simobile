import { inject, Injectable } from '@angular/core';
import { Product } from './product';
import { Keranjang } from './keranjang';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class TransactionService {
    urlApi: string = 'https://ubaya.fun/hybrid/160424020/uas/';
    history: any[] = [];
    private readonly http = inject(HttpClient);

    constructor(
        private productService: Product,
        private keranjangService: Keranjang,
        private router: Router
    ) { }

    // konfirmasiTransaksi() {
    //     let isiKeranjang = this.keranjangService.isikeranjang;
    //     let totalBayar = this.keranjangService.getTotalPrice();

    //     // ngurangin stock
    //     // for (let i = 0; i < isiKeranjang.length; i++) {
    //     //     let item = isiKeranjang[i];
    //     //     this.productService.updateStock(-item.jumlah, item.indexProduk);
    //     // }
    //     let sakinanKeranjang = [];
    //     for (let i = 0; i < isiKeranjang.length; i++) {
    //         sakinanKeranjang.push({
    //             indexProduk: isiKeranjang[i].indexProduk,
    //             jumlah: isiKeranjang[i].jumlah
    //         });
    //     }
    //     // 3. Simpan ke riwayat transaksi pakai hasil salinan manual
    //     this.history.push({
    //         id: 'PX-' + Date.now(),
    //         tanggal: new Date(),
    //         totalPrice: totalBayar,
    //         items: sakinanKeranjang
    //     });

    //     // 4. Kosongkan keranjang
    //     this.keranjangService.clearCart();
    // }
    // getDetailTransaksi(index: number) {
    //     return this.history[index];
    // }

    // ===== dashboard =====
    // getTransaksiHariIni() {
    //     let hariIni = new Date().toDateString();
    //     let hasil = [];
    //     for (let i = 0; i < this.history.length; i++) {
    //         if (new Date(this.history[i].tanggal).toDateString() === hariIni) {
    //             hasil.push(this.history[i]);
    //         }
    //     }
    //     return hasil;
    // }
    // banyaknya transaksi hari ini
    // getJumlahTransaksiHariIni() {
    //     return this.getTransaksiHariIni().length;
    // }

    // total uang (Rp) dari transaksi hari ini
    // getTotalTransaksiHariIni() {
    //     let transaksi = this.getTransaksiHariIni();
    //     let total = 0;
    //     for (let i = 0; i < transaksi.length; i++) {
    //         total += transaksi[i].totalPrice;
    //     }
    //     return total;
    // }

    transactionList(): Observable<any> {
        return this.http.get(this.urlApi + "transactions.php");
    }

    transactionDetail(id: number): Observable<any> {
        return this.http.get(this.urlApi + "transaction_details.php?id=" + id)
    }

    addTransaksi(kodeTransaksi: string, totalPrice: number, atasNama: string, items: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('kode_transaksi', kodeTransaksi);
        body.set('totalPrice', totalPrice.toString());
        body.set('atasNama', atasNama);

        const urlEncodedData = body.toString();
        return this.http.post(this.urlApi + "tambah_transaction.php",
            urlEncodedData, { headers });
    }

    addTransaksiDetail(item: any, idTransaksi: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const bodyItem = new URLSearchParams();

        //$id_transaksi, $id_produk, $jumlah, $harga_satuan, $subtotal
        bodyItem.set('id_produk', item.idProduk.toString());
        bodyItem.set('jumlah', item.jumlah.toString());
        bodyItem.set('id_transaksi', idTransaksi.toString());
        bodyItem.set('harga_satuan', item.sellPrice.toString());

        let subtotal = item.sellPrice * item.jumlah;
        bodyItem.set('subtotal', subtotal.toString());

        const urlEncodedDataItem = bodyItem.toString();
        return this.http.post(this.urlApi + "tambah_transactionDetail.php",
            urlEncodedDataItem, { headers });
    }

    submitTransaksi(kodeTransaksi: string, totalPrice: number, atasNama: string, items: any) {
        let idTransaksi: number = -1;
        let result: any;
        this.addTransaksi(kodeTransaksi, totalPrice, atasNama, items).subscribe(
            (response: any) => {
                if (response.result == 'success') {
                    idTransaksi = response['id'];
                    for (let item of items) {
                        this.addTransaksiDetail(item, idTransaksi).subscribe((response: any) => {
                            if(response.errorInsert)
                                alert(response.errorInsert);
                            if(response.errorUpdate)
                                alert(response.errorUpdate);
                        });
                    }
                    this.keranjangService.clearCart();
                    alert("Transaksi berhasil.");
                } else {
                    alert(response.message);
                }
                this.router.navigate(['/transaksi']);
            });
    }

    getRingkasanHariIni(): Observable<any> {
        return this.http.get(this.urlApi + "ringkasan.php");
    }
}
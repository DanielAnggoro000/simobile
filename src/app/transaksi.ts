import { inject, Injectable } from '@angular/core';
import { Product } from './product';
import { Keranjang } from './keranjang';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class TransactionService {
    history: any[] = [];
    private readonly http = inject(HttpClient);

    constructor(
        private productService: Product,
        private keranjangService: Keranjang
    ) { }

    konfirmasiTransaksi() {
        let isiKeranjang = this.keranjangService.isikeranjang;
        let totalBayar = this.keranjangService.getTotalPrice();

        // ngurangin stock
        // for (let i = 0; i < isiKeranjang.length; i++) {
        //     let item = isiKeranjang[i];
        //     this.productService.updateStock(-item.jumlah, item.indexProduk);
        // }
        let sakinanKeranjang = [];
        for (let i = 0; i < isiKeranjang.length; i++) {
            sakinanKeranjang.push({
                indexProduk: isiKeranjang[i].indexProduk,
                jumlah: isiKeranjang[i].jumlah
            });
        }
        // 3. Simpan ke riwayat transaksi pakai hasil salinan manual
        this.history.push({
            id: 'PX-' + Date.now(),
            tanggal: new Date(),
            totalPrice: totalBayar,
            items: sakinanKeranjang
        });

        // 4. Kosongkan keranjang
        this.keranjangService.clearCart();
    }
    getDetailTransaksi(index: number) {
        return this.history[index];
    }

    // ===== dashboard =====
    getTransaksiHariIni() {
        let hariIni = new Date().toDateString();
        let hasil = [];
        for (let i = 0; i < this.history.length; i++) {
            if (new Date(this.history[i].tanggal).toDateString() === hariIni) {
                hasil.push(this.history[i]);
            }
        }
        return hasil;
    }
    // banyaknya transaksi hari ini
    getJumlahTransaksiHariIni() {
        return this.getTransaksiHariIni().length;
    }

    // total uang (Rp) dari transaksi hari ini
    getTotalTransaksiHariIni() {
        let transaksi = this.getTransaksiHariIni();
        let total = 0;
        for (let i = 0; i < transaksi.length; i++) {
            total += transaksi[i].totalPrice;
        }
        return total;
    }

    // produk terlaris untuk mendapat total qty terjual paling banyak
    getProdukTerlaris() {
        let terjual: number[] = [];
        for (let i = 0; i < this.productService.products.length; i++) {
            terjual.push(0);
        }

        for (let indexHistory = 0; indexHistory < this.history.length; indexHistory++) {
            let items = this.history[indexHistory].items;
            for (let indexProdukDiTransaksi = 0; indexProdukDiTransaksi < items.length; indexProdukDiTransaksi++) {
                // terjual[indexProduk] += 
                terjual[items[indexProdukDiTransaksi].indexProduk] += items[indexProdukDiTransaksi].jumlah;
            }
        }
        let indexTerlaris = -1;
        let qtyTerbanyak = 0;
        for (let i = 0; i < terjual.length; i++) {
            if (terjual[i] > qtyTerbanyak) {
                qtyTerbanyak = terjual[i];
                indexTerlaris = i;
            }
        }

        // kalau belum ada transaksi sama sekali
        if (indexTerlaris === -1) {
            return { nama: '-', jumlah: 0 };
        }
        return {
            nama: this.productService.products[indexTerlaris].name,
            jumlah: qtyTerbanyak
        };
    }

    transactionList(): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160424020/uas/transactions.php");
    }

    transactionDetail(id: number): Observable<any> {
        id++;
        return this.http.get("https://ubaya.fun/hybrid/160424020/uas/transaction_details.php?id=" + id)
    }

    addTransaksi(kodeTransaksi: string, totalPrice: number, atasNama: string, items: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('kodeTransaksi', kodeTransaksi);
        body.set('totalPrice', totalPrice.toString());
        body.set('atasNama', atasNama);

        const urlEncodedData = body.toString();
        return this.http.post('https://ubaya.fun/hybrid/160424020/uas/tambah_transaction.php',
            urlEncodedData, { headers });
    }

    addTransaksiDetail(item: any, idTransaksi: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const bodyItem = new URLSearchParams();

        //$id_transaksi, $id_produk, $jumlah, $harga_satuan, $subtotal
        bodyItem.set('id_produk', item.idProduk.toString());
        bodyItem.set('jumlah', item.jumlah.toString());
        bodyItem.set('id_transaksi', idTransaksi.toString());
        const urlEncodedDataItem = bodyItem.toString();
        return this.http.post('https://ubaya.fun/hybrid/160424020/uas/tambah_transactionDetail.php',
            urlEncodedDataItem, { headers });
    }

    submitTransaksi(kodeTransaksi: string, totalPrice: number, atasNama: string, items: any) {
        let idTransaksi: number = -1;
        this.addTransaksi(kodeTransaksi, totalPrice, atasNama, items).subscribe(
            (response: any) => {
                if (response.result == 'success') {
                    idTransaksi = response['id'];
                    for (let item of items) {
                        this.addTransaksiDetail(item, idTransaksi).subscribe();
                    }
                }
            });            
    }
}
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
    //Menyimpan URL dasar (base URL) server API PHP agar 
    // tidak perlu diketik berulang kali di setiap method.
    history: any[] = [];
    //Array kosong untuk menampung data riwayat transaksi
    private readonly http = inject(HttpClient);
    //Menyuntikkan instance HttpClient menggunakan fungsi modern 
    // inject() untuk melakukan panggilan API.

    constructor(
        private productService: Product,
        private keranjangService: Keranjang,
        private router: Router
    ) { }

    transactionList(): Observable<any> {
        return this.http.get(this.urlApi + "transactions.php");
    }
    // Melakukan HTTP GET ke .../transactions.php untuk
    //  mengambil seluruh daftar transaksi.

    transactionDetail(id: number): Observable<any> {
        return this.http.get(this.urlApi + "transaction_details.php?id=" + id)
    }
    //Melakukan HTTP GET ke .../transaction_details.php?id=... 
    // dengan menyisipkan id sebagai query parameter URL untuk
    //  mengambil rincian item dalam satu transaksi.

    addTransaksi(kodeTransaksi: string, totalPrice: number, atasNama: string, items: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        // — Mengatur format pengiriman data agar terbaca sebagai form standar oleh $_POST di PHP.
        const body = new URLSearchParams();
        //Membuat objek URLSearchParams dan mengisi pasangan key-value 
        // (kode_transaksi, totalPrice, dan atasNama). 
        // Semua nilai diubah ke string menggunakan .toString().
        body.set('kode_transaksi', kodeTransaksi);
        body.set('totalPrice', totalPrice.toString());
        body.set('atasNama', atasNama);

        const urlEncodedData = body.toString();
        // Mengubah objek parameter menjadi string query
        return this.http.post(this.urlApi + "tambah_transaction.php",
            urlEncodedData, { headers });
        //kirim headet sama bodynya ke webservice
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
            // mirip sama atas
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
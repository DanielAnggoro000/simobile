import { Injectable } from '@angular/core';
import { Product } from './product';
import { DexieService } from './dexie';

@Injectable({
    providedIn: 'root'
})
export class Keranjang {


    constructor(private productservice: Product) { }
    isikeranjang: any[] = [];

    tambahKeKeranjang(idProduk: number, jumlah: number = 1, stock: number, sellPrice: number, nama: string) {
        let ketemu = false;
        for (let i = 0; i < this.isikeranjang.length; i++) {
            if (this.isikeranjang[i].idProduk == idProduk) {
                this.isikeranjang[i].jumlah += jumlah;
                if (this.isikeranjang[i].jumlah > stock) {
                    alert('Jumlah barang di keranjang tidak bisa melebihi stock.');
                    this.isikeranjang[i].jumlah -= jumlah;
                }
                ketemu = true;
                break;
            }
        }
        // cek hasil ketemu kalok misal ga nemu ya berarti blom pernah ada jadi dipush
        if (ketemu === false) {
            if (stock > 0)
                this.isikeranjang.push({ idProduk: idProduk, jumlah: jumlah, sellPrice: sellPrice, nama: nama });
            else
                alert('Stock barang kosong.');
        }
    }

    // ngitung total transaksi
    getTotalPrice() {
        let total = 0;
        for (let i = 0; i < this.isikeranjang.length; i++) {
            total += this.isikeranjang[i].jumlah * this.isikeranjang[i].sellPrice;
        }
        return total;
    }

    // reset cartnya supaya kosong
    clearCart() {
        this.isikeranjang = [];
    }

    getCount(): number {
        return this.isikeranjang.length;
    }

    cancelCart() {
        this.clearCart();
    }

    findInCart(indexToFind: number): number {
        let index: number = 0;
        let foundAt: number = -1
        for (let item in this.isikeranjang) {
            if (this.isikeranjang[item].idProduk == indexToFind) {
                foundAt = index;
                break;
            }
            index++;
        }
        return foundAt;
    }
}
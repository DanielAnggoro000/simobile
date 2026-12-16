import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class Product {
    urlApi: string = 'https://ubaya.fun/hybrid/160424020/uas/';
    private readonly http = inject(HttpClient);

    tambahProduk(p_name: string, p_category: string, p_buyPrice: number, p_sellPrice: number, p_stock: number, p_imgurl: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        // — Mengatur format pengiriman data agar terbaca sebagai form standar oleh $_POST di PHP.
        const body= new URLSearchParams();
        //Membuat objek URLSearchParams dan mengisi pasangan key-value 
        body.set('name', p_name);
        body.set('category', p_category);
        body.set('buyPrice', p_buyPrice.toString());
        body.set('sellPrice', p_sellPrice.toString());
        body.set('stock', p_stock.toString());
        body.set('imgUrl', p_imgurl);
        const urlEncodedData = body.toString();
        // Mengubah objek parameter menjadi string query
        return this.http.post(this.urlApi + 'tambah_product.php',
            urlEncodedData,{ headers });
    }
    updateProduct(p_id: number,p_name: string,p_category: string,p_buyPrice: number,p_sellPrice: number,p_stock: number,p_imgurl: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body= new URLSearchParams();
        body.set('id', p_id.toString());
        body.set('name', p_name);
        body.set('category', p_category);
        body.set('buyPrice', p_buyPrice.toString());
        body.set('sellPrice', p_sellPrice.toString());
        body.set('stock', p_stock.toString());
        body.set('imgUrl', p_imgurl);
        const urlEncodedData = body.toString();
        return this.http.post(this.urlApi + 'update_product.php',
            urlEncodedData,{ headers });
    }
    deleteProduct(p_id: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('id', p_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post(this.urlApi + 'delete_product.php',
            urlEncodedData,{ headers });
    }
    uploadImage(p_name: string, p_base64: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name.toString());
        body.set('base64', p_base64.toString());
        const urlEncodedData = body.toString();
        return this.http.post(this.urlApi + 'upload_image.php',
            urlEncodedData,{ headers });
    }

    productList(): Observable<any> {
        return this.http.get(this.urlApi + 'products.php');
    }

    productDetail(id: number): Observable<any> {
        return this.http.get(this.urlApi + 'product_detail.php?id=' + id)
    }

    
}
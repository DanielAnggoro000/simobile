import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class Product {
    private readonly http = inject(HttpClient);

    tambahProduk(p_name: string, p_category: string, p_buyPrice: number, p_sellPrice: number, p_stock: number, p_imgurl: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body= new URLSearchParams();
        body.set('name', p_name);
        body.set('category', p_category);
        body.set('buyPrice', p_buyPrice.toString());
        body.set('sellPrice', p_sellPrice.toString());
        body.set('stock', p_stock.toString());
        body.set('imgUrl', p_imgurl);
        const urlEncodedData = body.toString();
        return this.http.post('https://ubaya.fun/hybrid/160424020/uas/tambah_product.php',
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
        return this.http.post('https://ubaya.fun/hybrid/160424020/uas/update_product.php',
            urlEncodedData,{ headers });
    }
    deleteProduct(p_id: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('id', p_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post('https://ubaya.fun/hybrid/160424020/uas/delete_product.php',
            urlEncodedData,{ headers });
    }
    uploadImage(p_name: string, p_base64: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name.toString());
        body.set('base64', p_base64.toString());
        const urlEncodedData = body.toString();
        return this.http.post('https://ubaya.fun/hybrid/160424020/uas/upload_image.php',
            urlEncodedData,{ headers });
    }

    productList(): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160424020/uas/products.php");
    }

    productDetail(id: number): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160424020/uas/product_detail.php?id=" + id)
    }

    
}
import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';

@Injectable({ providedIn: 'root' })
export class DexieService extends Dexie {
  myStore: Table<MyItem, number>;
  constructor() {
    super('SIMobileDatabase');
    //Membuat = database lokal bernama SIMobileDatabase.
    this.version(1).stores({ myStore: 'id, name', });
    //Mendefinisikan skema versi 1 dengan tabel myStore,
    //  menjadikan id sebagai primary key dan name sebagai kolom yang di-index
    this.myStore = this.table('myStore');
  }

  async addItem(product: MyItem): Promise<void> {
    const existingItem = await this.myStore
      .where('id').equals(product.id).first();

    if (existingItem) {
      await this.myStore.update(product.id, product);
    } else {
      await this.myStore.add(product);
    }
  }

  async removeItem(itemId: number): Promise<void> {
    await this.myStore.delete(itemId);
  }

  async getAllItems(): Promise<MyItem[]> {
    return this.myStore.toArray();
  }

  async saveProducts(products: MyItem[]): Promise<void> {
    const oldProducts = await this.getAllItems();
    for (let i = 0; i < products.length; i++) {
      await this.addItem(products[i]);
    }

    for (let i = 0; i < oldProducts.length; i++) {
      let exists = false;
      for (let j = 0; j < products.length; j++) {
        if (oldProducts[i].id === products[j].id) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        await this.removeItem(oldProducts[i].id);
      }
    }
  }
}

export interface MyItem {
  id: number;
  name: string;
  category: string;
  buyPrice: number;
  sellPrice: number;
  stock: number;
  imgUrl: string;
}

export { Dexie };
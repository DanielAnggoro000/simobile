import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransactionService } from '../transaksi';
import { Product } from '../product';

@Component({
  selector: 'app-detailtransaksi',
  templateUrl: './detailtransaksi.page.html',
  styleUrls: ['./detailtransaksi.page.scss'],
  standalone: false,
})
export class DetailtransaksiPage implements OnInit {
  index = 0
  transaksi: any
  error: string = '';
  errorDetail: string = '';
  // items: any[] = []

  constructor(private route: ActivatedRoute, private transaksiservice: TransactionService, private productservice: Product,
    private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    // this.products = this.productservice.products
    this.route.params.subscribe(params => {
      this.index = params['index'];
      // this.transaksi = this.transaksiservice.getDetailTransaksi(this.index);
    });
    this.transaksiservice.transactionDetail(this.index).subscribe(
      (data) => {
        if (data.result == 'success') {
          this.transaksi = data[0];
          if (data.messageDetail) {
            this.errorDetail = data.messageDetail;
          }
        } else {
          this.error = data.message;
        }
        this.cdr.markForCheck();
      });
  }

  // formatTanggal(d: Date): string {
  //   const arrayOfMonths = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
  //     "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  //   let hourString = d.getHours().toString();
  //   let minuteString = d.getMinutes().toString();
  //   let secondString = d.getSeconds().toString();
  //   if (hourString.length < 2)
  //     hourString = "0" + hourString;
  //   if (minuteString.length < 2)
  //     minuteString = "0" + minuteString;
  //   if (secondString.length < 2)
  //     secondString = "0" + secondString;
  //   return d.getDate() + ' ' + arrayOfMonths[d.getMonth()] + ' ' + d.getFullYear() + " " + hourString + ":" + minuteString + ":" + secondString;
  // }
}
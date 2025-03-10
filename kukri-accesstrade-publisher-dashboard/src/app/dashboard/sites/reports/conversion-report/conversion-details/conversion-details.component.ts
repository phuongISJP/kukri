import { Component, Inject, OnInit } from '@angular/core';
import { ConversionProduct} from 'src/app/shared';
import { MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: 'app-conversion-details',
  templateUrl: './conversion-details.component.html',
  styleUrls: ['./conversion-details.component.css']
})
export class ConversionDetailsComponent implements OnInit {
  conversionProducts: ConversionProduct[];
  campaignName: string;
  transactionId: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any) {
    this.conversionProducts = data.conversionProducts;
    this.campaignName = data.campaignName;
    this.transactionId = data.transactionId;
  }

  ngOnInit() {
  }

}

import {Component, Inject, OnInit} from '@angular/core';
import {ConversionProduct, ConversionReport} from 'src/app/shared';
import {MAT_DIALOG_DATA} from "@angular/material/dialog";
import {FilterTab} from 'src/app/shared/components/filter-tabs/filter-tabs.component';

@Component({
  selector: 'app-conversion-details',
  templateUrl: './conversion-details.component.html',
  styleUrls: ['./conversion-details.component.scss']
})
export class ConversionDetailsComponent implements OnInit {
  conversionProducts: ConversionProduct[];
  campaignName: string;
  transactionId: string;
  conversionReport: ConversionReport;
  currentPage: number = 1;
  pageSize: number = 10;
  totalItems: number = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any) {
    this.conversionProducts = data.conversionProducts;
    this.campaignName = data.campaignName;
    this.transactionId = data.transactionId;
    this.conversionReport = data.conversionReport;
    this.totalItems = this.conversionProducts.length;
  }

  ngOnInit() {
  }



  get paginatedProducts(): ConversionProduct[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.conversionProducts.slice(startIndex, endIndex);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onPageSizeChange(newPageSize: number): void {
    this.pageSize = newPageSize;
    this.currentPage = 1;
  }

}

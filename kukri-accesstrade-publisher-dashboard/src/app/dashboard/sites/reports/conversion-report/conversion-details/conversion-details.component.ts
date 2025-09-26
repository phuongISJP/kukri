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

  filterTabs: FilterTab[] = [
    { name: 'Brand Name', key: 'brandName', selected: false },
    { name: 'Browser', key: 'browser', selected: true },
    { name: 'City', key: 'city', selected: false },
    { name: 'Click User Agent', key: 'clickUserAgent', selected: false },
    { name: 'Clicked Affiliation Link', key: 'clickedAffiliationLink', selected: false },
    { name: 'Confirmation Time', key: 'confirmationTime', selected: false },
    { name: 'Country', key: 'country', selected: false },
    { name: 'Custom Sub ID', key: 'customSubId', selected: false },
    { name: 'Device Brand', key: 'deviceBrand', selected: false },
    { name: 'Device Type', key: 'deviceType', selected: false }
  ];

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

  get selectedFiltersCount(): number {
    return this.filterTabs.filter(tab => tab.selected).length;
  }

  onFilterTabClick(filterTab: FilterTab): void {
  }

  onClearFilters(): void {
    this.filterTabs.forEach(tab => {
      tab.selected = false;
    });
  }

  onSaveFilters(selectedFilters: FilterTab[]): void {
    const selected = this.filterTabs.filter(tab => tab.selected);
  }

}

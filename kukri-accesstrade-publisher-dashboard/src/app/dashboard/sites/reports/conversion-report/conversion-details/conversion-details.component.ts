import {Component, Inject, OnInit} from '@angular/core';
import {ConversionProduct, ConversionReport, sessionStorageName, CAMPAIGN_CONVERSION_FILTER_TABS} from '../../../../../shared';
import {MAT_DIALOG_DATA} from "@angular/material/dialog";
import {FilterTab} from '../../../../../shared/components/filter-tabs/filter-tabs.component';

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
    selectedFilterTabs: FilterTab[] = [];

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: any) {
        this.conversionProducts = data.conversionProducts;
        this.campaignName = data.campaignName;
        this.transactionId = data.transactionId;
        this.conversionReport = data.conversionReport;
        this.totalItems = this.conversionProducts.length;
    }

    ngOnInit() {
        this.loadSelectedTabsFromSessionStorage();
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

    /**
     * Load selected filter tabs from sessionStorage to determine which additional columns to show
     */
    private loadSelectedTabsFromSessionStorage(): void {
        try {
            const savedFieldNames = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            if (savedFieldNames && savedFieldNames.trim() !== '') {
                const fieldNames: string[] = JSON.parse(savedFieldNames);

                if (Array.isArray(fieldNames) && fieldNames.every(name => typeof name === 'string')) {
                    this.selectedFilterTabs = fieldNames.map(fieldName => {
                        const tabInfo = CAMPAIGN_CONVERSION_FILTER_TABS.find(tab => tab.key === fieldName);
                        return {
                            name: tabInfo ? tabInfo.name : fieldName,
                            key: fieldName,
                            selected: true
                        };
                    });
                } else {
                    const selectedTabs: FilterTab[] = fieldNames as any;
                    if (Array.isArray(selectedTabs) && selectedTabs.every(tab => tab && typeof tab === 'object' && tab.selected)) {
                        this.selectedFilterTabs = selectedTabs.filter(tab => tab.selected);
                    }
                }
            }
        } catch (error) {
            console.warn('Failed to load filter tabs from sessionStorage:', error);
            this.selectedFilterTabs = [];
        }
    }

    /**
     * Get the value for a specific column key from the conversion report
     */
    getColumnValue(key: string): string | number {
        if (!this.conversionReport) return '';

        const directValue = this.conversionReport[key as keyof ConversionReport];
        if (typeof directValue === 'string' || typeof directValue === 'number') {
            return directValue;
        }

        if (this.conversionReport.parameters && Array.isArray(this.conversionReport.parameters)) {
            const param = this.conversionReport.parameters.find(p => p.name === key);
            if (param && (typeof param.value === 'string' || typeof param.value === 'number')) {
                return param.value;
            }
        }

        return '';
    }
}

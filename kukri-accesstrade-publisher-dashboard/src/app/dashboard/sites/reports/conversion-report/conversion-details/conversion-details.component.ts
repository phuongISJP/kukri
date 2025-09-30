import {Component, Inject, OnInit} from '@angular/core';
import {ConversionProduct, ConversionReport, sessionStorageName} from 'src/app/shared';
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
            const savedTabs = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            if (savedTabs && savedTabs.trim() !== '') {
                const selectedTabs: FilterTab[] = JSON.parse(savedTabs);

                if (Array.isArray(selectedTabs)) {
                    this.selectedFilterTabs = selectedTabs.filter(tab => tab.selected);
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

        const aliasMap: { [k: string]: keyof ConversionReport } = {
            browser: 'browser',
            city: 'city',
            clickUserAgent: 'userAgent',
            confirmationTime: 'confirmationTime',
            country: 'country',
            customSubId: 'opt1',
            deviceBrand: 'deviceBrand',
            deviceType: 'deviceType',
            ipAddress: 'ipAddress',
            otpSubId: 'opt2',
            referralDomain: 'referralDomain',
            referralUrl: 'referralUrl',
            sessionId: 'sessionId',
            utmCampaign: 'utmCampaign',
            utmContent: 'utmContent',
            utmMedium: 'utmMedium',
            utmSource: 'utmSource',
            utmTerm: 'utmTerm'
        };

        const mappedKey = aliasMap[key] || key as keyof ConversionReport;
        const value = this.conversionReport[mappedKey];

        if (value === null || value === undefined) {
            return '-';
        }

        if (key === 'confirmationTime' && value instanceof Date) {
            return value.toLocaleString();
        }

        return value.toString();
    }
}

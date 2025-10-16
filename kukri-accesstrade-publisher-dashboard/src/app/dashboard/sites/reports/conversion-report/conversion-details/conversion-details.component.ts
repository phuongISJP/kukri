import {Component, Inject, OnInit} from '@angular/core';
import {ConversionProduct, ConversionReportDetail, sessionStorageName, CAMPAIGN_CONVERSION_FILTER_TABS} from '../../../../../shared';
import {MAT_DIALOG_DATA} from "@angular/material/dialog";
import {FilterTab} from '../../../../../shared/components/filter-tabs/filter-tabs.component';
import {FilterPreferencesService} from '../../../../../shared/services/reports/filter-preferences.service';

@Component({
    selector: 'app-conversion-details',
    templateUrl: './conversion-details.component.html',
    styleUrls: ['./conversion-details.component.scss']
})
export class ConversionDetailsComponent implements OnInit {
    conversionProducts: ConversionProduct[];
    campaignName: string;
    transactionId: string;
    conversionReport: ConversionReportDetail;
    currentPage: number = 1;
    pageSize: number = 10;
    totalItems: number = 0;
    selectedFilterTabs: FilterTab[] = [];

    dynamicColumns: { name: string; key: string; sourceField: string }[] = [];

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: any,
        private filterPreferencesService: FilterPreferencesService) {
        this.conversionProducts = data.conversionProducts;
        this.campaignName = data.campaignName;
        this.transactionId = data.transactionId;
        this.conversionReport = data.conversionReport;
        this.totalItems = this.conversionProducts.length;
    }

    ngOnInit() {
        this.loadSelectedTabsFromSessionStorage();
        this.updateFilterTabsDisabledState();
        this.generateDynamicColumns();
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
                    if (Array.isArray(selectedTabs) && selectedTabs.every(tab => tab && typeof tab === 'object' && 'key' in tab && 'name' in tab)) {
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

        const directValue = this.conversionReport[key as keyof ConversionReportDetail];
        if (typeof directValue === 'string' || typeof directValue === 'number') {
            return directValue;
        }

        const parameterArrays = [this.conversionReport.utmSubId, this.conversionReport.targetSubId, this.conversionReport.optSubId, this.conversionReport.customSubId];
        for (const paramArray of parameterArrays) {
          if (Array.isArray(paramArray)) {
            const param = paramArray.find(p => p.name === key);
            if (param && (typeof param.value === 'string' || typeof param.value === 'number')) {
              return param.value;
            }
          }
        }
        return '';
    }

    /**
     * Generate dynamic columns based on array fields in the conversion report
     */
    generateDynamicColumns(): void {
        if (!this.conversionReport) {
            this.dynamicColumns = [];
            return;
        }

        const selectedArrayFields = this.selectedFilterTabs.filter(tab =>
            this.filterPreferencesService.isArrayField(tab.key)
        );

        this.dynamicColumns = this.filterPreferencesService.generateDynamicColumns(
            this.conversionReport,
            selectedArrayFields
        );
    }



    /**
     * Update filter tabs disabled state based on data availability in the conversion report
     */
    updateFilterTabsDisabledState(): void {
        const dataArray = this.conversionReport ? [this.conversionReport] : null;
        this.selectedFilterTabs = this.filterPreferencesService.updateFilterTabsDisabledState(
            this.selectedFilterTabs,
            dataArray
        );
    }

    /**
     * Check if a field key represents an array field
     */
    isArrayField(key: string): boolean {
        return this.filterPreferencesService.isArrayField(key);
    }
}

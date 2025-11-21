import { Component, Inject, OnInit } from '@angular/core';
import { CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS, ConversionProduct, ConversionReportDetail, sessionStorageName } from '../../../../../shared';
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FilterTab } from '../../../../../shared/components/filter-tabs/filter-tabs.component';
import { FilterPreferencesService } from '../../../../../shared/services/reports/filter-preferences.service';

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

    private loadSelectedTabsFromSessionStorage(): void {
        try {
            const savedFieldNames = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            if (savedFieldNames && savedFieldNames.trim() !== '') {
                const fieldNames: string[] = JSON.parse(savedFieldNames);

                if (Array.isArray(fieldNames) && fieldNames.every(name => typeof name === 'string')) {
                    this.selectedFilterTabs = [];

                    fieldNames.forEach(fieldName => {
                        let groupInfo = CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS.find(group => group.groupKey === fieldName);
                        if (groupInfo && groupInfo.items.length === 0) {
                            this.selectedFilterTabs.push({
                                name: groupInfo.groupName,
                                key: groupInfo.groupKey,
                                selected: true
                            });
                        } else {
                            let found = false;
                            for (const group of CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS) {
                                const itemInfo = group.items.find(item => item.key === fieldName);
                                if (itemInfo) {
                                    this.selectedFilterTabs.push({
                                        name: itemInfo.name,
                                        key: itemInfo.key,
                                        selected: true
                                    });
                                    found = true;
                                    break;
                                }
                            }

                            if (!found) {
                                this.selectedFilterTabs.push({
                                    name: fieldName,
                                    key: fieldName,
                                    selected: true
                                });
                            }
                        }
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



    updateFilterTabsDisabledState(): void {
        const dataArray = this.conversionReport ? [this.conversionReport] : null;
        this.selectedFilterTabs = this.filterPreferencesService.updateFilterTabsDisabledState(
            this.selectedFilterTabs,
            dataArray
        );
    }

    isArrayField(key: string): boolean {
        return this.filterPreferencesService.isArrayField(key);
    }

    getRewardColorClass(): string {
        if (!this.conversionReport?.status) {
            return 'reward-default';
        }

        const status = this.conversionReport.status.toLowerCase();

        switch (status) {
            case 'approved':
            case 'confirmed':
            case 'completed':
                return 'reward-success';
            case 'pending':
            case 'processing':
                return 'reward-warning';
            case 'rejected':
            case 'cancelled':
            case 'failed':
                return 'reward-error';
            default:
                return 'reward-default';
        }
    }

    getStatusBadgeClass(): string {
        if (!this.conversionReport?.status) {
            return 'status-default';
        }

        const status = this.conversionReport.status.toLowerCase();

        switch (status) {
            case 'approved':
            case 'confirmed':
            case 'completed':
                return 'status-approved';
            case 'pending':
            case 'processing':
                return 'status-pending';
            case 'rejected':
            case 'cancelled':
            case 'failed':
                return 'status-rejected';
            default:
                return 'status-default';
        }
    }

    getAdditionalFields(): Array<{ label: string }> {
        if (!this.conversionReport) {
            return [];
        }

        const additionalFields: Array<{ label: string }> = [];

        this.selectedFilterTabs.forEach(tab => {
            additionalFields.push({
                label: tab.name,
            });
        });

        return additionalFields;
    }
}

import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../../store/app.state';
import { sessionStorageName } from '../../constants/local-storage';
import { SessionFilterPreferences } from '../../models/reports/conversion-report/filter-preferences.model';
import { ReportType } from '../../constants/reports/common-report';
import { ConversionReportDetail } from '../../models/reports/conversion-report/conversion-report.model';
import { FilterTab, DynamicColumn } from '../../models/reports/conversion-report/filter-tab.model';
import { ARRAY_FIELD_KEYS } from '../../constants/reports/conversion-report';
import * as FilterPreferencesActions from '../../../store/actions/filter-preferences.actions';
import * as FilterPreferencesSelectors from '../../../store/selectors/filter-preferences.selectors';

/**
 * Service to manage campaign conversion filter preferences using NgRx
 * Handles state management through NgRx store
 */
@Injectable()
export class FilterPreferencesService {
    public filterPreferences$ = this.store.select(FilterPreferencesSelectors.selectFieldNames);
    public isLoading$ = this.store.select(FilterPreferencesSelectors.selectIsLoading);
    public isUpdating$ = this.store.select(FilterPreferencesSelectors.selectIsUpdating);
    public isDeleting$ = this.store.select(FilterPreferencesSelectors.selectIsDeleting);
    public isClearing$ = this.store.select(FilterPreferencesSelectors.selectIsClearing);
    public error$ = this.store.select(FilterPreferencesSelectors.selectError);
    public lastUpdated$ = this.store.select(FilterPreferencesSelectors.selectLastUpdated);
    public isAnyOperationInProgress$ = this.store.select(FilterPreferencesSelectors.selectIsAnyOperationInProgress);

    public shouldShowSaveFilter$ = this.store.select(FilterPreferencesSelectors.selectShouldShowSaveFilter);
    constructor(private store: Store<AppState>) { }


    /**
     * Update filter preferences to the backend (PUT)
     * @param reportType The report type (e.g., CONVERSION_REPORT)
     * @param fieldNames Array of selected field names.
     *                   Note: This parameter is mapped to the `selectedFields` property in the API payload.
     */
    updateFilterPreferences(reportType: ReportType, fieldNames: string[]): void {
        this.store.dispatch(FilterPreferencesActions.updateFilterPreferences({ reportType, fieldNames }));
    }

    /**
     * Delete filter preferences from the backend (DELETE)
     * @param reportType The report type (e.g., CONVERSION_REPORT)
     */
    deleteFilterPreferences(reportType: ReportType): void {
        this.store.dispatch(FilterPreferencesActions.deleteFilterPreferences({ reportType }));
    }

    /**     * Set whether to show the "Save Filter" option
         * @param status boolean indicating whether to show or hide
         */
    setShouldShowSaveFilter(status: boolean): void {
        this.store.dispatch(FilterPreferencesActions.setShouldShowSaveFilter({ shouldShow: status }))
    }

    /**
     * Clear all filter preferences from the backend
     */
    clearFilterPreferences(): void {
        this.store.dispatch(FilterPreferencesActions.clearFilterPreferences());
    }

    /**
     * Load filter preferences from the backend
     */
    loadFilterPreferences(reportType: ReportType): void {
        this.store.dispatch(FilterPreferencesActions.loadFilterPreferences({ reportType }));
    }

    /**
     * Dispatch clear filters button clicked action
     */
    clearFiltersButtonClicked(): void {
        this.store.dispatch(FilterPreferencesActions.clearFiltersButtonClicked());
    }


    /**
     * Get current filter preferences from session storage
     * @returns string[] array of field names
     */
    getSessionFilterPreferences(): string[] {
        try {
            const stored = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            if (stored && stored.trim() !== '') {
                const fieldNames: string[] = JSON.parse(stored);

                if (Array.isArray(fieldNames) && fieldNames.every(name => typeof name === 'string')) {
                    return fieldNames;
                }

                const sessionPrefs: SessionFilterPreferences = fieldNames as any;
                if (sessionPrefs && Array.isArray(sessionPrefs.fieldNames)) {
                    const validFieldNames = sessionPrefs.fieldNames.filter(name => typeof name === 'string');
                    return validFieldNames;
                }
            }
        } catch (error) {
            console.warn('Failed to load filter preferences from sessionStorage:', error);
            sessionStorage.removeItem(sessionStorageName.campaignConversionFilterTabsKey);
        }
        return [];
    }

    /**
     * Initialize filter preferences on component load
     * Loads from session storage first, then from API if not available
     */
    initializeFilterPreferences(reportType: ReportType): void {
        const sessionPrefs = this.getSessionFilterPreferences();
        const hasSessionData = this.hasSessionStorageData();

        if (hasSessionData) {
            this.store.dispatch(FilterPreferencesActions.initializeFromSessionStorage({ fieldNames: sessionPrefs }));
        } else {
            this.loadFilterPreferences(reportType);
        }
    }

    /**
     * Check if sessionStorage has data (even if empty array)
     */
    private hasSessionStorageData(): boolean {
        try {
            const stored = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
            return stored !== null && stored.trim() !== '';
        } catch (error) {
            return false;
        }
    }

    /**
     * Update session storage with field names
     * @param fieldNames Array of selected field names
     */
    updateSessionStorage(fieldNames: string[]): void {
        this.store.dispatch(FilterPreferencesActions.updateSessionStorage({ fieldNames }));
    }

    /**
     * Clear session storage (typically called on logout)
     */
    clearSessionStorage(): void {
        this.store.dispatch(FilterPreferencesActions.clearSessionStorage());
    }

    /**
     * Generic sessionStorage methods for filter management
     */

    /**
     * Save field names to sessionStorage
     * @param fieldNames Array of field names to save
     * @param storageKey The sessionStorage key to use
     */
    saveFieldNames(fieldNames: string[], storageKey: string): void {
        try {
            sessionStorage.setItem(storageKey, JSON.stringify(fieldNames));
        } catch (error) {
            console.warn('Failed to save field names to sessionStorage:', error);
        }
    }

    /**
     * Load field names from sessionStorage
     * @param storageKey The sessionStorage key to read from
     * @returns Array of field names or empty array if not found/invalid
     */
    loadFieldNames(storageKey: string): string[] {
        try {
            const savedFieldNames = sessionStorage.getItem(storageKey);
            if (savedFieldNames && savedFieldNames.trim() !== '') {
                const fieldNames: string[] = JSON.parse(savedFieldNames);

                if (Array.isArray(fieldNames) && fieldNames.every(name => typeof name === 'string')) {
                    return fieldNames;
                }
            }
        } catch (error) {
            console.warn('Failed to load field names from sessionStorage:', error);
            sessionStorage.removeItem(storageKey);
        }
        return [];
    }

    /**
     * Check if sessionStorage has data for the given key
     * @param storageKey The sessionStorage key to check
     * @returns true if data exists, false otherwise
     */
    hasData(storageKey: string): boolean {
        try {
            const savedFieldNames = sessionStorage.getItem(storageKey);
            return savedFieldNames !== null && savedFieldNames.trim() !== '';
        } catch (error) {
            return false;
        }
    }

    /**
     * Clear data from sessionStorage for the given key
     * @param storageKey The sessionStorage key to clear
     */
    clearData(storageKey: string): void {
        try {
            sessionStorage.removeItem(storageKey);
        } catch (error) {
            console.warn('Failed to clear sessionStorage data:', error);
        }
    }

    /**
     * Campaign conversion specific methods for backward compatibility
     */
    saveCampaignConversionFilters(fieldNames: string[]): void {
        this.saveFieldNames(fieldNames, sessionStorageName.campaignConversionFilterTabsKey);
    }

    loadCampaignConversionFilters(): string[] {
        return this.loadFieldNames(sessionStorageName.campaignConversionFilterTabsKey);
    }

    hasCampaignConversionData(): boolean {
        return this.hasData(sessionStorageName.campaignConversionFilterTabsKey);
    }

    clearCampaignConversionFilters(): void {
        this.clearData(sessionStorageName.campaignConversionFilterTabsKey);
    }

    /**
     * Generate dynamic columns based on array fields in the conversion report
     */
    generateDynamicColumns(
        conversionReport: ConversionReportDetail,
        selectedFilterTabs: FilterTab[]
    ): DynamicColumn[] {
        if (!conversionReport) {
            return [];
        }

        const uniqueColumns = new Set<string>();
        const dynamicColumns: DynamicColumn[] = [];

        const selectedArrayFields = selectedFilterTabs
            .filter(tab => ARRAY_FIELD_KEYS.includes(tab.key))
            .map(tab => tab.key);

        if (selectedArrayFields.length === 0) {
            return [];
        }

        for (const fieldKey of selectedArrayFields) {
            const fieldValue = conversionReport[fieldKey as keyof ConversionReportDetail];
            if (Array.isArray(fieldValue)) {
                for (const param of fieldValue) {
                    if (param && param.name && !uniqueColumns.has(param.name)) {
                        uniqueColumns.add(param.name);
                        dynamicColumns.push({
                            name: param.name,
                            key: param.name,
                            sourceField: fieldKey
                        });
                    }
                }
            }
        }

        dynamicColumns.sort((a, b) => a.name.localeCompare(b.name));
        return dynamicColumns;
    }

    /**
     * Check if a field key represents an array field
     */
    isArrayField(key: string): boolean {
        return ARRAY_FIELD_KEYS.includes(key);
    }

    /**
     * Update filter tabs disabled state based on data availability
     */
    updateFilterTabsDisabledState(
        filterTabs: FilterTab[],
        data: ConversionReportDetail[] | null
    ): FilterTab[] {
        const updatedTabs = [...filterTabs];

        if (!data || data.length === 0) {
            updatedTabs.forEach(tab => {
                if (this.isArrayField(tab.key)) {
                    tab.disabled = true;
                }
            });
            return this.sortFilterTabs(updatedTabs);
        }

        ARRAY_FIELD_KEYS.forEach(fieldKey => {
            const hasData = data.some(report => {
                const fieldValue = report[fieldKey as keyof ConversionReportDetail];
                return Array.isArray(fieldValue) && fieldValue.length > 0;
            });

            const filterTab = updatedTabs.find(tab => tab.key === fieldKey);
            if (filterTab) {
                filterTab.disabled = !hasData;
                if (filterTab.disabled && filterTab.selected) {
                    filterTab.selected = false;
                }
            }
        });

        return this.sortFilterTabs(updatedTabs);
    }

    /**
     * Sort filter tabs to move disabled tabs to the end
     */
    sortFilterTabs(filterTabs: FilterTab[]): FilterTab[] {
        const tabs = [...filterTabs];
        tabs.sort((a, b) => {
            if (a.disabled && !b.disabled) {
                return 1;
            }
            if (!a.disabled && b.disabled) {
                return -1;
            }
            return 0;
        });
        return tabs;
    }
}

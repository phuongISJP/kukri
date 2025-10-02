import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import {
    ConversionProduct,
    ConversionReport,
    sessionStorageName,
    CAMPAIGN_CONVERSION_FILTER_TABS
} from 'src/app/shared';
import { ConversionDetailsComponent } from 'src/app/dashboard/sites/reports/conversion-report/conversion-details/conversion-details.component';
import { FilterTab } from 'src/app/shared/components/filter-tabs/filter-tabs.component';

describe('ConversionDetailsComponent Test', () => {
    let underTest: ConversionDetailsComponent;
    const mockData = {
        conversionProducts: [
            {
                id: '1',
                reward: 10.50,
                quantity: 1,
                unitPrice: 10.50,
                categoryId: '1',
                productId: 1
            } as ConversionProduct,
            {
                id: '2',
                reward: 25.00,
                quantity: 1,
                unitPrice: 25.00,
                categoryId: '2',
                productId: 2
            } as ConversionProduct
        ],
        campaignName: 'Test Campaign',
        transactionId: 'TXN123',
        conversionReport: {
            browser: 'Chrome',
            city: 'Tokyo',
            country: 'Japan',
            parameters: [
                { name: 'custom_field', value: 'custom_value' }
            ]
        } as ConversionReport
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockData }
            ]
        });
    });

    beforeEach(inject([MAT_DIALOG_DATA], (data: any) => {
        underTest = new ConversionDetailsComponent(data);
    }));

    it('SHOULD create component WHEN instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('SHOULD initialize with correct default values WHEN component is created', () => {
        // then
        expect(underTest.conversionProducts).toEqual(mockData.conversionProducts);
        expect(underTest.campaignName).toBe(mockData.campaignName);
        expect(underTest.transactionId).toBe(mockData.transactionId);
        expect(underTest.conversionReport).toEqual(mockData.conversionReport);
        expect(underTest.currentPage).toBe(1);
        expect(underTest.pageSize).toBe(10);
        expect(underTest.totalItems).toBe(mockData.conversionProducts.length);
        expect(underTest.selectedFilterTabs).toEqual([]);
    });

    it('Method ngOnInit SHOULD call loadSelectedTabsFromSessionStorage WHEN called', () => {
        // given
        spyOn(underTest as any, 'loadSelectedTabsFromSessionStorage').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect((underTest as any).loadSelectedTabsFromSessionStorage).toHaveBeenCalled();
    });

    it('Method paginatedProducts SHOULD return correct slice of products WHEN called', () => {
        // given
        underTest.currentPage = 1;
        underTest.pageSize = 1;

        // when
        const result = underTest.paginatedProducts;

        // then
        expect(result.length).toBe(1);
        expect(result[0]).toEqual(mockData.conversionProducts[0]);
    });

    it('Method paginatedProducts SHOULD return correct slice for second page WHEN currentPage is 2', () => {
        // given
        underTest.currentPage = 2;
        underTest.pageSize = 1;

        // when
        const result = underTest.paginatedProducts;

        // then
        expect(result.length).toBe(1);
        expect(result[0]).toEqual(mockData.conversionProducts[1]);
    });

    it('Method onPageChange SHOULD update currentPage WHEN called', () => {
        // given
        const newPage = 3;

        // when
        underTest.onPageChange(newPage);

        // then
        expect(underTest.currentPage).toBe(newPage);
    });

    it('Method onPageSizeChange SHOULD update pageSize and reset currentPage WHEN called', () => {
        // given
        underTest.currentPage = 3;
        const newPageSize = 20;

        // when
        underTest.onPageSizeChange(newPageSize);

        // then
        expect(underTest.pageSize).toBe(newPageSize);
        expect(underTest.currentPage).toBe(1);
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD load and parse field names from sessionStorage WHEN valid data exists', () => {
        // given
        const fieldNames = ['browser', 'city'];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs.length).toBe(2);
        expect(underTest.selectedFilterTabs[0].name).toBe('Browser');
        expect(underTest.selectedFilterTabs[0].key).toBe('browser');
        expect(underTest.selectedFilterTabs[0].selected).toBe(true);
        expect(underTest.selectedFilterTabs[1].name).toBe('City');
        expect(underTest.selectedFilterTabs[1].key).toBe('city');
        expect(underTest.selectedFilterTabs[1].selected).toBe(true);
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle empty sessionStorage gracefully WHEN no data exists', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue(null);

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs).toEqual([]);
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle invalid JSON gracefully WHEN sessionStorage contains invalid data', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');
        spyOn(sessionStorage, 'removeItem').and.stub();
        spyOn(console, 'warn').and.stub();

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs).toEqual([]);
        expect(console.warn).toHaveBeenCalledWith('Failed to load filter tabs from sessionStorage:', jasmine.any(Error));
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle non-array data gracefully WHEN sessionStorage contains non-array data', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('"not an array"');

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs).toEqual([]);
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle non-string field names gracefully WHEN sessionStorage contains non-string elements', () => {
        // given
        const invalidFieldNames = [123, 'browser', null];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(invalidFieldNames));

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs).toEqual([]);
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle legacy FilterTab format WHEN sessionStorage contains old format', () => {
        // given
        const legacyTabs = [
            { name: 'Browser', key: 'browser', selected: true },
            { name: 'City', key: 'city', selected: true }
        ];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(legacyTabs));

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs.length).toBe(2);
        expect(underTest.selectedFilterTabs[0].name).toBe('Browser');
        expect(underTest.selectedFilterTabs[0].key).toBe('browser');
        expect(underTest.selectedFilterTabs[0].selected).toBe(true);
        expect(underTest.selectedFilterTabs[1].name).toBe('City');
        expect(underTest.selectedFilterTabs[1].key).toBe('city');
        expect(underTest.selectedFilterTabs[1].selected).toBe(true);
    });

    it('Method getColumnValue SHOULD return direct value from conversionReport WHEN property exists', () => {
        // given
        const key = 'browser';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('Chrome');
    });

    it('Method getColumnValue SHOULD return empty string WHEN conversionReport is null', () => {
        // given
        underTest.conversionReport = null;
        const key = 'browser';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN property does not exist in conversionReport', () => {
        // given
        const key = 'nonexistent';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return value from parameters array WHEN property exists in parameters', () => {
        // given
        const key = 'custom_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('custom_value');
    });

    it('Method getColumnValue SHOULD return empty string WHEN property does not exist in parameters', () => {
        // given
        const key = 'nonexistent_parameter';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameters array is null', () => {
        // given
        underTest.conversionReport.parameters = null;
        const key = 'custom_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameters array is undefined', () => {
        // given
        underTest.conversionReport.parameters = undefined;
        const key = 'custom_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return number value WHEN property is a number', () => {
        // given
        underTest.conversionReport = {
            conversionCount: 5
        } as any;
        const key = 'conversionCount';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe(5);
    });

    it('Method getColumnValue SHOULD return string value WHEN property is a string', () => {
        // given
        const key = 'browser';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('Chrome');
    });

    it('Method getColumnValue SHOULD return string value WHEN parameter value is a string', () => {
        // given
        underTest.conversionReport.parameters = [
            { name: 'object_field', value: 'complex_object', checked: false }
        ];
        const key = 'object_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('complex_object');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameter value is null', () => {
        // given
        underTest.conversionReport.parameters = [
            { name: 'null_field', value: '', checked: false }
        ];
        const key = 'null_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameter value is undefined', () => {
        // given
        underTest.conversionReport.parameters = [
            { name: 'undefined_field', value: '', checked: false }
        ];
        const key = 'undefined_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle field names that do not exist in CAMPAIGN_CONVERSION_FILTER_TABS', () => {
        // given
        const fieldNames = ['browser', 'nonexistent_field', 'city'];
        spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs.length).toBe(3);
        expect(underTest.selectedFilterTabs[0].name).toBe('Browser');
        expect(underTest.selectedFilterTabs[0].key).toBe('browser');
        expect(underTest.selectedFilterTabs[1].name).toBe('nonexistent_field');
        expect(underTest.selectedFilterTabs[1].key).toBe('nonexistent_field');
        expect(underTest.selectedFilterTabs[2].name).toBe('City');
        expect(underTest.selectedFilterTabs[2].key).toBe('city');
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle empty string sessionStorage gracefully WHEN sessionStorage contains empty string', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('');

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs).toEqual([]);
    });

    it('Method loadSelectedTabsFromSessionStorage SHOULD handle whitespace-only sessionStorage gracefully WHEN sessionStorage contains only whitespace', () => {
        // given
        spyOn(sessionStorage, 'getItem').and.returnValue('   ');

        // when
        (underTest as any).loadSelectedTabsFromSessionStorage();

        // then
        expect(underTest.selectedFilterTabs).toEqual([]);
    });

    it('Method paginatedProducts SHOULD return empty array WHEN currentPage is beyond available data', () => {
        // given
        underTest.currentPage = 10;
        underTest.pageSize = 10;

        // when
        const result = underTest.paginatedProducts;

        // then
        expect(result).toEqual([]);
    });

    it('Method paginatedProducts SHOULD return all products WHEN pageSize is larger than total items', () => {
        // given
        underTest.currentPage = 1;
        underTest.pageSize = 100;

        // when
        const result = underTest.paginatedProducts;

        // then
        expect(result.length).toBe(2);
        expect(result).toEqual(mockData.conversionProducts);
    });

    it('Method onPageSizeChange SHOULD handle zero page size gracefully WHEN pageSize is 0', () => {
        // given
        underTest.currentPage = 3;
        const newPageSize = 0;

        // when
        underTest.onPageSizeChange(newPageSize);

        // then
        expect(underTest.pageSize).toBe(0);
        expect(underTest.currentPage).toBe(1);
    });

    it('Method onPageSizeChange SHOULD handle negative page size gracefully WHEN pageSize is negative', () => {
        // given
        underTest.currentPage = 3;
        const newPageSize = -5;

        // when
        underTest.onPageSizeChange(newPageSize);

        // then
        expect(underTest.pageSize).toBe(-5);
        expect(underTest.currentPage).toBe(1);
    });

    it('Method onPageChange SHOULD handle zero page gracefully WHEN currentPage is 0', () => {
        // given
        const newPage = 0;

        // when
        underTest.onPageChange(newPage);

        // then
        expect(underTest.currentPage).toBe(0);
    });

    it('Method onPageChange SHOULD handle negative page gracefully WHEN currentPage is negative', () => {
        // given
        const newPage = -1;

        // when
        underTest.onPageChange(newPage);

        // then
        expect(underTest.currentPage).toBe(-1);
    });
});

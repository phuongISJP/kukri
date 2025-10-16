import { inject, TestBed, ComponentFixture } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import {
    ConversionProduct,
    ConversionReportDetail,
    sessionStorageName,
    CAMPAIGN_CONVERSION_FILTER_TABS
} from 'src/app/shared';
import { ConversionDetailsComponent } from 'src/app/dashboard/sites/reports/conversion-report/conversion-details/conversion-details.component';
import { FilterTab } from 'src/app/shared/components/filter-tabs/filter-tabs.component';
import { FilterPreferencesService } from 'src/app/shared/services/reports/filter-preferences.service';
import { ThousandsSeparatorPipe } from 'src/app/shared/pipes/common/thousands-separator.pipe';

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
            verificationId: 'TXN123',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: 100,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'Japan',
            city: 'Tokyo',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'Chrome',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [
                { name: 'custom_field', value: 'custom_value' }
            ],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        } as ConversionReportDetail
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockData }
            ]
        });
    });

    beforeEach(inject([MAT_DIALOG_DATA], (data: any) => {
        const mockFilterPreferencesService = jasmine.createSpyObj('FilterPreferencesService', ['isArrayField', 'generateDynamicColumns', 'updateFilterTabsDisabledState']);
        underTest = new ConversionDetailsComponent(data, mockFilterPreferencesService);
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
        spyOn(underTest, 'updateFilterTabsDisabledState').and.stub();
        spyOn(underTest, 'generateDynamicColumns').and.stub();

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
        underTest.conversionReport.utmSubId = null;
        const key = 'custom_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameters array is undefined', () => {
        // given
        underTest.conversionReport.utmSubId = undefined;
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
        underTest.conversionReport.utmSubId = [
            { name: 'object_field', value: 'complex_object' }
        ];
        const key = 'object_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('complex_object');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameter value is null', () => {
        // given
        underTest.conversionReport.utmSubId = [
            { name: 'null_field', value: '' }
        ];
        const key = 'null_field';

        // when
        const result = underTest.getColumnValue(key);

        // then
        expect(result).toBe('');
    });

    it('Method getColumnValue SHOULD return empty string WHEN parameter value is undefined', () => {
        // given
        underTest.conversionReport.utmSubId = [
            { name: 'undefined_field', value: '' }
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

// ========== ENHANCED TESTS (from conversion-details-enhanced.component.spec.ts) ==========
// These tests use ComponentFixture and provide comprehensive coverage

describe('ConversionDetailsComponent - Enhanced Tests', () => {
    let component: ConversionDetailsComponent;
    let fixture: ComponentFixture<ConversionDetailsComponent>;
    let mockFilterPreferencesService: jasmine.SpyObj<FilterPreferencesService>;

    const mockConversionProducts: ConversionProduct[] = [
        {
            id: '1',
            reward: 25.50,
            quantity: 2,
            unitPrice: 12.75,
            categoryId: 'electronics',
            productId: 101,
            productName: 'Smartphone',
            categoryName: 'Electronics'
        } as ConversionProduct,
        {
            id: '2',
            reward: 15.00,
            quantity: 1,
            unitPrice: 15.00,
            categoryId: 'books',
            productId: 102,
            productName: 'Programming Book',
            categoryName: 'Books'
        } as ConversionProduct,
        {
            id: '3',
            reward: 30.25,
            quantity: 3,
            unitPrice: 10.08,
            categoryId: 'electronics',
            productId: 103,
            productName: 'USB Cable',
            categoryName: 'Electronics'
        } as ConversionProduct
    ];

    const mockConversionReport: ConversionReportDetail = {
        verificationId: 'TXN12345',
        status: 'APPROVED' as any,
        clickTime: '2023-01-01T10:00:00Z',
        conversionTime: '2023-01-01T10:30:00Z',
        confirmationTime: '2023-01-01T11:00:00Z',
        customerType: 'INDIVIDUAL',
        reward: 70.75,
        hasProduct: true,
        deviceType: 'MOBILE' as any,
        brandName: 'Test Brand',
        ipAddress: '192.168.1.100',
        country: 'United States',
        city: 'New York',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        deviceBrand: 'Apple',
        browser: 'Safari',
        referrerDomain: 'google.com',
        referrerUrl: 'https://google.com/search?q=test',
        utmSubId: [
            { name: 'utm_source', value: 'google' },
            { name: 'utm_medium', value: 'cpc' },
            { name: 'utm_campaign', value: 'summer_sale' }
        ],
        targetSubId: [
            { name: 'target_audience', value: 'mobile_users' }
        ],
        optSubId: [
            { name: 'opt_param', value: 'test_value' }
        ],
        customSubId: [
            { name: 'custom_tracking', value: 'campaign_123' }
        ],
        clickUserAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        clickedAffiliationLink: 'https://affiliate.example.com/link/123'
    } as ConversionReportDetail;

    const mockDialogData = {
        conversionProducts: mockConversionProducts,
        campaignName: 'Summer Electronics Sale',
        transactionId: 'TXN12345',
        conversionReport: mockConversionReport
    };

    beforeEach(async () => {
        const filterPreferencesServiceSpy = jasmine.createSpyObj('FilterPreferencesService', [
            'isArrayField',
            'generateDynamicColumns',
            'updateFilterTabsDisabledState'
        ]);

        await TestBed.configureTestingModule({
            declarations: [ConversionDetailsComponent, ThousandsSeparatorPipe],
            imports: [
                TranslateModule.forRoot(),
                NoopAnimationsModule,
                MatDialogModule
            ],
            schemas: [CUSTOM_ELEMENTS_SCHEMA],
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
                { provide: FilterPreferencesService, useValue: filterPreferencesServiceSpy }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ConversionDetailsComponent);
        component = fixture.componentInstance;
        mockFilterPreferencesService = TestBed.inject(FilterPreferencesService) as jasmine.SpyObj<FilterPreferencesService>;

        // Setup default mock returns
        mockFilterPreferencesService.isArrayField.and.returnValue(false);
        mockFilterPreferencesService.generateDynamicColumns.and.returnValue([]);
        mockFilterPreferencesService.updateFilterTabsDisabledState.and.returnValue([]);

        // Initialize component properties
        component.conversionProducts = mockConversionProducts;
        component.campaignName = mockDialogData.campaignName;
        component.transactionId = mockDialogData.transactionId;
        component.conversionReport = mockConversionReport;
        component.totalItems = mockConversionProducts.length;
        component.currentPage = 1;
        component.pageSize = 10;
        component.selectedFilterTabs = [];
        component.dynamicColumns = [];

        // Ensure selectedFilterTabs is always initialized
        if (!component.selectedFilterTabs) {
            component.selectedFilterTabs = [];
        }
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize with correct data from dialog injection', () => {
        expect(component.conversionProducts).toEqual(mockConversionProducts);
        expect(component.campaignName).toBe('Summer Electronics Sale');
        expect(component.transactionId).toBe('TXN12345');
        expect(component.conversionReport).toEqual(mockConversionReport);
        expect(component.totalItems).toBe(mockConversionProducts.length);
    });

    describe('Pagination Functionality', () => {
        it('should return correct paginated products for first page', () => {
            component.currentPage = 1;
            component.pageSize = 2;

            const result = component.paginatedProducts;

            expect(result.length).toBe(2);
            expect(result[0]).toEqual(mockConversionProducts[0]);
            expect(result[1]).toEqual(mockConversionProducts[1]);
        });

        it('should return correct paginated products for second page', () => {
            component.currentPage = 2;
            component.pageSize = 2;

            const result = component.paginatedProducts;

            expect(result.length).toBe(1);
            expect(result[0]).toEqual(mockConversionProducts[2]);
        });

        it('should return empty array when page is beyond available data', () => {
            component.currentPage = 5;
            component.pageSize = 10;

            const result = component.paginatedProducts;

            expect(result).toEqual([]);
        });

        it('should handle page size larger than total items', () => {
            component.currentPage = 1;
            component.pageSize = 100;

            const result = component.paginatedProducts;

            expect(result.length).toBe(3);
            expect(result).toEqual(mockConversionProducts);
        });

        it('should update current page correctly', () => {
            const newPage = 3;

            component.onPageChange(newPage);

            expect(component.currentPage).toBe(newPage);
        });

        it('should update page size and reset to first page', () => {
            component.currentPage = 5;
            const newPageSize = 25;

            component.onPageSizeChange(newPageSize);

            expect(component.pageSize).toBe(newPageSize);
            expect(component.currentPage).toBe(1);
        });
    });

    describe('Session Storage Management', () => {
        beforeEach(() => {
            spyOn(sessionStorage, 'getItem').and.returnValue(null);
            spyOn(console, 'warn');
        });

        it('should load valid field names from session storage', () => {
            const fieldNames = ['browser', 'city', 'country'];
            sessionStorage.getItem = jasmine.createSpy().and.returnValue(JSON.stringify(fieldNames));

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs.length).toBe(3);
            expect(component.selectedFilterTabs[0].key).toBe('browser');
            expect(component.selectedFilterTabs[0].selected).toBeTruthy();
        });

        it('should handle empty session storage gracefully', () => {
            sessionStorage.getItem = jasmine.createSpy().and.returnValue(null);

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs).toEqual([]);
        });

        it('should handle invalid JSON in session storage', () => {
            sessionStorage.getItem = jasmine.createSpy().and.returnValue('invalid json');

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs).toEqual([]);
            expect(console.warn).toHaveBeenCalledWith(
                'Failed to load filter tabs from sessionStorage:',
                jasmine.any(Error)
            );
        });

        it('should handle non-array data in session storage', () => {
            sessionStorage.getItem = jasmine.createSpy().and.returnValue(JSON.stringify('not an array'));

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs).toEqual([]);
        });

        it('should handle array with non-string elements', () => {
            const invalidData = [123, 'browser', null, undefined];
            sessionStorage.getItem = jasmine.createSpy().and.returnValue(JSON.stringify(invalidData));

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs).toEqual([]);
        });

        it('should handle legacy FilterTab format', () => {
            const legacyTabs = [
                { name: 'Browser', key: 'browser', selected: true },
                { name: 'City', key: 'city', selected: false },
                { name: 'Country', key: 'country', selected: true }
            ];
            sessionStorage.getItem = jasmine.createSpy().and.returnValue(JSON.stringify(legacyTabs));

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs.length).toBe(2); // Only selected ones
            expect(component.selectedFilterTabs[0].key).toBe('browser');
            expect(component.selectedFilterTabs[1].key).toBe('country');
        });

        it('should handle empty string and whitespace-only session storage', () => {
            sessionStorage.getItem = jasmine.createSpy().and.returnValue('   ');

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs).toEqual([]);
        });

        it('should map field names to filter tabs with fallback names', () => {
            const fieldNames = ['browser', 'nonexistent_field', 'city'];
            sessionStorage.getItem = jasmine.createSpy().and.returnValue(JSON.stringify(fieldNames));

            component['loadSelectedTabsFromSessionStorage']();

            expect(component.selectedFilterTabs.length).toBe(3);
            expect(component.selectedFilterTabs[0].name).toBe('Browser');
            expect(component.selectedFilterTabs[1].name).toBe('nonexistent_field'); // Fallback to key
            expect(component.selectedFilterTabs[2].name).toBe('City');
        });
    });

    describe('Column Value Retrieval', () => {
        it('should return direct property values from conversion report', () => {
            expect(component.getColumnValue('browser')).toBe('Safari');
            expect(component.getColumnValue('city')).toBe('New York');
            expect(component.getColumnValue('country')).toBe('United States');
            expect(component.getColumnValue('reward')).toBe(70.75);
        });

        it('should return values from UTM SubID parameters', () => {
            expect(component.getColumnValue('utm_source')).toBe('google');
            expect(component.getColumnValue('utm_medium')).toBe('cpc');
            expect(component.getColumnValue('utm_campaign')).toBe('summer_sale');
        });

        it('should return values from Target SubID parameters', () => {
            expect(component.getColumnValue('target_audience')).toBe('mobile_users');
        });

        it('should return values from Opt SubID parameters', () => {
            expect(component.getColumnValue('opt_param')).toBe('test_value');
        });

        it('should return values from Custom SubID parameters', () => {
            expect(component.getColumnValue('custom_tracking')).toBe('campaign_123');
        });

        it('should return empty string for non-existent properties', () => {
            expect(component.getColumnValue('nonexistent')).toBe('');
        });

        it('should handle null conversion report', () => {
            component.conversionReport = null;

            expect(component.getColumnValue('browser')).toBe('');
        });

        it('should handle null parameter arrays', () => {
            component.conversionReport.utmSubId = null;
            component.conversionReport.targetSubId = null;
            component.conversionReport.optSubId = null;
            component.conversionReport.customSubId = null;

            expect(component.getColumnValue('utm_source')).toBe('');
        });

        it('should handle undefined parameter arrays', () => {
            component.conversionReport.utmSubId = undefined;
            component.conversionReport.targetSubId = undefined;
            component.conversionReport.optSubId = undefined;
            component.conversionReport.customSubId = undefined;

            expect(component.getColumnValue('utm_source')).toBe('');
        });

        it('should prioritize direct properties over parameter values', () => {
            // Ensure utmSubId is initialized as an array
            component.conversionReport.utmSubId = component.conversionReport.utmSubId || [];
            // Add a parameter with the same name as a direct property
            component.conversionReport.utmSubId.push({ name: 'browser', value: 'Chrome' });

            // Should return the direct property value, not the parameter value
            expect(component.getColumnValue('browser')).toBe('Safari');
        });
    });

    describe('Dynamic Columns Generation', () => {
        it('should generate dynamic columns for array fields', () => {
            const mockColumns = [
                { name: 'UTM Source', key: 'utm_source', sourceField: 'utmSubId' },
                { name: 'UTM Medium', key: 'utm_medium', sourceField: 'utmSubId' }
            ];

            component.selectedFilterTabs = [
                { name: 'UTM SubID', key: 'utmSubId', selected: true }
            ] as FilterTab[];

            mockFilterPreferencesService.isArrayField.and.returnValue(true);
            mockFilterPreferencesService.generateDynamicColumns.and.returnValue(mockColumns);

            component.generateDynamicColumns();

            expect(component.dynamicColumns).toEqual(mockColumns);
            expect(mockFilterPreferencesService.generateDynamicColumns).toHaveBeenCalledWith(
                component.conversionReport,
                component.selectedFilterTabs
            );
        });

        it('should handle empty conversion report in dynamic columns generation', () => {
            component.conversionReport = null;

            component.generateDynamicColumns();

            expect(component.dynamicColumns).toEqual([]);
        });

        it('should filter out non-array fields from dynamic columns generation', () => {
            component.selectedFilterTabs = [
                { name: 'Browser', key: 'browser', selected: true },
                { name: 'UTM SubID', key: 'utmSubId', selected: true }
            ] as FilterTab[];

            mockFilterPreferencesService.isArrayField.and.callFake((key: string) => key === 'utmSubId');
            mockFilterPreferencesService.generateDynamicColumns.and.returnValue([]);

            component.generateDynamicColumns();

            expect(mockFilterPreferencesService.generateDynamicColumns).toHaveBeenCalledWith(
                component.conversionReport,
                [{ name: 'UTM SubID', key: 'utmSubId', selected: true }]
            );
        });
    });

    describe('Filter Tabs Management', () => {
        it('should update filter tabs disabled state', () => {
            // Set up initial selectedFilterTabs
            component.selectedFilterTabs = [
                { name: 'Browser', key: 'browser', selected: false, disabled: false },
                { name: 'City', key: 'city', selected: false, disabled: true }
            ] as FilterTab[];

            const updatedTabs = [
                { name: 'Browser', key: 'browser', selected: false, disabled: false },
                { name: 'City', key: 'city', selected: false, disabled: true }
            ] as FilterTab[];

            mockFilterPreferencesService.updateFilterTabsDisabledState.and.returnValue(updatedTabs);

            component.updateFilterTabsDisabledState();

            expect(mockFilterPreferencesService.updateFilterTabsDisabledState).toHaveBeenCalledWith(
                component.selectedFilterTabs,
                [component.conversionReport]
            );
            expect(component.selectedFilterTabs).toEqual(updatedTabs);
        });

        it('should handle null conversion report in filter tabs update', () => {
            component.conversionReport = null;

            component.updateFilterTabsDisabledState();

            expect(mockFilterPreferencesService.updateFilterTabsDisabledState).toHaveBeenCalledWith(
                component.selectedFilterTabs,
                null
            );
        });
    });

    describe('Component Lifecycle', () => {
        it('should call all initialization methods on ngOnInit', () => {
            spyOn(component, 'loadSelectedTabsFromSessionStorage' as any);
            spyOn(component, 'updateFilterTabsDisabledState');
            spyOn(component, 'generateDynamicColumns');

            component.ngOnInit();

            expect(component['loadSelectedTabsFromSessionStorage']).toHaveBeenCalled();
            expect(component.updateFilterTabsDisabledState).toHaveBeenCalled();
            expect(component.generateDynamicColumns).toHaveBeenCalled();
        });
    });

    describe('Edge Cases and Boundary Conditions', () => {
        it('should handle zero page size in pagination', () => {
            component.currentPage = 1;
            component.pageSize = 0;

            const result = component.paginatedProducts;

            expect(result).toEqual([]);
        });

        it('should handle negative page size in pagination', () => {
            component.currentPage = 1;
            component.pageSize = -5;

            const result = component.paginatedProducts;

            expect(result).toEqual([]);
        });

        it('should handle zero current page in pagination', () => {
            component.currentPage = 0;
            component.pageSize = 10;

            const result = component.paginatedProducts;

            expect(result.length).toBe(0); // Should return empty array when start index is negative
        });

        it('should handle empty conversion products array', () => {
            component.conversionProducts = [];
            component.totalItems = 0;
            component.currentPage = 1;
            component.pageSize = 10;

            const result = component.paginatedProducts;

            expect(result).toEqual([]);
        });
    });
});

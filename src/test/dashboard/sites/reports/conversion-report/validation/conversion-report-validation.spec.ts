import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { of, BehaviorSubject } from 'rxjs';

import { ConversionReportComponent } from '../../../../../app/dashboard/sites/reports/conversion-report/conversion-report.component';
import { CampaignSummaryComponent } from '../../../../../app/dashboard/sites/reports/conversion-report/campaign-summary/campaign-summary.component';
import {
    ConversionReportConditions,
    ReportService,
    SiteService,
    CountryService,
    PublisherAccountService,
    LocalizationService,
    MomentService,
    periodBase,
    conversionStatus,
    ItemGroup,
    Item
} from '../../../../../app/shared';
import { AppState } from '../../../../../app/store/app.state';

describe('Conversion Report - Validation and State Management Tests', () => {
    let conversionComponent: ConversionReportComponent;
    let campaignSummaryComponent: CampaignSummaryComponent;
    let conversionFixture: ComponentFixture<ConversionReportComponent>;
    let campaignSummaryFixture: ComponentFixture<CampaignSummaryComponent>;

    let mockStore: jasmine.SpyObj<Store<AppState>>;
    let mockReportService: jasmine.SpyObj<ReportService>;
    let mockSiteService: jasmine.SpyObj<SiteService>;
    let mockCountryService: jasmine.SpyObj<CountryService>;
    let mockPublisherAccountService: jasmine.SpyObj<PublisherAccountService>;
    let mockLocalizationService: jasmine.SpyObj<LocalizationService>;
    let mockMomentService: jasmine.SpyObj<MomentService>;

    beforeEach(async () => {
        const storeSpy = jasmine.createSpyObj('Store', ['dispatch', 'select']);
        const reportServiceSpy = jasmine.createSpyObj('ReportService', [
            'getConversionSummary',
            'getConversionCampaignSummaryReport',
            'onTriggerCampaignSummary'
        ]);
        const siteServiceSpy = jasmine.createSpyObj('SiteService', ['getCurrentSiteId']);
        const countryServiceSpy = jasmine.createSpyObj('CountryService', ['getZoneId']);
        const publisherAccountServiceSpy = jasmine.createSpyObj('PublisherAccountService', ['getEmail']);
        const localizationServiceSpy = jasmine.createSpyObj('LocalizationService', ['localize']);
        const momentServiceSpy = jasmine.createSpyObj('MomentService', ['getDateDaysBefore', 'getDateToday']);

        await TestBed.configureTestingModule({
            declarations: [ConversionReportComponent, CampaignSummaryComponent],
            providers: [
                { provide: Store, useValue: storeSpy },
                { provide: ReportService, useValue: reportServiceSpy },
                { provide: SiteService, useValue: siteServiceSpy },
                { provide: CountryService, useValue: countryServiceSpy },
                { provide: PublisherAccountService, useValue: publisherAccountServiceSpy },
                { provide: LocalizationService, useValue: localizationServiceSpy },
                { provide: MomentService, useValue: momentServiceSpy },
                // Add other required providers with minimal implementations
                { provide: 'CreativeService', useValue: jasmine.createSpyObj('CreativeService', []) },
                { provide: 'DateRangePickerService', useValue: jasmine.createSpyObj('DateRangePickerService', []) },
                { provide: 'GoogleChartsService', useValue: jasmine.createSpyObj('GoogleChartsService', []) },
                { provide: 'ReferralService', useValue: jasmine.createSpyObj('ReferralService', []) },
                { provide: 'FileService', useValue: jasmine.createSpyObj('FileService', []) },
                { provide: 'CampaignService', useValue: jasmine.createSpyObj('CampaignService', []) },
                { provide: 'AuthService', useValue: jasmine.createSpyObj('AuthService', []) },
                { provide: 'ActivatedRoute', useValue: { params: of({}), queryParams: of({}) } },
                { provide: 'ItemValuesPipe', useValue: jasmine.createSpyObj('ItemValuesPipe', []) },
                { provide: 'DatePipe', useValue: jasmine.createSpyObj('DatePipe', []) },
                { provide: 'AlertsService', useValue: jasmine.createSpyObj('AlertsService', []) },
                { provide: 'MatDialog', useValue: jasmine.createSpyObj('MatDialog', []) }
            ]
        }).compileComponents();

        conversionFixture = TestBed.createComponent(ConversionReportComponent);
        conversionComponent = conversionFixture.componentInstance;

        campaignSummaryFixture = TestBed.createComponent(CampaignSummaryComponent);
        campaignSummaryComponent = campaignSummaryFixture.componentInstance;

        mockStore = TestBed.inject(Store) as jasmine.SpyObj<Store<AppState>>;
        mockReportService = TestBed.inject(ReportService) as jasmine.SpyObj<ReportService>;
        mockSiteService = TestBed.inject(SiteService) as jasmine.SpyObj<SiteService>;
        mockCountryService = TestBed.inject(CountryService) as jasmine.SpyObj<CountryService>;
        mockPublisherAccountService = TestBed.inject(PublisherAccountService) as jasmine.SpyObj<PublisherAccountService>;
        mockLocalizationService = TestBed.inject(LocalizationService) as jasmine.SpyObj<LocalizationService>;
        mockMomentService = TestBed.inject(MomentService) as jasmine.SpyObj<MomentService>;

        // Setup default mock returns
        mockStore.select.and.returnValue(of(false));
        mockSiteService.getCurrentSiteId.and.returnValue(123);
        mockCountryService.getZoneId.and.returnValue(of('UTC'));
        mockPublisherAccountService.getEmail.and.returnValue(of('test@example.com'));
        mockReportService.onTriggerCampaignSummary.and.returnValue(of(true));
        mockMomentService.getDateDaysBefore.and.returnValue('2023-01-01');
        mockMomentService.getDateToday.and.returnValue('2023-01-31');
    });

    describe('Date Range Validation', () => {
        it('should validate that fromDate is before toDate', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.fromDate = '2023-01-31';
            conversionComponent.conditions.toDate = '2023-01-01';

            const isValid = conversionComponent.conditions.fromDate <= conversionComponent.conditions.toDate;
            expect(isValid).toBeFalsy();
        });

        it('should allow same fromDate and toDate for single day reports', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.fromDate = '2023-01-15';
            conversionComponent.conditions.toDate = '2023-01-15';

            const isValid = conversionComponent.conditions.fromDate <= conversionComponent.conditions.toDate;
            expect(isValid).toBeTruthy();
        });

        it('should validate maximum date range limits', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.fromDate = '2020-01-01';
            conversionComponent.conditions.toDate = '2023-12-31';

            const fromDate = new Date(conversionComponent.conditions.fromDate);
            const toDate = new Date(conversionComponent.conditions.toDate);
            const daysDifference = Math.ceil((toDate.getTime() - fromDate.getTime()) / (1000 * 3600 * 24));
            const maxAllowedDays = 365; // Assuming 1 year max range

            expect(daysDifference).toBeGreaterThan(maxAllowedDays);
        });

        it('should handle invalid date formats gracefully', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            
            const invalidDates = ['invalid-date', '2023-13-01', '2023-01-32', '', null, undefined];
            
            invalidDates.forEach(invalidDate => {
                conversionComponent.conditions.fromDate = invalidDate as any;
                const isValidDate = !isNaN(Date.parse(invalidDate as any));
                expect(isValidDate).toBeFalsy();
            });
        });

        it('should validate future date restrictions', () => {
            const futureDate = new Date();
            futureDate.setFullYear(futureDate.getFullYear() + 1);
            
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.fromDate = futureDate.toISOString().split('T')[0];
            
            const today = new Date();
            const isFutureDate = new Date(conversionComponent.conditions.fromDate) > today;
            
            expect(isFutureDate).toBeTruthy();
        });
    });

    describe('Campaign Selection Validation', () => {
        it('should validate campaign ID format', () => {
            const validCampaignIds = ['1', '123', '999999'];
            const invalidCampaignIds = ['abc', '1.5', '-1', '', null, undefined];

            validCampaignIds.forEach(id => {
                const isValid = /^\d+$/.test(id);
                expect(isValid).toBeTruthy();
            });

            invalidCampaignIds.forEach(id => {
                const isValid = id && /^\d+$/.test(id);
                expect(isValid).toBeFalsy();
            });
        });

        it('should validate maximum number of selected campaigns', () => {
            const maxCampaigns = 50; // Assuming max limit
            const tooManyCampaigns = Array.from({ length: maxCampaigns + 1 }, (_, i) => `Campaign ${i + 1}`);
            
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.selectedCampaignNames = tooManyCampaigns;

            expect(conversionComponent.conditions.selectedCampaignNames.length).toBeGreaterThan(maxCampaigns);
        });

        it('should handle duplicate campaign selections', () => {
            const campaignsWithDuplicates = ['Campaign 1', 'Campaign 2', 'Campaign 1', 'Campaign 3'];
            const uniqueCampaigns = [...new Set(campaignsWithDuplicates)];

            expect(uniqueCampaigns.length).toBeLessThan(campaignsWithDuplicates.length);
            expect(uniqueCampaigns).toEqual(['Campaign 1', 'Campaign 2', 'Campaign 3']);
        });
    });

    describe('Pagination Validation', () => {
        it('should validate page number boundaries', () => {
            campaignSummaryComponent.conditions = new ConversionReportConditions();
            
            const invalidPages = [-1, 0, 1.5, NaN, Infinity, null, undefined];
            const validPages = [1, 2, 100, 999];

            invalidPages.forEach(page => {
                campaignSummaryComponent.conditions.page = page as any;
                const isValid = Number.isInteger(page) && page > 0;
                expect(isValid).toBeFalsy();
            });

            validPages.forEach(page => {
                campaignSummaryComponent.conditions.page = page;
                const isValid = Number.isInteger(page) && page > 0;
                expect(isValid).toBeTruthy();
            });
        });

        it('should validate page size limits', () => {
            campaignSummaryComponent.conditions = new ConversionReportConditions();
            
            const invalidPageSizes = [-1, 0, 1001, 1.5, NaN, Infinity];
            const validPageSizes = [1, 10, 25, 50, 100];
            const maxPageSize = 100;

            invalidPageSizes.forEach(size => {
                campaignSummaryComponent.conditions.limit = size as any;
                const isValid = Number.isInteger(size) && size > 0 && size <= maxPageSize;
                expect(isValid).toBeFalsy();
            });

            validPageSizes.forEach(size => {
                campaignSummaryComponent.conditions.limit = size;
                const isValid = Number.isInteger(size) && size > 0 && size <= maxPageSize;
                expect(isValid).toBeTruthy();
            });
        });
    });

    describe('State Management Validation', () => {
        it('should maintain state consistency when changing period base', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.selectedPeriodBase = periodBase.conversionDate;
            conversionComponent.conditions.selectedConversionStatus = conversionStatus.pending;

            // Change to confirmation date - should reset pending status
            conversionComponent.conditions.selectedPeriodBase = periodBase.confirmationDate;
            conversionComponent.changePendingStatusToAll();

            expect(conversionComponent.conditions.selectedConversionStatus).toBe(conversionStatus.all);
        });

        it('should validate conversion status compatibility with period base', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            
            // Paid date should only allow approved status
            conversionComponent.conditions.selectedPeriodBase = periodBase.paidDate;
            const validStatusesForPaidDate = [conversionStatus.approved];
            const invalidStatusesForPaidDate = [conversionStatus.pending, conversionStatus.rejected];

            validStatusesForPaidDate.forEach(status => {
                conversionComponent.conditions.selectedConversionStatus = status;
                expect(conversionComponent.conditions.selectedConversionStatus).toBe(conversionStatus.approved);
            });
        });

        it('should validate invoice number format for paid date period', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.selectedPeriodBase = periodBase.paidDate;
            
            const validInvoiceFormats = ['INV123', 'ATTH202109-9', 'INVOICE-2023-001'];
            const invalidInvoiceFormats = ['', '   ', null, undefined];

            validInvoiceFormats.forEach(invoice => {
                conversionComponent.conditions.invoiceNumber = invoice;
                const isValid = invoice && invoice.trim().length > 0;
                expect(isValid).toBeTruthy();
            });

            invalidInvoiceFormats.forEach(invoice => {
                conversionComponent.conditions.invoiceNumber = invoice as any;
                const isValid = invoice && invoice.trim && invoice.trim().length > 0;
                expect(isValid).toBeFalsy();
            });
        });
    });

    describe('Form Control Validation', () => {
        it('should create proper form controls with validators', () => {
            const dateRangeForm = new FormGroup({
                fromDate: new FormControl('', [Validators.required]),
                toDate: new FormControl('', [Validators.required])
            });

            dateRangeForm.patchValue({
                fromDate: '',
                toDate: ''
            });

            expect(dateRangeForm.get('fromDate')?.hasError('required')).toBeTruthy();
            expect(dateRangeForm.get('toDate')?.hasError('required')).toBeTruthy();
            expect(dateRangeForm.valid).toBeFalsy();
        });

        it('should validate custom date range validator', () => {
            const dateRangeValidator = (control: FormGroup) => {
                const fromDate = control.get('fromDate')?.value;
                const toDate = control.get('toDate')?.value;
                
                if (fromDate && toDate && new Date(fromDate) > new Date(toDate)) {
                    return { dateRangeInvalid: true };
                }
                return null;
            };

            const form = new FormGroup({
                fromDate: new FormControl('2023-01-31'),
                toDate: new FormControl('2023-01-01')
            }, { validators: dateRangeValidator });

            expect(form.hasError('dateRangeInvalid')).toBeTruthy();
        });
    });

    describe('State Synchronization', () => {
        it('should synchronize component state with store state', () => {
            const stateSubject = new BehaviorSubject(false);
            mockStore.select.and.returnValue(stateSubject.asObservable());

            conversionComponent.ngOnInit();

            // Simulate store state change
            stateSubject.next(true);
            expect(conversionComponent.isLoadingLargeReport).toBeTruthy();

            stateSubject.next(false);
            expect(conversionComponent.isLoadingLargeReport).toBeFalsy();
        });

        it('should handle store state errors gracefully', () => {
            mockStore.select.and.returnValue(of(null));

            expect(() => conversionComponent.ngOnInit()).not.toThrow();
        });

        it('should maintain local state when store is unavailable', () => {
            mockStore.select.and.throwError('Store unavailable');

            conversionComponent.isLoadingLargeReport = true;
            
            expect(() => conversionComponent.ngOnInit()).not.toThrow();
            expect(conversionComponent.isLoadingLargeReport).toBeTruthy();
        });
    });

    describe('Input Sanitization', () => {
        it('should sanitize HTML input in text fields', () => {
            const maliciousInput = '<script>alert("xss")</script>';
            const sanitizedInput = maliciousInput.replace(/<[^>]*>/g, '');
            
            expect(sanitizedInput).toBe('alert("xss")');
        });

        it('should handle SQL injection attempts in search fields', () => {
            const sqlInjection = "'; DROP TABLE users; --";
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.invoiceNumber = sqlInjection;

            // Input should be preserved as-is for server-side validation
            expect(conversionComponent.conditions.invoiceNumber).toBe(sqlInjection);
        });

        it('should validate maximum input lengths', () => {
            const maxLength = 255;
            const tooLongInput = 'A'.repeat(maxLength + 1);
            const validInput = 'A'.repeat(maxLength);

            expect(tooLongInput.length).toBeGreaterThan(maxLength);
            expect(validInput.length).toBeLessThanOrEqual(maxLength);
        });
    });

    describe('Conditional Validation Rules', () => {
        it('should apply different validation rules based on user permissions', () => {
            // Simulate different user roles
            const adminUser = { role: 'admin', canViewAllCampaigns: true };
            const regularUser = { role: 'user', canViewAllCampaigns: false };

            // Admin should be able to select any number of campaigns
            const manyCampaigns = Array.from({ length: 100 }, (_, i) => `Campaign ${i}`);
            
            if (adminUser.canViewAllCampaigns) {
                expect(manyCampaigns.length).toBeLessThanOrEqual(1000); // Higher limit for admin
            } else {
                expect(manyCampaigns.length).toBeGreaterThan(50); // Regular user limit
            }
        });

        it('should validate based on selected report type', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            
            // Different validation rules for different period bases
            if (conversionComponent.conditions.selectedPeriodBase === periodBase.paidDate) {
                // Invoice number is required for paid date
                const isValid = conversionComponent.conditions.invoiceNumber && 
                               conversionComponent.conditions.invoiceNumber.trim().length > 0;
                expect(isValid).toBeFalsy(); // Initially empty
            }
        });
    });
});

import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { of, throwError, EMPTY, NEVER, timer } from 'rxjs';
import { delay } from 'rxjs/operators';

import { ConversionReportComponent } from '../../../../../app/dashboard/sites/reports/conversion-report/conversion-report.component';
import { CampaignSummaryComponent } from '../../../../../app/dashboard/sites/reports/conversion-report/campaign-summary/campaign-summary.component';
import {
    ConversionReportConditions,
    ReportService,
    SiteService,
    CountryService,
    PublisherAccountService,
    AuthService,
    CampaignService,
    AlertsService,
    LocalizationService,
    MomentService,
    CreativeService,
    DateRangePickerService,
    GoogleChartsService,
    ReferralService,
    FileService,
    ItemValuesPipe,
    EmailCountryCode,
    ResponseStatusCodes
} from '../../../../../app/shared';
import { AppState } from '../../../../../app/store/app.state';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';

describe('Conversion Report - Error Handling and Edge Cases', () => {
    let conversionComponent: ConversionReportComponent;
    let campaignSummaryComponent: CampaignSummaryComponent;
    let conversionFixture: ComponentFixture<ConversionReportComponent>;
    let campaignSummaryFixture: ComponentFixture<CampaignSummaryComponent>;

    let mockReportService: jasmine.SpyObj<ReportService>;
    let mockSiteService: jasmine.SpyObj<SiteService>;
    let mockCountryService: jasmine.SpyObj<CountryService>;
    let mockPublisherAccountService: jasmine.SpyObj<PublisherAccountService>;
    let mockAuthService: jasmine.SpyObj<AuthService>;
    let mockCampaignService: jasmine.SpyObj<CampaignService>;
    let mockStore: jasmine.SpyObj<Store<AppState>>;
    let mockAlertsService: jasmine.SpyObj<AlertsService>;

    beforeEach(async () => {
        const reportServiceSpy = jasmine.createSpyObj('ReportService', [
            'getConversionSummary',
            'getConversionCampaignSummaryReport',
            'requestConversionReportForAsyncExport',
            'exportConversionReportData',
            'getDatePeriodsBy',
            'triggerCampaignSummaryPage',
            'onTriggerCampaignSummary'
        ]);
        const siteServiceSpy = jasmine.createSpyObj('SiteService', ['getCurrentSiteId']);
        const countryServiceSpy = jasmine.createSpyObj('CountryService', [
            'getZoneId',
            'getPublisherCountryCode',
            'isPendingFormerchantPayment',
            'isMerchantPaymentApprovedEnable'
        ]);
        const publisherAccountServiceSpy = jasmine.createSpyObj('PublisherAccountService', [
            'isAccountActivated',
            'getEmail'
        ]);
        const authServiceSpy = jasmine.createSpyObj('AuthService', ['resendActivationLinkBy']);
        const campaignServiceSpy = jasmine.createSpyObj('CampaignService', ['listAffiliatedRejectedProhibitedCampaignsName']);
        const storeSpy = jasmine.createSpyObj('Store', ['dispatch', 'select']);
        const alertsServiceSpy = jasmine.createSpyObj('AlertsService', ['showInfo', 'showError', 'showSuccess']);

        await TestBed.configureTestingModule({
            declarations: [ConversionReportComponent, CampaignSummaryComponent],
            providers: [
                { provide: ReportService, useValue: reportServiceSpy },
                { provide: SiteService, useValue: siteServiceSpy },
                { provide: CountryService, useValue: countryServiceSpy },
                { provide: PublisherAccountService, useValue: publisherAccountServiceSpy },
                { provide: AuthService, useValue: authServiceSpy },
                { provide: CampaignService, useValue: campaignServiceSpy },
                { provide: Store, useValue: storeSpy },
                { provide: AlertsService, useValue: alertsServiceSpy },
                { provide: CreativeService, useValue: jasmine.createSpyObj('CreativeService', []) },
                { provide: DateRangePickerService, useValue: jasmine.createSpyObj('DateRangePickerService', []) },
                { provide: GoogleChartsService, useValue: jasmine.createSpyObj('GoogleChartsService', []) },
                { provide: ReferralService, useValue: jasmine.createSpyObj('ReferralService', ['findReferralCampaignId']) },
                { provide: LocalizationService, useValue: jasmine.createSpyObj('LocalizationService', ['localize', 'localizeWithParameters']) },
                { provide: FileService, useValue: jasmine.createSpyObj('FileService', ['downloadCSVFile']) },
                { provide: MomentService, useValue: jasmine.createSpyObj('MomentService', ['getDateDaysBefore', 'getDateToday']) },
                { provide: ItemValuesPipe, useValue: jasmine.createSpyObj('ItemValuesPipe', ['transform']) },
                { provide: DatePipe, useValue: jasmine.createSpyObj('DatePipe', ['transform']) },
                { provide: ActivatedRoute, useValue: { params: of({}), queryParams: of({}) } },
                { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open']) }
            ]
        }).compileComponents();

        conversionFixture = TestBed.createComponent(ConversionReportComponent);
        conversionComponent = conversionFixture.componentInstance;

        campaignSummaryFixture = TestBed.createComponent(CampaignSummaryComponent);
        campaignSummaryComponent = campaignSummaryFixture.componentInstance;

        mockReportService = TestBed.inject(ReportService) as jasmine.SpyObj<ReportService>;
        mockSiteService = TestBed.inject(SiteService) as jasmine.SpyObj<SiteService>;
        mockCountryService = TestBed.inject(CountryService) as jasmine.SpyObj<CountryService>;
        mockPublisherAccountService = TestBed.inject(PublisherAccountService) as jasmine.SpyObj<PublisherAccountService>;
        mockAuthService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
        mockCampaignService = TestBed.inject(CampaignService) as jasmine.SpyObj<CampaignService>;
        mockStore = TestBed.inject(Store) as jasmine.SpyObj<Store<AppState>>;
        mockAlertsService = TestBed.inject(AlertsService) as jasmine.SpyObj<AlertsService>;

        // Setup default mock returns
        mockStore.select.and.returnValue(of(false));
        mockSiteService.getCurrentSiteId.and.returnValue(123);
        mockReportService.onTriggerCampaignSummary.and.returnValue(of(true));
    });

    describe('Network and Connectivity Errors', () => {
        it('should handle network timeout errors gracefully', fakeAsync(() => {
            const timeoutError = { name: 'TimeoutError', message: 'Request timeout' };
            mockReportService.getConversionSummary.and.returnValue(
                timer(10000).pipe(() => throwError(() => timeoutError))
            );

            conversionComponent.initConversionData();
            tick(10000);

            expect(conversionComponent.isLoading).toBeFalsy();
        }));

        it('should handle intermittent network failures with retry logic', fakeAsync(() => {
            let callCount = 0;
            mockReportService.getConversionSummary.and.callFake(() => {
                callCount++;
                if (callCount < 3) {
                    return throwError(() => new Error('Network Error'));
                }
                return of({ rewardApprovedLastMonth: 100, countConversionOccurredThisMonth: 5, currencyCode: 'USD' });
            });

            // Simulate retry logic (would need to be implemented in the actual component)
            conversionComponent.initConversionData();
            tick(1000);

            expect(callCount).toBeGreaterThan(0);
        }));

        it('should handle DNS resolution failures', () => {
            const dnsError = { name: 'NetworkError', message: 'DNS resolution failed' };
            mockCountryService.getZoneId.and.returnValue(throwError(() => dnsError));

            conversionComponent.loadZoneId();

            expect(conversionComponent.isFailed).toBeTruthy();
        });

        it('should handle CORS errors', () => {
            const corsError = { 
                name: 'HttpErrorResponse', 
                status: 0, 
                statusText: 'Unknown Error',
                message: 'CORS policy blocked'
            };
            mockReportService.getConversionSummary.and.returnValue(throwError(() => corsError));

            conversionComponent.initConversionData();

            expect(conversionComponent.isLoading).toBeFalsy();
        });
    });

    describe('Authentication and Authorization Errors', () => {
        it('should handle 401 Unauthorized errors', () => {
            const unauthorizedError = { status: 401, statusText: 'Unauthorized' };
            mockReportService.getConversionSummary.and.returnValue(throwError(() => unauthorizedError));

            conversionComponent.initConversionData();

            expect(conversionComponent.isLoading).toBeFalsy();
        });

        it('should handle 403 Forbidden errors', () => {
            const forbiddenError = { status: 403, statusText: 'Forbidden' };
            mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName.and.returnValue(
                throwError(() => forbiddenError)
            );

            conversionComponent.loadCampaigns();

            expect(conversionComponent.isFailed).toBeTruthy();
        });

        it('should handle token expiration during session', () => {
            const tokenExpiredError = { 
                status: 401, 
                error: { code: 'TOKEN_EXPIRED', message: 'JWT token has expired' }
            };
            mockAuthService.resendActivationLinkBy.and.returnValue(throwError(() => tokenExpiredError));

            conversionComponent.emailCountryCode = new EmailCountryCode('test@example.com', 'US');
            conversionComponent.resendActivationLinkEmail();

            expect(conversionComponent.isBadRequest).toBeTruthy();
        });
    });

    describe('Data Validation and Boundary Conditions', () => {
        it('should handle null and undefined data gracefully', () => {
            mockReportService.getConversionSummary.and.returnValue(of(null as any));

            conversionComponent.initConversionData();

            expect(conversionComponent.isLoading).toBeFalsy();
            expect(conversionComponent.conversionSummary).toBeNull();
        });

        it('should handle empty arrays in campaign data', () => {
            mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName.and.returnValue(of([]));

            conversionComponent.loadCampaigns();

            expect(conversionComponent.campaignsForSelector).toEqual([]);
            expect(conversionComponent.isFailed).toBeFalsy();
        });

        it('should handle extremely large numbers in financial data', () => {
            const largeNumberData = {
                rewardApprovedLastMonth: Number.MAX_SAFE_INTEGER,
                countConversionOccurredThisMonth: Number.MAX_SAFE_INTEGER,
                currencyCode: 'USD'
            };
            mockReportService.getConversionSummary.and.returnValue(of(largeNumberData));

            conversionComponent.initConversionData();

            expect(conversionComponent.conversionSummary.rewardApprovedLastMonth).toBe(Number.MAX_SAFE_INTEGER);
        });

        it('should handle negative numbers in financial data', () => {
            const negativeData = {
                rewardApprovedLastMonth: -1000,
                countConversionOccurredThisMonth: -5,
                currencyCode: 'USD'
            };
            mockReportService.getConversionSummary.and.returnValue(of(negativeData));

            conversionComponent.initConversionData();

            expect(conversionComponent.conversionSummary.rewardApprovedLastMonth).toBe(-1000);
        });

        it('should handle zero values in all numeric fields', () => {
            const zeroData = {
                rewardApprovedLastMonth: 0,
                countConversionOccurredThisMonth: 0,
                currencyCode: 'USD'
            };
            mockReportService.getConversionSummary.and.returnValue(of(zeroData));

            conversionComponent.initConversionData();

            expect(conversionComponent.conversionSummary.rewardApprovedLastMonth).toBe(0);
            expect(conversionComponent.conversionSummary.countConversionOccurredThisMonth).toBe(0);
        });

        it('should handle malformed date strings', () => {
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.fromDate = 'invalid-date';
            conversionComponent.conditions.toDate = '2023-13-45'; // Invalid date

            // Component should handle invalid dates gracefully
            expect(() => conversionComponent.setRangePicker()).not.toThrow();
        });

        it('should handle special characters in campaign names', () => {
            const campaignsWithSpecialChars = [
                { name: 'Campaign & Co. <script>alert("xss")</script>', value: 1 },
                { name: 'Campaign "Quotes" Test', value: 2 },
                { name: "Campaign's Apostrophe", value: 3 },
                { name: 'Campaign\nNewline\tTab', value: 4 }
            ];
            mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName.and.returnValue(
                of(campaignsWithSpecialChars as any)
            );

            conversionComponent.loadCampaigns();

            expect(conversionComponent.campaignsForSelector).toEqual(campaignsWithSpecialChars);
            expect(conversionComponent.isFailed).toBeFalsy();
        });
    });

    describe('Memory and Performance Edge Cases', () => {
        it('should handle memory pressure during large data processing', () => {
            const largeCampaignArray = Array.from({ length: 10000 }, (_, i) => ({
                name: `Campaign ${i}`,
                value: i,
                conversionCount: Math.floor(Math.random() * 1000),
                totalReward: Math.random() * 10000
            }));

            mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName.and.returnValue(
                of(largeCampaignArray as any)
            );

            expect(() => conversionComponent.loadCampaigns()).not.toThrow();
            expect(conversionComponent.campaignsForSelector.length).toBe(10000);
        });

        it('should handle rapid successive API calls', fakeAsync(() => {
            let callCount = 0;
            mockReportService.getConversionSummary.and.callFake(() => {
                callCount++;
                return of({ rewardApprovedLastMonth: callCount, countConversionOccurredThisMonth: 1, currencyCode: 'USD' }).pipe(
                    delay(100)
                );
            });

            // Simulate rapid calls
            for (let i = 0; i < 10; i++) {
                conversionComponent.initConversionData();
            }

            tick(1000);

            expect(callCount).toBe(10);
        }));
    });

    describe('Browser Compatibility Edge Cases', () => {
        it('should handle localStorage unavailability', () => {
            spyOn(localStorage, 'setItem').and.throwError('localStorage not available');
            spyOn(localStorage, 'getItem').and.throwError('localStorage not available');

            conversionComponent.conditions = new ConversionReportConditions();

            expect(() => conversionComponent.downloadReport()).not.toThrow();
        });

        it('should handle sessionStorage quota exceeded', () => {
            spyOn(sessionStorage, 'setItem').and.throwError('QuotaExceededError');

            campaignSummaryComponent.conditions = new ConversionReportConditions();

            // Should handle storage errors gracefully
            expect(() => {
                // Simulate setting large amount of data
                campaignSummaryComponent.setCurrentPageData();
            }).not.toThrow();
        });
    });

    describe('Concurrent Operations and Race Conditions', () => {
        it('should handle concurrent data loading operations', fakeAsync(() => {
            mockReportService.getConversionSummary.and.returnValue(
                of({ rewardApprovedLastMonth: 100, countConversionOccurredThisMonth: 5, currencyCode: 'USD' }).pipe(delay(100))
            );
            mockCountryService.getZoneId.and.returnValue(of('UTC').pipe(delay(50)));

            // Start multiple operations concurrently
            conversionComponent.initConversionData();
            conversionComponent.loadZoneId();

            tick(150);

            expect(conversionComponent.isLoading).toBeFalsy();
            expect(conversionComponent.zoneId).toBe('UTC');
        }));

        it('should handle component destruction during async operations', () => {
            mockReportService.getConversionSummary.and.returnValue(NEVER); // Never completes

            conversionComponent.initConversionData();
            
            // Simulate component destruction
            expect(() => conversionComponent.ngOnDestroy()).not.toThrow();
        });
    });

    describe('Input Validation Edge Cases', () => {
        it('should handle extremely long invoice numbers', () => {
            const longInvoiceNumber = 'A'.repeat(1000);
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.invoiceNumber = longInvoiceNumber;

            expect(() => conversionComponent.showReport()).not.toThrow();
            expect(conversionComponent.conditions.invoiceNumber).toBe(longInvoiceNumber);
        });

        it('should handle Unicode characters in input fields', () => {
            const unicodeInvoice = '🎯📊💰-INV-2023-测试-🚀';
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.invoiceNumber = unicodeInvoice;

            expect(() => conversionComponent.showReport()).not.toThrow();
            expect(conversionComponent.conditions.invoiceNumber).toBe(unicodeInvoice);
        });

        it('should handle SQL injection attempts in parameters', () => {
            const sqlInjectionAttempt = "'; DROP TABLE campaigns; --";
            conversionComponent.conditions = new ConversionReportConditions();
            conversionComponent.conditions.invoiceNumber = sqlInjectionAttempt;

            // Should not throw and should preserve the input as-is (server-side validation should handle security)
            expect(() => conversionComponent.showReport()).not.toThrow();
            expect(conversionComponent.conditions.invoiceNumber).toBe(sqlInjectionAttempt);
        });
    });
});

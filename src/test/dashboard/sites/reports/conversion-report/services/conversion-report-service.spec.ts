import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import {
    ReportService,
    ConversionReportConditions,
    ConversionReportDetails,
    ConversionSummary,
    CampaignSummary,
    ConversionReportDetail,
    ConversionProduct,
    SiteService,
    LocalizationService
} from '../../../../../../app/shared';

describe('ReportService - Conversion Report API Tests', () => {
    let service: ReportService;
    let httpMock: HttpTestingController;
    let mockSiteService: jasmine.SpyObj<SiteService>;
    let mockLocalizationService: jasmine.SpyObj<LocalizationService>;

    const mockConversionReportConditions: ConversionReportConditions = {
        fromDate: '2023-01-01',
        toDate: '2023-01-31',
        siteId: 123,
        page: 1,
        limit: 10,
        selectedCampaignIds: '1,2,3',
        selectedCampaignNames: ['Campaign 1', 'Campaign 2', 'Campaign 3'],
        selectedPeriodBase: 'CONVERSION_DATE',
        selectedConversionStatus: 'APPROVED',
        invoiceNumber: 'INV123'
    };

    const mockConversionSummary: ConversionSummary = {
        rewardApprovedLastMonth: 1500.75,
        countConversionOccurredThisMonth: 25,
        currencyCode: 'USD'
    };

    const mockCampaignSummaries: CampaignSummary[] = [
        {
            campaignId: 1,
            campaignName: 'Campaign 1',
            conversionCount: 10,
            totalReward: 250.50,
            completed: false,
            customerType: 'INDIVIDUAL'
        } as CampaignSummary,
        {
            campaignId: 2,
            campaignName: 'Campaign 2',
            conversionCount: 15,
            totalReward: 375.25,
            completed: true,
            customerType: 'BUSINESS'
        } as CampaignSummary
    ];

    const mockConversionReportDetails: ConversionReportDetails = {
        campaignSummaries: mockCampaignSummaries,
        totalReward: 625.75,
        conversionCount: 25,
        isPostbackEnabled: true,
        campaignCount: 2,
        currencyCode: 'USD'
    };

    beforeEach(() => {
        const siteServiceSpy = jasmine.createSpyObj('SiteService', ['getCurrentSiteId']);
        const localizationServiceSpy = jasmine.createSpyObj('LocalizationService', ['localize']);

        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [
                ReportService,
                { provide: SiteService, useValue: siteServiceSpy },
                { provide: LocalizationService, useValue: localizationServiceSpy }
            ]
        });

        service = TestBed.inject(ReportService);
        httpMock = TestBed.inject(HttpTestingController);
        mockSiteService = TestBed.inject(SiteService) as jasmine.SpyObj<SiteService>;
        mockLocalizationService = TestBed.inject(LocalizationService) as jasmine.SpyObj<LocalizationService>;

        mockSiteService.getCurrentSiteId.and.returnValue(123);
    });

    afterEach(() => {
        httpMock.verify();
    });

    describe('getConversionSummary', () => {
        it('should fetch conversion summary successfully', () => {
            const siteId = 123;

            service.getConversionSummary(siteId).subscribe(summary => {
                expect(summary).toEqual(mockConversionSummary);
            });

            const req = httpMock.expectOne(`/api/sites/${siteId}/reports/conversion/summary`);
            expect(req.request.method).toBe('GET');
            req.flush(mockConversionSummary);
        });

        it('should handle conversion summary API error', () => {
            const siteId = 123;
            const errorResponse = { status: 500, statusText: 'Internal Server Error' };

            service.getConversionSummary(siteId).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.status).toBe(500);
                }
            });

            const req = httpMock.expectOne(`/api/sites/${siteId}/reports/conversion/summary`);
            req.flush('Server Error', errorResponse);
        });
    });

    describe('getConversionCampaignSummaryReport', () => {
        it('should fetch campaign summary report with all parameters', () => {
            const siteId = 123;
            const zoneId = 'America/New_York';
            const page = 1;
            const pageSize = 10;

            service.getConversionCampaignSummaryReport(
                siteId, 
                mockConversionReportConditions, 
                zoneId, 
                page, 
                pageSize
            ).subscribe(report => {
                expect(report).toEqual(mockConversionReportDetails);
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`) &&
                req.method === 'POST'
            );
            
            expect(req.request.body).toEqual(mockConversionReportConditions);
            expect(req.request.params.get('zoneId')).toBe(zoneId);
            expect(req.request.params.get('page')).toBe(page.toString());
            expect(req.request.params.get('pageSize')).toBe(pageSize.toString());
            
            req.flush(mockConversionReportDetails);
        });

        it('should handle campaign summary report API error', () => {
            const siteId = 123;
            const zoneId = 'America/New_York';
            const errorResponse = { status: 400, statusText: 'Bad Request' };

            service.getConversionCampaignSummaryReport(
                siteId, 
                mockConversionReportConditions, 
                zoneId, 
                1, 
                10
            ).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.status).toBe(400);
                }
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`)
            );
            req.flush('Bad Request', errorResponse);
        });
    });

    describe('getConversionReportDetails', () => {
        it('should fetch conversion report details successfully', () => {
            const siteId = 123;
            const zoneId = 'America/New_York';
            const campaignId = 456;
            const mockDetails = {
                content: [
                    {
                        verificationId: 'TXN001',
                        status: 'APPROVED',
                        reward: 100.50,
                        conversionTime: '2023-01-01T10:30:00Z'
                    } as ConversionReportDetail
                ],
                totalItems: 1
            };

            service.getConversionReportDetails(
                siteId, 
                mockConversionReportConditions, 
                zoneId, 
                campaignId
            ).subscribe(details => {
                expect(details).toEqual(mockDetails);
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/details`) &&
                req.method === 'POST'
            );
            
            expect(req.request.body).toEqual(mockConversionReportConditions);
            expect(req.request.params.get('zoneId')).toBe(zoneId);
            expect(req.request.params.get('campaignId')).toBe(campaignId.toString());
            
            req.flush(mockDetails);
        });

        it('should handle conversion report details API error', () => {
            const siteId = 123;
            const zoneId = 'America/New_York';
            const campaignId = 456;
            const errorResponse = { status: 404, statusText: 'Not Found' };

            service.getConversionReportDetails(
                siteId, 
                mockConversionReportConditions, 
                zoneId, 
                campaignId
            ).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.status).toBe(404);
                }
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/details`)
            );
            req.flush('Not Found', errorResponse);
        });
    });

    describe('getConversionProducts', () => {
        it('should fetch conversion products successfully', () => {
            const verificationId = 'TXN001';
            const status = 'APPROVED';
            const campaignId = 456;
            const confirmationTime = new Date('2023-01-01T11:00:00Z');
            const conversionTime = new Date('2023-01-01T10:30:00Z');
            const zoneId = 'America/New_York';

            const mockProducts: ConversionProduct[] = [
                {
                    id: '1',
                    reward: 25.50,
                    quantity: 2,
                    unitPrice: 12.75,
                    categoryId: 'electronics',
                    productId: 101
                } as ConversionProduct
            ];

            service.getConversionProducts(
                verificationId,
                status,
                campaignId,
                confirmationTime,
                conversionTime,
                zoneId
            ).subscribe(products => {
                expect(products).toEqual(mockProducts);
            });

            const req = httpMock.expectOne(req => 
                req.url.includes('/api/reports/conversion/products') &&
                req.method === 'GET'
            );
            
            expect(req.request.params.get('verificationId')).toBe(verificationId);
            expect(req.request.params.get('status')).toBe(status);
            expect(req.request.params.get('campaignId')).toBe(campaignId.toString());
            expect(req.request.params.get('zoneId')).toBe(zoneId);
            
            req.flush(mockProducts);
        });

        it('should handle conversion products API error', () => {
            const verificationId = 'TXN001';
            const status = 'APPROVED';
            const campaignId = 456;
            const confirmationTime = new Date('2023-01-01T11:00:00Z');
            const conversionTime = new Date('2023-01-01T10:30:00Z');
            const zoneId = 'America/New_York';
            const errorResponse = { status: 403, statusText: 'Forbidden' };

            service.getConversionProducts(
                verificationId,
                status,
                campaignId,
                confirmationTime,
                conversionTime,
                zoneId
            ).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.status).toBe(403);
                }
            });

            const req = httpMock.expectOne(req => 
                req.url.includes('/api/reports/conversion/products')
            );
            req.flush('Forbidden', errorResponse);
        });
    });

    describe('requestConversionReportForAsyncExport', () => {
        it('should request async export successfully', () => {
            const siteId = 123;
            const zoneId = 'America/New_York';
            const locale = 'en-US';

            service.requestConversionReportForAsyncExport(
                siteId,
                mockConversionReportConditions,
                zoneId,
                locale
            ).subscribe(response => {
                expect(response).toBe('Export requested successfully');
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/export/async`) &&
                req.method === 'POST'
            );
            
            expect(req.request.body).toEqual(mockConversionReportConditions);
            expect(req.request.params.get('zoneId')).toBe(zoneId);
            expect(req.request.params.get('locale')).toBe(locale);
            
            req.flush('Export requested successfully');
        });

        it('should handle async export request error', () => {
            const siteId = 123;
            const zoneId = 'America/New_York';
            const locale = 'en-US';
            const errorResponse = { status: 429, statusText: 'Too Many Requests' };

            service.requestConversionReportForAsyncExport(
                siteId,
                mockConversionReportConditions,
                zoneId,
                locale
            ).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.status).toBe(429);
                }
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/export/async`)
            );
            req.flush('Too Many Requests', errorResponse);
        });
    });

    describe('exportConversionReportData', () => {
        it('should export conversion report data successfully', () => {
            const siteId = 123;
            const campaignIds = '1,2,3';
            const zoneId = 'America/New_York';
            const locale = 'en-US';
            const fileName = 'conversion_report_2023-01-01_to_2023-01-31.csv';

            service.exportConversionReportData(
                siteId,
                mockConversionReportConditions,
                campaignIds,
                zoneId,
                locale,
                fileName
            ).subscribe(response => {
                expect(response).toBe('Export completed');
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/export`) &&
                req.method === 'POST'
            );
            
            expect(req.request.body).toEqual(mockConversionReportConditions);
            expect(req.request.params.get('campaignIds')).toBe(campaignIds);
            expect(req.request.params.get('zoneId')).toBe(zoneId);
            expect(req.request.params.get('locale')).toBe(locale);
            expect(req.request.params.get('fileName')).toBe(fileName);
            
            req.flush('Export completed');
        });

        it('should handle export timeout error', () => {
            const siteId = 123;
            const campaignIds = '1,2,3';
            const zoneId = 'America/New_York';
            const locale = 'en-US';
            const fileName = 'conversion_report.csv';
            const timeoutError = { name: 'TimeoutError', message: 'Request timeout' };

            service.exportConversionReportData(
                siteId,
                mockConversionReportConditions,
                campaignIds,
                zoneId,
                locale,
                fileName
            ).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.name).toBe('TimeoutError');
                }
            });

            const req = httpMock.expectOne(req => 
                req.url.includes(`/api/sites/${siteId}/reports/conversion/export`)
            );
            req.error(timeoutError as any);
        });
    });

    describe('getDatePeriodsBy', () => {
        it('should fetch date periods by invoice ID successfully', () => {
            const invoiceId = 'INV123';
            const mockDatePeriods = {
                fromDate: '2023-01-01',
                toDate: '2023-01-31'
            };

            service.getDatePeriodsBy(invoiceId).subscribe(periods => {
                expect(periods).toEqual(mockDatePeriods);
            });

            const req = httpMock.expectOne(`/api/reports/conversion/date-periods/${invoiceId}`);
            expect(req.request.method).toBe('GET');
            req.flush(mockDatePeriods);
        });

        it('should handle date periods API error', () => {
            const invoiceId = 'INV123';
            const errorResponse = { status: 404, statusText: 'Invoice Not Found' };

            service.getDatePeriodsBy(invoiceId).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error.status).toBe(404);
                }
            });

            const req = httpMock.expectOne(`/api/reports/conversion/date-periods/${invoiceId}`);
            req.flush('Invoice Not Found', errorResponse);
        });
    });

    describe('Campaign Summary Trigger Service', () => {
        it('should trigger campaign summary page successfully', () => {
            let triggered = false;

            service.onTriggerCampaignSummary().subscribe(isTrigger => {
                triggered = isTrigger;
            });

            service.triggerCampaignSummaryPage();

            expect(triggered).toBeTruthy();
        });

        it('should handle multiple subscribers to campaign summary trigger', () => {
            const subscribers: boolean[] = [];

            service.onTriggerCampaignSummary().subscribe(isTrigger => {
                subscribers.push(isTrigger);
            });

            service.onTriggerCampaignSummary().subscribe(isTrigger => {
                subscribers.push(isTrigger);
            });

            service.triggerCampaignSummaryPage();

            expect(subscribers.length).toBe(2);
            expect(subscribers.every(s => s === true)).toBeTruthy();
        });
    });

    describe('Campaign Details Management', () => {
        it('should set and retrieve campaign details', () => {
            const campaignDetails = {
                campaignId: 123,
                customerType: 'INDIVIDUAL',
                campaignName: 'Test Campaign'
            };

            service.setCampaignDetail(campaignDetails);

            service.campaignDetail$.subscribe(details => {
                expect(details).toEqual(campaignDetails);
            });
        });

        it('should handle null campaign details', () => {
            service.setCampaignDetail(null);

            service.campaignDetail$.subscribe(details => {
                expect(details).toBeNull();
            });
        });

        it('should update campaign details multiple times', () => {
            const details1 = { campaignId: 1, customerType: 'INDIVIDUAL', campaignName: 'Campaign 1' };
            const details2 = { campaignId: 2, customerType: 'BUSINESS', campaignName: 'Campaign 2' };

            const receivedDetails: any[] = [];

            service.campaignDetail$.subscribe(details => {
                receivedDetails.push(details);
            });

            service.setCampaignDetail(details1);
            service.setCampaignDetail(details2);

            expect(receivedDetails.length).toBe(3); // Initial null + 2 updates
            expect(receivedDetails[1]).toEqual(details1);
            expect(receivedDetails[2]).toEqual(details2);
        });
    });

    describe('Error Handling and Edge Cases', () => {
        it('should handle network connectivity issues', () => {
            const siteId = 123;
            const networkError = new ProgressEvent('error');

            service.getConversionSummary(siteId).subscribe({
                next: () => fail('Expected error'),
                error: (error) => {
                    expect(error).toBeDefined();
                }
            });

            const req = httpMock.expectOne(`/api/sites/${siteId}/reports/conversion/summary`);
            req.error(networkError);
        });

        it('should handle malformed response data', () => {
            const siteId = 123;
            const malformedData = 'invalid json response';

            service.getConversionSummary(siteId).subscribe({
                next: (data) => {
                    // Should still receive the malformed data
                    expect(data).toBe(malformedData);
                },
                error: () => fail('Should not error on malformed data')
            });

            const req = httpMock.expectOne(`/api/sites/${siteId}/reports/conversion/summary`);
            req.flush(malformedData);
        });

        it('should handle empty response arrays', () => {
            const siteId = 123;
            const emptyReportDetails: ConversionReportDetails = {
                campaignSummaries: [],
                totalReward: 0,
                conversionCount: 0,
                isPostbackEnabled: false,
                campaignCount: 0,
                currencyCode: 'USD'
            };

            service.getConversionCampaignSummaryReport(
                siteId,
                mockConversionReportConditions,
                'UTC',
                1,
                10
            ).subscribe(report => {
                expect(report.campaignSummaries).toEqual([]);
                expect(report.campaignCount).toBe(0);
            });

            const req = httpMock.expectOne(req =>
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`)
            );
            req.flush(emptyReportDetails);
        });

        it('should handle large dataset responses', () => {
            const siteId = 123;
            const largeCampaignSummaries: CampaignSummary[] = Array.from({ length: 1000 }, (_, i) => ({
                campaignId: i + 1,
                campaignName: `Campaign ${i + 1}`,
                conversionCount: Math.floor(Math.random() * 100),
                totalReward: Math.random() * 1000,
                completed: false,
                customerType: i % 2 === 0 ? 'INDIVIDUAL' : 'BUSINESS'
            } as CampaignSummary));

            const largeReportDetails: ConversionReportDetails = {
                campaignSummaries: largeCampaignSummaries,
                totalReward: 50000,
                conversionCount: 5000,
                isPostbackEnabled: true,
                campaignCount: 1000,
                currencyCode: 'USD'
            };

            service.getConversionCampaignSummaryReport(
                siteId,
                mockConversionReportConditions,
                'UTC',
                1,
                1000
            ).subscribe(report => {
                expect(report.campaignSummaries.length).toBe(1000);
                expect(report.campaignCount).toBe(1000);
            });

            const req = httpMock.expectOne(req =>
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`)
            );
            req.flush(largeReportDetails);
        });

        it('should handle special characters in parameters', () => {
            const specialConditions: ConversionReportConditions = {
                ...mockConversionReportConditions,
                selectedCampaignNames: ['Campaign & Co.', 'Test "Campaign"', "Campaign's Special"],
                invoiceNumber: 'INV-2023/01&02'
            };

            const siteId = 123;

            service.getConversionCampaignSummaryReport(
                siteId,
                specialConditions,
                'America/New_York',
                1,
                10
            ).subscribe(report => {
                expect(report).toBeDefined();
            });

            const req = httpMock.expectOne(req =>
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`)
            );

            expect(req.request.body.selectedCampaignNames).toEqual(specialConditions.selectedCampaignNames);
            expect(req.request.body.invoiceNumber).toBe(specialConditions.invoiceNumber);

            req.flush(mockConversionReportDetails);
        });
    });

    describe('Request Parameter Validation', () => {
        it('should handle missing optional parameters gracefully', () => {
            const minimalConditions: Partial<ConversionReportConditions> = {
                fromDate: '2023-01-01',
                toDate: '2023-01-31',
                siteId: 123
            };

            const siteId = 123;

            service.getConversionCampaignSummaryReport(
                siteId,
                minimalConditions as ConversionReportConditions,
                'UTC',
                1,
                10
            ).subscribe(report => {
                expect(report).toBeDefined();
            });

            const req = httpMock.expectOne(req =>
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`)
            );
            req.flush(mockConversionReportDetails);
        });

        it('should handle boundary values for pagination', () => {
            const siteId = 123;
            const maxPage = 999999;
            const maxPageSize = 1000;

            service.getConversionCampaignSummaryReport(
                siteId,
                mockConversionReportConditions,
                'UTC',
                maxPage,
                maxPageSize
            ).subscribe(report => {
                expect(report).toBeDefined();
            });

            const req = httpMock.expectOne(req =>
                req.url.includes(`/api/sites/${siteId}/reports/conversion/campaign-summary`)
            );

            expect(req.request.params.get('page')).toBe(maxPage.toString());
            expect(req.request.params.get('pageSize')).toBe(maxPageSize.toString());

            req.flush(mockConversionReportDetails);
        });
    });
});

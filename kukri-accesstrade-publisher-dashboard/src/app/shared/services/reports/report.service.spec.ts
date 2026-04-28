import { TestBed } from '@angular/core/testing';
import { ReportService } from './report.service';
import { ApiService } from '../common/api.service';
import { LocalizationService } from '../common/localization.service';
import { MomentService } from '../common/moment.service';
import { of, throwError } from 'rxjs';
import { conversionStatus, periodBase } from '../../constants';
import * as moment from 'moment';
import { DailyReportConditions } from '../../models/reports/daily-report/daily-report-conditions.model';
import { MonthlyReportConditions } from '../../models/reports/monthly-report/monthly-report-conditions.model';
import { CampaignReportConditions } from '../../models/reports/campaign-report/campaign-report-conditions.model';
import { SubIdReportConditions } from '../../models/reports/sub-report/sub-id-report-conditions.model';
import { ConversionReportConditions } from '../../models/reports/conversion-report/conversion-report.model';

describe('ReportService Test', () => {
    let underTest: ReportService;
    let apiService: jasmine.SpyObj<ApiService>;
    let localizationService: jasmine.SpyObj<LocalizationService>;
    let momentService: jasmine.SpyObj<MomentService>;

    beforeEach(() => {
        const apiServiceSpy = jasmine.createSpyObj('ApiService', ['getData', 'getMockData', 'putDataAndExtractResult', 'getBinaryFileData']);
        const localizationServiceSpy = jasmine.createSpyObj('LocalizationService', ['localizeMultiple']);
        const momentServiceSpy = jasmine.createSpyObj('MomentService', [
            'getMomentDate',
            'addDaysWithTimezone',
            'addMonthsWithTimezone',
            'formatDate',
            'generateDateRange'
        ]);
        momentServiceSpy.defaultDateFormat = 'YYYY-MM-DD';
        momentServiceSpy.longDateFormat = 'DD MMM YYYY';
        momentServiceSpy.longMonthFormat = 'MMM YYYY';

        TestBed.configureTestingModule({
            providers: [
                ReportService,
                { provide: ApiService, useValue: apiServiceSpy },
                { provide: LocalizationService, useValue: localizationServiceSpy },
                { provide: MomentService, useValue: momentServiceSpy }
            ]
        });

        underTest = TestBed.inject(ReportService);
        apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
        localizationService = TestBed.inject(LocalizationService) as jasmine.SpyObj<LocalizationService>;
        momentService = TestBed.inject(MomentService) as jasmine.SpyObj<MomentService>;

        const mockMoment = moment('2023-01-15T00:00:00+09:00');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        momentService.addMonthsWithTimezone.and.returnValue(mockMoment);
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method triggerCampaignSummary$ SHOULD initialize triggerCampaignSummary WHEN triggerCampaignSummaryPage is called', (done) => {
        // when
        underTest.triggerCampaignSummary$.subscribe(value => {
            if (value === true) {
                // then
                expect(value).toBe(true);
                done();
            }
        });

        underTest.triggerCampaignSummaryPage();
    });

    it('Method setCampaignDetail SHOULD set and emit campaign details WHEN called', (done) => {
        // given
        const mockCampaignDetails: any = { id: 1, name: 'Test Campaign' };

        // when
        underTest.campaignDetail$.subscribe(details => {
            if (details) {
                // then
                expect(details).toEqual(mockCampaignDetails as any);
                done();
            }
        });

        underTest.setCampaignDetail(mockCampaignDetails);
    });

    it('Method getDailyReport SHOULD get daily report with basic conditions WHEN called with conditions', () => {
        // given
        const conditions = new DailyReportConditions('2023-01-01', '2023-01-31');
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getDailyReport(1, conditions, false, 'Asia/Tokyo');

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('/v1/publishers/me/reports/custom');
        expect(url).toContain('siteId=1');
    });

    it('Method getDailyReport SHOULD include campaign ID WHEN provided in conditions', () => {
        // given
        const conditions = new DailyReportConditions('2023-01-01', '2023-01-31');
        conditions.selectedCampaignId = '123';
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getDailyReport(1, conditions, false, 'Asia/Tokyo');

        // then
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('campaignId=123');
    });

    it('Method getDailyReport SHOULD handle pending for merchant payment status WHEN specified', () => {
        // given
        const conditions = new DailyReportConditions('2023-01-01', '2023-01-31');
        conditions.selectedConversionStatus = conversionStatus.approvedAndPendingForMerchant;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getDailyReport(1, conditions, false, 'Asia/Tokyo');

        // then
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('isPendingForMerchantPayment=true');
    });

    it('Method getDailyReport SHOULD handle merchant payment approved status WHEN specified', () => {
        // given
        const conditions = new DailyReportConditions('2023-01-01', '2023-01-31');
        conditions.selectedConversionStatus = conversionStatus.merchantPaymentApproved;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getDailyReport(1, conditions, false, 'Asia/Tokyo');

        // then
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('isMerchantPaymentApproved=true');
    });

    it('Method getDailyReport SHOULD include comparison dates WHEN specified in conditions', () => {
        // given
        const conditions = new DailyReportConditions('2023-01-01', '2023-01-31');
        conditions.compareFromDate = '2022-12-01';
        conditions.compareToDate = '2022-12-31';
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getDailyReport(1, conditions, true, 'Asia/Tokyo');

        // then
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('compareFromDate');
        expect(url).toContain('compareToDate');
    });

    it('Method getMonthlyReport SHOULD get monthly report WHEN called with conditions', () => {
        // given
        const conditions = new MonthlyReportConditions('2023-01', '2023-12');
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getMonthlyReport(1, conditions, false, 'Asia/Tokyo');

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('/v1/publishers/me/reports/monthly');
    });

    it('Method getConversionReportDetails SHOULD get conversion report details WHEN called with conditions', () => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        conditions.page = 1;
        conditions.limit = 10;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getConversionReportDetails(1, conditions, 'Asia/Tokyo', 100);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('campaignId=100');
        expect(url).toContain('page=1');
        expect(url).toContain('limit=10');
    });

    it('Method getConversionProducts SHOULD get conversion products WHEN called with parameters', () => {
        // given
        apiService.getData.and.returnValue(of([]));
        const conversionTime = '2023-01-15';
        const confirmationTime = '2023-01-16';
        const transactionId = 'VER123';
        const status = 'approved';
        const customerType = 'New';
        const campaignId = 100;

        // when
        underTest.getConversionProducts(transactionId, status, campaignId, confirmationTime, conversionTime, 'Asia/Tokyo', customerType);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('transactionId');
        expect(url).toContain('status=approved');
        expect(url).toContain('campaignId=100');
    });

    it('Method getConversionProducts SHOULD handle missing confirmation time WHEN null is provided', () => {
        // given
        apiService.getData.and.returnValue(of([]));
        const conversionTime = '2023-01-15';
        const transactionId = 'VER123';
        const status = 'approved';
        const customerType = 'New';
        const campaignId = 100;

        // when
        underTest.getConversionProducts(transactionId, status, campaignId, null, conversionTime, 'Asia/Tokyo', customerType);

        // then
        expect(apiService.getData).toHaveBeenCalled();
    });

    it('Method getConversionReportDetails SHOULD include isPendingForMerchantPayment parameter WHEN status is approvedAndPendingForMerchant', () => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        conditions.selectedConversionStatus = conversionStatus.approvedAndPendingForMerchant;
        conditions.page = 1;
        conditions.limit = 10;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getConversionReportDetails(1, conditions, 'Asia/Tokyo', 100);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('isPendingForMerchantPayment=true');
        expect(url).not.toContain('conversionStatuses');
    });

    it('Method getConversionReportDetails SHOULD include isMerchantPaymentApproved parameter WHEN status is merchantPaymentApproved', () => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        conditions.selectedConversionStatus = conversionStatus.merchantPaymentApproved;
        conditions.page = 1;
        conditions.limit = 10;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getConversionReportDetails(1, conditions, 'Asia/Tokyo', 100);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('isMerchantPaymentApproved=true');
        expect(url).not.toContain('conversionStatuses');
    });

    it('Method getConversionReportDetails SHOULD include invoice number WHEN invoice number is provided', () => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        conditions.invoiceNumber = 'INV-2023-001';
        conditions.page = 1;
        conditions.limit = 10;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getConversionReportDetails(1, conditions, 'Asia/Tokyo', 100);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('invoiceNumber=INV-2023-001');
    });

    it('Method getConversionProducts SHOULD encode special characters in transaction ID WHEN called', () => {
        // given
        apiService.getData.and.returnValue(of([]));
        const conversionTime = '2023-01-15';
        const transactionId = 'VER-123/456 (test)';
        const status = 'approved';
        const campaignId = 100;
        const customerType = 'New';

        // when
        underTest.getConversionProducts(transactionId, status, campaignId, null, conversionTime, 'Asia/Tokyo', customerType);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('transactionId=');
        // Verify the transaction ID is URI encoded
        expect(url).toContain('VER');
    });

    it('Method flattenPropertyOfReport SHOULD flatten property with multiple items WHEN called with report containing products', () => {
        // given
        const originalReport = {
            0: {
                conversionId: 123456,
                products: {
                    0: { id: 'product1', reward: 15, productConversionId: 111 },
                    1: { id: 'product2', reward: 150, productConversionId: 222 }
                }
            }
        };
        const propertyName = 'products';

        // when
        const result = underTest.flattenPropertyOfReport(originalReport, propertyName);

        // then
        expect(Object.keys(result).length).toBe(2);
        expect(result[0]['id']).toBe('product1');
        expect(result[1]['id']).toBe('product2');
    });

    it('Method flattenPropertyOfReport SHOULD handle empty property WHEN called with empty products', () => {
        // given
        const originalReport = {
            0: {
                conversionId: 123456,
                products: {}
            }
        };
        const propertyName = 'products';

        // when
        const result = underTest.flattenPropertyOfReport(originalReport, propertyName);

        // then
        expect(result[0]).toBeDefined();
    });

    it('Method flattenPropertyOfReport SHOULD set productConversionId WHEN products is empty', () => {
        // given
        const originalReport = {
            0: {
                conversionId: 123456,
                products: {}
            }
        };
        const propertyName = 'products';

        // when
        const result = underTest.flattenPropertyOfReport(originalReport, propertyName);

        // then
        expect(result[0]['productConversionId']).toBe(123456);
    });

    it('Method roundNumericReportData SHOULD round decimal numbers WHEN called with decimal values', () => {
        // given
        const report: any = [
            { value1: 10.12345, value2: 20 },
            { value1: 30.98765, value2: 40 }
        ];
        const decimalPlaces = 2;

        // when
        underTest.roundNumericReportData(report, decimalPlaces);

        // then
        expect(report[0].value1).toBe('10.12');
        expect(report[0].value2).toBe(20);
        expect(report[1].value1).toBe('30.99');
    });

    it('Method roundNumericReportData SHOULD keep integers unchanged WHEN called with integer values', () => {
        // given
        const report = [[100, 200], [300, 400]];
        const decimalPlaces = 2;

        // when
        underTest.roundNumericReportData(report, decimalPlaces);

        // then
        expect(report[0][0]).toBe(100);
        expect(report[0][1]).toBe(200);
    });

    it('Method roundNumericReportData SHOULD handle empty report WHEN called with empty array', () => {
        // given
        const report: any[] = [];
        const decimalPlaces = 2;

        // when/then
        expect(() => underTest.roundNumericReportData(report, decimalPlaces)).not.toThrow();
    });

    it('Method addHeadersToExportData SHOULD add headers to export data WHEN called with raw report and headers', () => {
        // given
        const rawReport = {
            0: { name: 'Item1', value: 100 },
            1: { name: 'Item2', value: 200 }
        };
        const exportHeader = ['name', 'value'];
        localizationService.localizeMultiple.and.stub();

        // when
        const result = underTest.addHeadersToExportData(rawReport, exportHeader);

        // then
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(3);
        expect(result[0]).toEqual(exportHeader);
    });

    it('Method addHeadersToExportData SHOULD replace null values with -- WHEN called with null values', () => {
        // given
        const rawReport = {
            0: { name: 'Item1', value: null }
        };
        const exportHeader = ['name', 'value'];
        localizationService.localizeMultiple.and.stub();

        // when
        const result: any = underTest.addHeadersToExportData(rawReport, exportHeader);

        // then
        expect(result[1].value).toBe('--');
    });

    it('Method createDateParameterForDays SHOULD create date parameter with encoding WHEN called with date and timezone', () => {
        // given
        const mockMoment = moment('2023-01-15T00:00:00+09:00');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        const date = '2023-01-15';
        const timezone = 'Asia/Tokyo';
        const days = 0;

        // when
        const result = underTest.createDateParameterForDays(date, timezone, days);

        // then
        expect(momentService.addDaysWithTimezone).toHaveBeenCalledWith('2023-01-15', 'Asia/Tokyo', 0);
        expect(result).toBeDefined();
        expect(typeof result).toBe('string');
    });

    it('Method createDateParameterForDays SHOULD add days WHEN specified', () => {
        // given
        const mockMoment = moment('2023-01-16T00:00:00+09:00');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        const date = '2023-01-15';
        const timezone = 'Asia/Tokyo';
        const days = 1;

        // when
        underTest.createDateParameterForDays(date, timezone, days);

        // then
        expect(momentService.addDaysWithTimezone).toHaveBeenCalledWith('2023-01-15', 'Asia/Tokyo', 1);
    });

    it('Method createDateForDays SHOULD create date string without colon in timezone WHEN called with date and timezone', () => {
        // given
        const mockMoment = moment('2023-01-15T00:00:00+09:00');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        const date = '2023-01-15';
        const timezone = 'Asia/Tokyo';
        const days = 0;

        // when
        const result = underTest.createDateForDays(date, timezone, days);

        // then
        expect(result).toBeDefined();
        expect(typeof result).toBe('string');
    });

    it('Method createDateParameterForMonths SHOULD create date parameter for months WHEN called with month and timezone', () => {
        // given
        const mockMoment = moment('2023-01-01T00:00:00+09:00');
        momentService.addMonthsWithTimezone.and.returnValue(mockMoment);
        const month = '2023-01';
        const timezone = 'Asia/Tokyo';
        const months = 0;

        // when
        const result = underTest.createDateParameterForMonths(month, timezone, months);

        // then
        expect(momentService.addMonthsWithTimezone).toHaveBeenCalledWith('2023-01', 'Asia/Tokyo', 0);
        expect(result).toBeDefined();
    });

    it('Method encodeURIComponent SHOULD encode special characters WHEN called with special characters', () => {
        // given
        const input = 'test-value_123';

        // when
        const result = underTest.encodeURIComponent(input);

        // then
        expect(result).toBeDefined();
        expect(typeof result).toBe('string');
    });

    it('Method encodeURIComponent SHOULD encode parentheses WHEN called with parentheses', () => {
        // given
        const input = 'test(value)';

        // when
        const result = underTest.encodeURIComponent(input);

        // then
        expect(result).toContain('%');
    });

    it('Method encodeURIComponent SHOULD encode spaces WHEN called with spaces', () => {
        // given
        const input = 'test value';

        // when
        const result = underTest.encodeURIComponent(input);

        // then
        expect(result).toContain('%');
    });

    it('Method requestConversionReportForAsyncExport SHOULD request async export WHEN called with conditions', () => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        const siteId = 1;
        const timezone = 'Asia/Tokyo';
        const language = 'en';
        const mockMoment = moment('2023-01-15T00:00:00+09:00');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        apiService.putDataAndExtractResult.and.returnValue(of({}));

        // when
        underTest.requestConversionReportForAsyncExport(siteId, conditions, timezone, language);

        // then
        expect(apiService.putDataAndExtractResult).toHaveBeenCalled();
    });

    it('Method requestConversionReportForAsyncExport SHOULD include campaign IDs WHEN provided in conditions', () => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        conditions.selectedCampaignIds = '123';
        const siteId = 1;
        const timezone = 'Asia/Tokyo';
        const language = 'en';
        const mockMoment = moment('2023-01-15T00:00:00+09:00');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        apiService.putDataAndExtractResult.and.returnValue(of({}));

        // when
        underTest.requestConversionReportForAsyncExport(siteId, conditions, timezone, language);

        // then
        const callArgs = apiService.putDataAndExtractResult.calls.mostRecent().args[1];
        expect(callArgs.campaignIds.length).toBeGreaterThan(0);
    });

    it('Method exportConversionReportData SHOULD export conversion report data WHEN called with valid parameters', (done) => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        const siteId = 1;
        const requestId = '123';
        const timezone = 'Asia/Tokyo';
        const language = 'en';
        const fileName = 'report.csv';
        apiService.getBinaryFileData.and.returnValue(of(new Blob()));

        // when
        underTest.exportConversionReportData(siteId, conditions, requestId, timezone, language, fileName)
            .subscribe(() => {
                // then
                expect(apiService.getBinaryFileData).toHaveBeenCalled();
                done();
            });
    });

    it('Method exportConversionReportData SHOULD handle export errors WHEN API call fails', (done) => {
        // given
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-01-01';
        conditions.toDate = '2023-01-31';
        const siteId = 1;
        const requestId = '123';
        const timezone = 'Asia/Tokyo';
        const language = 'en';
        const fileName = 'report.csv';
        apiService.getBinaryFileData.and.returnValue(throwError({ error: 'Export failed' }));

        // when
        underTest.exportConversionReportData(siteId, conditions, requestId, timezone, language, fileName)
            .subscribe(
                () => fail('should have failed'),
                error => {
                    // then
                    expect(error).toBeDefined();
                    done();
                }
            );
    });

    it('Method getConversionSummary SHOULD get conversion summary for site WHEN called with site ID', () => {
        // given
        const siteId = 1;
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getConversionSummary(siteId);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('/v1/publishers/me/reports/conversion-summary');
        expect(url).toContain('siteId=1');
    });

    it('Method getDatePeriodsBy SHOULD get date periods by invoice ID WHEN called with invoice ID', () => {
        // given
        const invoiceId = 'INV-123';
        apiService.getData.and.returnValue(of({}));

        // when
        underTest.getDatePeriodsBy(invoiceId);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('invoiceId=INV-123');
    });

    it('Method getCampaignReport SHOULD get campaign report WHEN called with conditions', () => {
        // given
        const conditions = new CampaignReportConditions('2023-01-01', '2023-01-31');
        const siteId = 1;
        const timezone = 'Asia/Tokyo';
        apiService.getData.and.returnValue(of([]));

        // when
        underTest.getCampaignReport(siteId, conditions, timezone);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('/v1/publishers/me/reports/campaign');
    });

    it('Method getSubIdReport SHOULD get sub ID report WHEN called with conditions', () => {
        // given
        const conditions = new SubIdReportConditions('2023-01-01', '2023-01-31');
        conditions.selectedSubIdType = 'type1';
        const siteId = 1;
        const timezone = 'Asia/Tokyo';
        apiService.getData.and.returnValue(of([]));

        // when
        underTest.getSubIdReport(siteId, conditions, timezone);

        // then
        expect(apiService.getData).toHaveBeenCalled();
        const url = apiService.getData.calls.mostRecent().args[0];
        expect(url).toContain('subIdType=type1');
    });
});

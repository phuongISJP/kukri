import {
    ConversionReportAsyncExport
} from './../../../../app/shared/models/reports/conversion-report/conversion-report-async-export.model';
import { inject, TestBed } from '@angular/core/testing';
import {
    conversionStatus,
    periodBase,
    refereeType
} from '../../../../app/shared/constants';
import {
    CampaignDetails,
    CampaignSummary,
    ConversionProduct,
    ConversionReportDetail,
    ConversionReportConditions,
    ConversionReportDetails,
    ConversionSummary,
    RefereeReport,
    RefereeReportConditions,
    RefereeReportDetails
} from '../../../../app/shared/models';
import {
    ApiService,
    LocalizationService,
    MomentService,
    ReportService
} from '../../../../app/shared/services';

import { Observable, of, firstValueFrom } from 'rxjs';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of({});
    }

    getMockData( path: string ): Observable<any> {
        return of({});
    }

    getBinaryFileData( path: string, fileName: string, fileType: string  ): Observable<any> {
        return of({});
    }

    putDataAndExtractResult( path: string, body: any): Observable<any> {
        return of({});
    }
}

export class MockLocalizationService {
    
}

export class MockMomentService {
    addDaysWithTimezone() {
        return moment;
    }
}

describe( 'ReportService Test', () => {
    let underTest: ReportService;
    let mockApiService: MockApiService;
    const mockMomentService = new MockMomentService();

    const zoneId: string = "Asia/Kuala_Lumpur";
    const refereeRegistrationFromDate = 'refereeRegistrationFromDate';
    const refereeRegistrationToDate = 'refereeRegistrationToDate';
    const excelFileMIMEType :string = 'application/vnd.ms-excel';
    const csvFileMIMEType :string = 'text/csv';

    beforeEach( () => {
        mockApiService = new MockApiService();
        TestBed.configureTestingModule( {
            providers: [
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: MockLocalizationService },
                { provide: MomentService, useValue: mockMomentService }
            ]
        });
    });

    beforeEach(
        inject( [ApiService, LocalizationService, MomentService], (
            apiService: ApiService,
            localizationService: LocalizationService,
            momentService: MomentService) => {
                mockApiService = apiService as any;
                underTest = new ReportService(
                        apiService,
                        localizationService,
                        momentService);
            }
    ));

    it( 'Method getRefereeReport SHOULD call correct API request and return correct data WHEN include all condition', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const conditions: RefereeReportConditions = createRefereeReportConditions( fromDate, toDate, periodBase.confirmationDate, conversionStatus.approved, '11', refereeType.publisher );

        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );

        const expected: RefereeReportDetails  = createRefereeReportDetails();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getRefereeReport( conditions, zoneId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/referee?fromDate=2020-01-19&toDate=2020-01-19&periodBase=CONFIRMATION_DATE&refereeRegistrationFromDate=2020-01-19&refereeRegistrationToDate=2020-01-19&conversionStatus=APPROVED&campaignId=11&refereeType=PUBLISHER' );

        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationFromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationToDate, zoneId, 1 );
    });

    it( 'Method getRefereeReport SHOULD call correct API request and return correct data WHEN conversion status is all and campaign ID is Zero', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const conditions: RefereeReportConditions = createRefereeReportConditions( fromDate, toDate, periodBase.confirmationDate, conversionStatus.all, '0', refereeType.influencer );

        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );

        const refereeReportItems: RefereeReport[] = [];
        const expected: RefereeReportDetails  = new RefereeReportDetails( refereeReportItems, 1, 2, 3 );

        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getRefereeReport( conditions, zoneId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/referee?fromDate=2020-01-19&toDate=2020-01-19&periodBase=CONFIRMATION_DATE&refereeRegistrationFromDate=2020-01-19&refereeRegistrationToDate=2020-01-19&refereeType=INFLUENCER' );

        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationFromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationToDate, zoneId, 1 );
    });

    it( 'Method getConversionCampaignSummaryReport SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const page = 1;
        const limit = 10;
        const conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        const conversionReportItems: CampaignSummary[] = [];
        const expected: ConversionReportDetails = new ConversionReportDetails( conversionReportItems, 100, 2, false, 1, 'USD');
        const args = '/v1/publishers/me/reports/conversion/campaign-summary?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&page=1&limit=10&periodBase=CONVERSION_DATE&campaignIds=1&invoiceNumber=InvoiceNo'
        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );
        spyOn( mockApiService, 'getData' ).withArgs(args).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getConversionCampaignSummaryReport( siteId, conditions, zoneId, page, limit );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/campaign-summary?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&page=1&limit=10&periodBase=CONVERSION_DATE&campaignIds=1&invoiceNumber=InvoiceNo' );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
    });

    it('Method getConversionReportDetails SHOULD call correct API request without conversionStatuses parameter WHEN status is ALL STATUS', async () => {
        // given
        const siteId = 123;
        const reward = 100;
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-07-01';
        conditions.toDate = '2023-08-01';
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.all;
        const expectedFromDate = '2023-07-01T00:00:00.000Z';
        const expectedToDate = '2023-08-01T00:00:00.000Z';
        const campaignId = 456;
        const zoneId = 'your-mock-zone-id';

        const expectedParameters = [
            `siteId=${siteId}`,
            `fromDate=${expectedFromDate}`,
            `toDate=${expectedToDate}`,
            `periodBase=${periodBase.conversionDate}`,
            `campaignId=${campaignId}`,
            `page=1`,
            `limit=10`
        ];

        const mockResponse = {
            content: [createConversion(reward)],
            totalItems: 1,
        };

        spyOn(mockApiService, 'getData').and.returnValue(of(mockResponse));
        spyOn(underTest, 'createDateParameterForDays').and.returnValues(expectedFromDate, expectedToDate);

        // when
        const result = await firstValueFrom(underTest.getConversionReportDetails(siteId, conditions, zoneId, campaignId));

        // then
        expect(result).toEqual(mockResponse);
        expect(mockApiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/reports/conversion/detail?${expectedParameters.join('&')}`);
        expect(underTest.createDateParameterForDays).toHaveBeenCalledWith(conditions.fromDate, zoneId);
        expect(underTest.createDateParameterForDays).toHaveBeenCalledWith(conditions.toDate, zoneId, 1);
    });

    it('Method getConversionReportDetails SHOULD call correct API request with conversionStatuses parameter WHEN specific status is selected', async () => {
        // given
        const siteId = 123;
        const reward = 100;
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-07-01';
        conditions.toDate = '2023-08-01';
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approved;
        const expectedFromDate = '2023-07-01T00:00:00.000Z';
        const expectedToDate = '2023-08-01T00:00:00.000Z';
        const campaignId = 456;
        const zoneId = 'your-mock-zone-id';

        const expectedParameters = [
            `siteId=${siteId}`,
            `fromDate=${expectedFromDate}`,
            `toDate=${expectedToDate}`,
            `periodBase=${periodBase.conversionDate}`,
            `campaignId=${campaignId}`,
            `page=1`,
            `limit=10`,
            `conversionStatuses=${conditions.selectedConversionStatus}`
        ];

        const mockResponse = {
            content: [createConversion(reward)],
            totalItems: 1,
        };

        spyOn(mockApiService, 'getData').and.returnValue(of(mockResponse));
        spyOn(underTest, 'createDateParameterForDays').and.returnValues(expectedFromDate, expectedToDate);

        // when
        const result = await firstValueFrom(underTest.getConversionReportDetails(siteId, conditions, zoneId, campaignId));

        // then
        expect(result).toEqual(mockResponse);
        expect(mockApiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/reports/conversion/detail?${expectedParameters.join('&')}`);
        expect(underTest.createDateParameterForDays).toHaveBeenCalledWith(conditions.fromDate, zoneId);
        expect(underTest.createDateParameterForDays).toHaveBeenCalledWith(conditions.toDate, zoneId, 1);
    });

    it( 'Method getConversionSummary SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 123;
        const expected: ConversionSummary = new ConversionSummary();
        expected.countConversionOccurredThisMonth = 10;
        expected.rewardApprovedLastMonth = 100;
        expected.currencyCode = 'USD';

        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getConversionSummary( siteId);

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion-summary?siteId=123' );
    });

    it( 'Method getDatePeriodsBy SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const invoiceId = 'ATTH202109-9';
        const expected = {fromDate: '2022-01-01', toDate: '2022-01-31'};
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getDatePeriodsBy(invoiceId);

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/payment/find-pay-date?invoiceId=ATTH202109-9' );
    });

    it( 'Method getConversionProducts SHOULD get conversion products WHEN called with parameters', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const transactionId = 'dddfhhghhy';
        const status = conversionStatus.approved;
        const campaignId = 123;
        const confirmationTime = '2021-09-27';
        const conversionTime = '2021-09-27';
        const customerType = 'New';
        const expected: ConversionProduct[] = createConversionProducts();
        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2021-09-27' );
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getConversionProducts( transactionId, status, campaignId, confirmationTime, conversionTime, zoneId, customerType );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/product-detail?transactionId=dddfhhghhy&status=APPROVED&campaignId=123&conversionTime=2021-09-27&confirmationTime=2021-09-27' );
    });

    it( 'Method getConversionProducts SHOULD encode transaction Id and call correct API request and return correct data WHEN called', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const transactionId = '233002590749_Kosmetik+Mata';
        const status = conversionStatus.approved;
        const campaignId = 123;
        const confirmationTime = '2021-09-27';
        const conversionTime = '2021-09-27';
        const customerType = 'New';
        const expected: ConversionProduct[] = createConversionProducts();
        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2021-09-27' );
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getConversionProducts( transactionId, status, campaignId, confirmationTime, conversionTime, zoneId, customerType );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/product-detail?transactionId=233002590749_Kosmetik%2BMata&status=APPROVED&campaignId=123&conversionTime=2021-09-27&confirmationTime=2021-09-27' );
    });

    it( 'Method requestConversionReportForAsyncExport SHOULD not add invoice to request data WHEN period base is not paid date', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        conditions.selectedPeriodBase = periodBase.conversionDate;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.campaignIds.push(campaignId);


        spyOn( underTest, 'createDateForDays' ).withArgs( fromDate, zoneId ).and.returnValue( '2020-01-19' )
                                                .withArgs( toDate, zoneId, 1 ).and.returnValue( '2020-01-20' );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestConversionReportForAsyncExport( siteId, conditions, zoneId, locale );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
    });

    it( 'Method requestConversionReportForAsyncExport SHOULD add invoice to request data WHEN period base is paid date', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        conditions.selectedPeriodBase = periodBase.paidDate;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.invoiceNumber = invoiceNo;
        conversionAsyncExport.campaignIds.push(campaignId);
        spyOn( underTest, 'createDateForDays' ).withArgs( fromDate, zoneId ).and.returnValue( '2020-01-19' )
                                                .withArgs( toDate, zoneId, 1 ).and.returnValue( '2020-01-20' );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestConversionReportForAsyncExport( siteId, conditions, zoneId, locale );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
    });

    it( 'Method requestConversionReportForAsyncExport SHOULD not add campaign id to request data WHEN no selected campaign id', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = null;
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignId, invoiceNo );
        conditions.selectedPeriodBase = periodBase.paidDate;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.invoiceNumber = invoiceNo;

        spyOn( underTest, 'createDateForDays' ).withArgs( fromDate, zoneId ).and.returnValue( '2020-01-19' )
                                                .withArgs( toDate, zoneId, 1 ).and.returnValue( '2020-01-20' );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestConversionReportForAsyncExport( siteId, conditions, zoneId, locale );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
    });

    it( 'Method requestConversionReportForAsyncExport SHOULD not add conversion status to request data WHEN selected conversion status is all', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        conditions.selectedPeriodBase = periodBase.paidDate;
        conditions.selectedConversionStatus = conversionStatus.all;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.invoiceNumber = invoiceNo;
        conversionAsyncExport.campaignIds.push(1);
        
        spyOn( underTest, 'createDateForDays' ).withArgs( fromDate, zoneId ).and.returnValue( '2020-01-19' )
                                                .withArgs( toDate, zoneId, 1 ).and.returnValue( '2020-01-20' );
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.requestConversionReportForAsyncExport( siteId, conditions, zoneId, locale );

        // then
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( '/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
    });
    it( 'Method exportConversionReportData SHOULD not add invoice to request data WHEN period base is not paid date', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        conditions.selectedPeriodBase = periodBase.conversionDate;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.campaignIds.push(campaignId);

        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( of() );

        // when
        underTest.exportConversionReportData( siteId, conditions, campaignIds,zoneId, locale, excelFileName );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=CONVERSION_DATE&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it( 'Method exportConversionReportData SHOULD add invoice to request data WHEN period base is paid date', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        conditions.selectedPeriodBase = periodBase.paidDate;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-19', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.invoiceNumber = invoiceNo;
        conversionAsyncExport.campaignIds.push(campaignId);

        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( of() );

        // when
        underTest.exportConversionReportData( siteId, conditions, campaignIds, zoneId, locale, excelFileName );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=PAID_DATE&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it( 'Method exportConversionReportData SHOULD not add campaign id to request data WHEN no selected campaign ids', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = null;
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignId, invoiceNo );
        conditions.selectedPeriodBase = periodBase.paidDate;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.invoiceNumber = invoiceNo;

        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( of() );

        // when
        underTest.exportConversionReportData( siteId, conditions, null, zoneId, locale, excelFileName );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=null&locale=en&periodBase=PAID_DATE&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it( 'Method exportConversionReportData SHOULD not add conversion status to request data WHEN selected conversion status is all', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        const customerTypes = 'existing';
        let conditions: ConversionReportConditions = createConversionReportConditions( fromDate, toDate, campaignIds, invoiceNo );
        conditions.selectedPeriodBase = periodBase.paidDate;
        conditions.selectedConversionStatus = conversionStatus.all;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport( '2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale );
        conversionAsyncExport.invoiceNumber = invoiceNo;
        conversionAsyncExport.campaignIds.push(1);
        
        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );
        spyOn( mockApiService, 'getBinaryFileData' ).and.returnValue( of() );

        // when
        underTest.exportConversionReportData( siteId, conditions, campaignIds, zoneId, locale, excelFileName );

        // then
        expect( mockApiService.getBinaryFileData ).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=PAID_DATE&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it( 'Method createDateForDays SHOULD return correct value WHEN called', () => {
        // given
        const dateTime = '2020-01-21T01:02:03';
        const expected = '2020-01-22T01:02:03+0800';
        const mockMoment = momentTz.tz(dateTime, zoneId).add( 1, 'days');
        spyOn( mockMomentService, 'addDaysWithTimezone').and.returnValue(mockMoment);

        // when
        const actual = underTest.createDateForDays( dateTime, zoneId, 1 );

        // then
        expect( expected ).toBe( actual );
    });

    it('encodeURIComponent SHOULD percent-encode special characters', () => {
        const input = " -_.!~*'()";
        const output = underTest.encodeURIComponent(input);
        expect(output).toBe('%20%2d%5f%2e%21%7e%2a%27%28%29'.toLowerCase());
    });

    it('triggerCampaignSummaryPage/onTriggerCampaignSummary SHOULD emit true', (done) => {
        underTest.onTriggerCampaignSummary().subscribe(v => {
            if (v === true) {
                expect(v).toBeTruthy();
                done();
            }
        });
        underTest.triggerCampaignSummaryPage();
    });

    it('Method setCampaignDetail SHOULD update campaign detail subject WHEN called', (done) => {
        // given
        const campaignDetail: CampaignDetails = {
            campaignId: 123,
            campaignName: 'Test Campaign',
            customerType: 'NEW'
        } as CampaignDetails;

        // when
        underTest.setCampaignDetail(campaignDetail);

        // then
        underTest.campaignDetail$.subscribe(value => {
            expect(value).toEqual(campaignDetail);
            done();
        });
    });

    it('Method getConversionReportDetails SHOULD call correct API request with isPendingForMerchantPayment WHEN status is approvedAndPendingForMerchant', async () => {
        // given
        const siteId = 123;
        const reward = 100;
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-07-01';
        conditions.toDate = '2023-08-01';
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approvedAndPendingForMerchant;
        const expectedFromDate = '2023-07-01T00:00:00.000Z';
        const expectedToDate = '2023-08-01T00:00:00.000Z';
        const campaignId = 456;
        const zoneId = 'your-mock-zone-id';

        const expectedParameters = [
            `siteId=${siteId}`,
            `fromDate=${expectedFromDate}`,
            `toDate=${expectedToDate}`,
            `periodBase=${periodBase.conversionDate}`,
            `campaignId=${campaignId}`,
            `page=1`,
            `limit=10`,
            `isPendingForMerchantPayment=true`
        ];

        const mockResponse = {
            content: [createConversion(reward)],
            totalItems: 1,
        };

        spyOn(mockApiService, 'getData').and.returnValue(of(mockResponse));
        spyOn(underTest, 'createDateParameterForDays').and.returnValues(expectedFromDate, expectedToDate);

        // when
        const result = await firstValueFrom(underTest.getConversionReportDetails(siteId, conditions, zoneId, campaignId));

        // then
        expect(result).toEqual(mockResponse);
        expect(mockApiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/reports/conversion/detail?${expectedParameters.join('&')}`);
    });

    it('Method getConversionReportDetails SHOULD call correct API request with isMerchantPaymentApproved WHEN status is merchantPaymentApproved', async () => {
        // given
        const siteId = 123;
        const reward = 100;
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-07-01';
        conditions.toDate = '2023-08-01';
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.merchantPaymentApproved;
        const expectedFromDate = '2023-07-01T00:00:00.000Z';
        const expectedToDate = '2023-08-01T00:00:00.000Z';
        const campaignId = 456;
        const zoneId = 'your-mock-zone-id';

        const expectedParameters = [
            `siteId=${siteId}`,
            `fromDate=${expectedFromDate}`,
            `toDate=${expectedToDate}`,
            `periodBase=${periodBase.conversionDate}`,
            `campaignId=${campaignId}`,
            `page=1`,
            `limit=10`,
            `isMerchantPaymentApproved=true`
        ];

        const mockResponse = {
            content: [createConversion(reward)],
            totalItems: 1,
        };

        spyOn(mockApiService, 'getData').and.returnValue(of(mockResponse));
        spyOn(underTest, 'createDateParameterForDays').and.returnValues(expectedFromDate, expectedToDate);

        // when
        const result = await firstValueFrom(underTest.getConversionReportDetails(siteId, conditions, zoneId, campaignId));

        // then
        expect(result).toEqual(mockResponse);
        expect(mockApiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/reports/conversion/detail?${expectedParameters.join('&')}`);
    });

    it('Method getConversionReportDetails SHOULD call correct API request with invoiceNumber WHEN invoiceNumber is provided', async () => {
        // given
        const siteId = 123;
        const reward = 100;
        const conditions = new ConversionReportConditions();
        conditions.fromDate = '2023-07-01';
        conditions.toDate = '2023-08-01';
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approved;
        conditions.invoiceNumber = 'INV-12345';
        const expectedFromDate = '2023-07-01T00:00:00.000Z';
        const expectedToDate = '2023-08-01T00:00:00.000Z';
        const campaignId = 456;
        const zoneId = 'your-mock-zone-id';

        const expectedParameters = [
            `siteId=${siteId}`,
            `fromDate=${expectedFromDate}`,
            `toDate=${expectedToDate}`,
            `periodBase=${periodBase.conversionDate}`,
            `campaignId=${campaignId}`,
            `page=1`,
            `limit=10`,
            `conversionStatuses=${conditions.selectedConversionStatus}`,
            `invoiceNumber=INV-12345`
        ];

        const mockResponse = {
            content: [createConversion(reward)],
            totalItems: 1,
        };

        spyOn(mockApiService, 'getData').and.returnValue(of(mockResponse));
        spyOn(underTest, 'createDateParameterForDays').and.returnValues(expectedFromDate, expectedToDate);

        // when
        const result = await firstValueFrom(underTest.getConversionReportDetails(siteId, conditions, zoneId, campaignId));

        // then
        expect(result).toEqual(mockResponse);
        expect(mockApiService.getData).toHaveBeenCalledWith(`/v1/publishers/me/reports/conversion/detail?${expectedParameters.join('&')}`);
    });

    it('Method exportConversionReportData SHOULD include selectedFields parameter WHEN selectedFields is provided', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedFields = ['browser', 'city', 'country'];

        spyOn(underTest, 'createDateParameterForDays').and.returnValue('2020-01-19');
        spyOn(mockApiService, 'getBinaryFileData').and.returnValue(of());

        // when
        underTest.exportConversionReportData(siteId, conditions, campaignIds, zoneId, locale, excelFileName);

        // then
        expect(mockApiService.getBinaryFileData).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=CONVERSION_DATE&invoiceNumber=InvoiceNo&selectedFields=browser|city|country',
            excelFileName, csvFileMIMEType);
    });

    it('Method exportConversionReportData SHOULD handle approvedAndPendingForMerchant status WHEN status is approvedAndPendingForMerchant', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approvedAndPendingForMerchant;

        spyOn(underTest, 'createDateParameterForDays').and.returnValue('2020-01-19');
        spyOn(mockApiService, 'getBinaryFileData').and.returnValue(of());

        // when
        underTest.exportConversionReportData(siteId, conditions, campaignIds, zoneId, locale, excelFileName);

        // then
        expect(mockApiService.getBinaryFileData).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=CONVERSION_DATE&isPendingForMerchantPayment=true&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it('Method exportConversionReportData SHOULD handle merchantPaymentApproved status WHEN status is merchantPaymentApproved', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.merchantPaymentApproved;

        spyOn(underTest, 'createDateParameterForDays').and.returnValue('2020-01-19');
        spyOn(mockApiService, 'getBinaryFileData').and.returnValue(of());

        // when
        underTest.exportConversionReportData(siteId, conditions, campaignIds, zoneId, locale, excelFileName);

        // then
        expect(mockApiService.getBinaryFileData).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=CONVERSION_DATE&isMerchantPaymentApproved=true&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it('Method exportConversionReportData SHOULD handle specific conversion status WHEN status is not all, approvedAndPendingForMerchant, or merchantPaymentApproved', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignIds = "1";
        const locale = 'en';
        const excelFileName = 'excelFileName';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approved;

        spyOn(underTest, 'createDateParameterForDays').and.returnValue('2020-01-19');
        spyOn(mockApiService, 'getBinaryFileData').and.returnValue(of());

        // when
        underTest.exportConversionReportData(siteId, conditions, campaignIds, zoneId, locale, excelFileName);

        // then
        expect(mockApiService.getBinaryFileData).toHaveBeenCalledWith(
            '/v1/publishers/me/reports/conversion/download-report?siteId=123&fromDate=2020-01-19&toDate=2020-01-19&campaignIds=1&locale=en&periodBase=CONVERSION_DATE&conversionStatuses=APPROVED&invoiceNumber=InvoiceNo',
            excelFileName, csvFileMIMEType);
    });

    it('Method requestConversionReportForAsyncExport SHOULD handle approvedAndPendingForMerchant status WHEN status is approvedAndPendingForMerchant', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approvedAndPendingForMerchant;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport('2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale);
        conversionAsyncExport.campaignIds.push(campaignId);
        conversionAsyncExport.isPendingForMerchantPayment = true;

        spyOn(underTest, 'createDateForDays').withArgs(fromDate, zoneId).and.returnValue('2020-01-19')
            .withArgs(toDate, zoneId, 1).and.returnValue('2020-01-20');
        spyOn(mockApiService, 'putDataAndExtractResult').and.returnValue(of(expected));

        // when
        const actual = underTest.requestConversionReportForAsyncExport(siteId, conditions, zoneId, locale);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
        expect(mockApiService.putDataAndExtractResult).toHaveBeenCalledWith('/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport);
    });

    it('Method requestConversionReportForAsyncExport SHOULD handle merchantPaymentApproved status WHEN status is merchantPaymentApproved', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.merchantPaymentApproved;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport('2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale);
        conversionAsyncExport.campaignIds.push(campaignId);
        conversionAsyncExport.isMerchantPaymentApproved = true;

        spyOn(underTest, 'createDateForDays').withArgs(fromDate, zoneId).and.returnValue('2020-01-19')
            .withArgs(toDate, zoneId, 1).and.returnValue('2020-01-20');
        spyOn(mockApiService, 'putDataAndExtractResult').and.returnValue(of(expected));

        // when
        const actual = underTest.requestConversionReportForAsyncExport(siteId, conditions, zoneId, locale);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
        expect(mockApiService.putDataAndExtractResult).toHaveBeenCalledWith('/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport);
    });

    it('Method requestConversionReportForAsyncExport SHOULD add specific conversion status WHEN status is not all, approvedAndPendingForMerchant, or merchantPaymentApproved', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const invoiceNo = 'InvoiceNo';
        const siteId = 123;
        const campaignId = 1;
        const campaignIds = "1";
        const locale = 'en';
        const expected = 'ok';
        let conditions: ConversionReportConditions = createConversionReportConditions(fromDate, toDate, campaignIds, invoiceNo);
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.approved;
        let conversionAsyncExport: ConversionReportAsyncExport = createConversionReportAsyncExport('2020-01-19', '2020-01-20', siteId, conditions.selectedPeriodBase, locale);
        conversionAsyncExport.campaignIds.push(campaignId);
        conversionAsyncExport.conversionStatuses.push(conversionStatus.approved);

        spyOn(underTest, 'createDateForDays').withArgs(fromDate, zoneId).and.returnValue('2020-01-19')
            .withArgs(toDate, zoneId, 1).and.returnValue('2020-01-20');
        spyOn(mockApiService, 'putDataAndExtractResult').and.returnValue(of(expected));

        // when
        const actual = underTest.requestConversionReportForAsyncExport(siteId, conditions, zoneId, locale);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
        expect(mockApiService.putDataAndExtractResult).toHaveBeenCalledWith('/v1/publishers/me/reports/conversion/async-export', conversionAsyncExport);
    });

    function createRefereeReportConditions( fromDate: string, toDate: string, periodBase: string, conversionStatus: string, campaignId: string, refereeType: string ): RefereeReportConditions {
        const conditions: RefereeReportConditions = new RefereeReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = periodBase;
        conditions.selectedConversionStatus = conversionStatus;
        conditions.selectedCampaignId = campaignId;
        conditions.refereeRegistrationFromDate = refereeRegistrationFromDate;
        conditions.refereeRegistrationToDate = refereeRegistrationToDate;
        conditions.selectedRefereeType = refereeType;
        return conditions;
    }

    function createRefereeReportDetails() {
        return new RefereeReportDetails( [], 1, 2, 3 );
    }

    function createConversionReportConditions( fromDate: string, toDate: string, campaignIds: string, invoiceNumber: string ): ConversionReportConditions {
        const conditions: ConversionReportConditions = new ConversionReportConditions();
        conditions.fromDate = fromDate;
        conditions.toDate = toDate;
        conditions.selectedCampaignIds = campaignIds;
        conditions.invoiceNumber = invoiceNumber;
        conditions.selectedPeriodBase = periodBase.conversionDate;
        conditions.selectedConversionStatus = conversionStatus.all;
        conditions.page = 1;
        conditions.limit = 10;
        return conditions;
    }

    function createConversionReportAsyncExport( fromDate: string, toDate: string, siteId: number, periodBase: string, locale: string ): ConversionReportAsyncExport {
        const conversionAsyncExport: ConversionReportAsyncExport = new ConversionReportAsyncExport( fromDate, toDate );
        conversionAsyncExport.siteIds.push( siteId );
        conversionAsyncExport.periodBase = periodBase;
        conversionAsyncExport.locale = locale;
        return conversionAsyncExport;
    }
    
    function createConversion( reward: number ): ConversionReportDetail {
        let conversion: ConversionReportDetail = {
            verificationId: 'test-verification-id',
            status: 'APPROVED' as any,
            clickTime: '2023-01-01T00:00:00Z',
            conversionTime: '2023-01-01T00:00:00Z',
            confirmationTime: '2023-01-01T00:00:00Z',
            customerType: 'test-customer',
            reward: reward,
            hasProduct: false,
            deviceType: 'DESKTOP' as any,
            brandName: 'test-brand',
            ipAddress: '127.0.0.1',
            country: 'US',
            city: 'Test City',
            userAgent: 'test-user-agent',
            deviceBrand: 'test-device',
            browser: 'test-browser',
            referrerDomain: 'test.com',
            referrerUrl: 'https://test.com',
            utmSubId: [],
            targetSubId: [],
            optSubId: [],
            customSubId: [],
            clickUserAgent: 'test-click-user-agent',
            clickedAffiliationLink: 'https://test.com/link'
        };
        return conversion;
    }

    function createConversionProducts(): ConversionProduct[] {
        let conversion1: ConversionProduct = new ConversionProduct();
        conversion1.categoryId = "finance";
        conversion1.productId = "12";
        conversion1.quantity = 30;
        let conversion2: ConversionProduct = new ConversionProduct();
        conversion2.categoryId = "house";
        conversion2.productId = "4";
        conversion2.quantity = 20;
        return [conversion1, conversion2];
    }
});

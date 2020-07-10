import { inject, TestBed } from '@angular/core/testing';
import { Assert } from '../../../assert';
import {
    ApiService,
    ConversionReport,
    LocalizationService,
    MomentService,
    ReportService
} from '../../../../app';
import { Observable, of } from "rxjs";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }
}

export class MockLocalizationService {
}

export class MockMomentService {
    getFormattedUtcDateWithZoneId( date: string, format: string, zoneId: string ): string {
        return null;
    }
}

describe( 'ReportService Test', () => {
    let underTest: ReportService;
    const mockApiService: MockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MockMomentService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ReportService, LocalizationService, MomentService,
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MomentService, useValue: mockMomentService }]
        } );
    } );

    beforeEach( inject( [ReportService], ( reportService: ReportService, momentService: MomentService ) => {
        underTest = reportService;
    } ) );

    it( 'Method createFormattedDateTime SHOULD return correct dateTime WHEN called', () => {
        // given
        const date = '2019-12-06T12:45:09';
        const format = 'YYYY-MM-DDTHH:mm:ss';
        const zoneId = 'Asia/Jakarta';
        const formattedDate = '2019-12-06 20:45:09';
        const expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        spyOn( mockMomentService, 'getFormattedUtcDateWithZoneId' ).and.returnValue( formattedDate );
        spyOn( underTest, 'encodeURIComponent' ).and.returnValue( expected );

        // when
        const actual = underTest.createFormattedDateTime( date, zoneId );

        // then
        Assert.assertSame( expected, actual );
        expect( mockMomentService.getFormattedUtcDateWithZoneId ).toHaveBeenCalledWith( date, format, zoneId );
        expect( underTest.encodeURIComponent ).toHaveBeenCalledWith( formattedDate );
    } );

    it( 'Method getRewardDetail SHOULD return correct reward detail report WHEN called', () => {
        // given
        const expectedUrl: string = '/v1/publishers/me/reports/reward/detail?transactionId=transactionId123&status=PENDING&conversionTime=2019-12-06T20:45:09&siteId=60';
        const transactionId: string = 'transactionId123';
        const status: string = 'PENDING';
        const conversionTime = '2019-12-06T20:45:09';
        const siteId = '60';
        const zoneId = 'Asia/Jakarta';
        const expected: ConversionReport = new ConversionReport();
        spyOn( underTest, 'createFormattedDateTime' ).and.returnValue( conversionTime );
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getRewardDetail( transactionId, status, conversionTime, siteId, zoneId );

        // then
        expect( underTest.createFormattedDateTime ).toHaveBeenCalledWith( conversionTime, zoneId );
        expect( mockApiService.getData ).toHaveBeenCalledWith( expectedUrl );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

} );

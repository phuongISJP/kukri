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

    it( 'Method getRewardDetail SHOULD return correct reward detail report WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/reports/reward/detail?transactionId=transactionId123&siteId=456';
        const transactionId: string = 'transactionId123';
        const siteId: string = '456';
        const expected: ConversionReport = new ConversionReport();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getRewardDetail( transactionId, siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

} );

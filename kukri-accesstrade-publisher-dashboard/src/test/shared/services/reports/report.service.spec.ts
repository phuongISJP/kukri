import { Assert } from 'src/test/assert';
import { TestBed, inject } from '@angular/core/testing';
import { TranslateService } from "@ngx-translate/core";
import { conversionStatus, periodBase } from '../../../../app/shared/constants';
import { ItemGroup, RefereeReport } from '../../../../app/shared/models';
import {
    ApiService,
    LocalizationService,
    MomentService,
    ReportService
} from '../../../../app/shared/services';

import {
    RefereeReportConditions,
    RefereeReportDetails
} from '../../../../app/shared/models';

import { of, Observable } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

export class MockLocalizationService {
    
}

describe( 'ReportService Test', () => {
    let underTest: ReportService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MomentService();

    const zoneId: string = "Asia/Kuala_Lumpur";
    const refereeRegistrationFromDate = 'refereeRegistrationFromDate';
    const refereeRegistrationToDate = 'refereeRegistrationToDate';

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: MockLocalizationService },
                { provide: MomentService, useValue: MomentService }
            ]
        });
    });

    beforeEach(
        inject( [ApiService, LocalizationService, MomentService], (
            apiService: ApiService,
            localizationService: LocalizationService,
            momentService: MomentService) => {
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
        const conditions: RefereeReportConditions = createRefereeReportConditions( fromDate, toDate, periodBase.confirmationDate, conversionStatus.approved, '11' );

        spyOn( underTest, 'createDateParameterForDays' ).and.returnValue( '2020-01-19' );

        const expected: RefereeReportDetails  = createRefereeReportDetails();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getRefereeReport( conditions, zoneId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/referee?fromDate=2020-01-19&toDate=2020-01-19&periodBase=CONFIRMATION_DATE&refereeRegistrationFromDate=2020-01-19&refereeRegistrationToDate=2020-01-19&conversionStatus=APPROVED&campaignId=11' );

        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationFromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationToDate, zoneId, 1 );
    });

    it( 'Method getRefereeReport SHOULD call correct API request and return correct data WHEN conversion status is all and campaign ID is Zero', () => {
        // given
        const fromDate = 'fromDate';
        const toDate = 'toDate';
        const conditions: RefereeReportConditions = createRefereeReportConditions( fromDate, toDate, periodBase.confirmationDate, conversionStatus.all, '0' );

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
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/reports/referee?fromDate=2020-01-19&toDate=2020-01-19&periodBase=CONFIRMATION_DATE&refereeRegistrationFromDate=2020-01-19&refereeRegistrationToDate=2020-01-19' );

        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( fromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( toDate, zoneId, 1 );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationFromDate, zoneId );
        expect( underTest.createDateParameterForDays ).toHaveBeenCalledWith( refereeRegistrationToDate, zoneId, 1 );
    });

    function createRefereeReportConditions( fromDate: string, toDate: string, periodBase: string, conversionStatus: string, campaignId: string ): RefereeReportConditions {
        const conditions: RefereeReportConditions = new RefereeReportConditions( fromDate, toDate );
        conditions.periodBase = periodBase;
        conditions.selectedConversionStatus = conversionStatus;
        conditions.selectedCampaignId = campaignId;
        conditions.refereeRegistrationFromDate = refereeRegistrationFromDate;
        conditions.refereeRegistrationToDate = refereeRegistrationToDate;
        return conditions;
    }

    function createRefereeReportDetails() {
        return new RefereeReportDetails( [], 1, 2, 3 );
    }
});

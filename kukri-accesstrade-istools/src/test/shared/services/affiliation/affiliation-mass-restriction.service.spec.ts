import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    AffiliationMassRestrictionConditions,
    AffiliationMassRestriction,
    AffiliationMassRestrictionService
} from '../../../../app';
import { of, Observable } from 'rxjs';
import { Assert } from 'src/test/assert';
import { HttpResponse } from '@angular/common/http';

export class MockApiService {
    postDataAndExtractData( path: string, data: any ): Observable<any> {
        return of( path );
    }
}

describe( 'AffiliationMassRestrictionService Test', () => {
    let underTest: AffiliationMassRestrictionService;
    const mockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [AffiliationMassRestrictionService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach( inject( [AffiliationMassRestrictionService], (
        affiliationService: AffiliationMassRestrictionService ) => {
        underTest = affiliationService;
    }) );

    it( 'Method insertAffiliationMassRestriction SHOULD insert affiliation restriction by publisher and return correct data WHEN called', () => {
        // given
        const url: string = '/v1/staff/affiliations/mass-restriction';
        const expected: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        const conditions = new AffiliationMassRestrictionConditions();
        conditions.countryCode = 'ID'
        conditions.includeCampaignIdsFlag = true;
        conditions.restrictionType = 'PUBLISHER'
        conditions.campaignIds = '1';
        conditions.publisherIds = '10';
        conditions.siteIds = '5';
        const insertDetails = new AffiliationMassRestriction( 'ID', [1], [10], [], 'PUBLISHER', true );

        spyOn( mockApiService, 'postDataAndExtractData' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.insertAffiliationMassRestriction( conditions )

        // then
        expect( mockApiService.postDataAndExtractData ).toHaveBeenCalledWith( url, insertDetails );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it( 'Method insertAffiliationMassRestriction SHOULD insert affiliation restriction by site and return correct data WHEN called', () => {
        // given
        const url: string = '/v1/staff/affiliations/mass-restriction';
        const expected: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        const conditions = new AffiliationMassRestrictionConditions();
        conditions.countryCode = 'ID'
        conditions.includeCampaignIdsFlag = true;
        conditions.restrictionType = 'SITE'
        conditions.campaignIds = '1';
        conditions.publisherIds = '10';
        conditions.siteIds = '5';
        const insertDetails = new AffiliationMassRestriction( 'ID', [1], [], [5], 'SITE', true );

        spyOn( mockApiService, 'postDataAndExtractData' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.insertAffiliationMassRestriction( conditions )

        // then
        expect( mockApiService.postDataAndExtractData ).toHaveBeenCalledWith( url, insertDetails );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it( 'Method convertToNumber SHOULD return correct data WHEN input ids is valid', () => {
        // given
        let ids = '1';

        // when
        let actual = underTest.convertToNumber( ids );

        // then
        expect( actual ).toEqual( [1] );
    });

    it( 'Method convertToNumber SHOULD return correct data WHEN input ids is not valid', () => {
        // given
        let ids = '';

        // when
        let actual = underTest.convertToNumber( ids );

        // then
        expect( actual ).toEqual( [] );
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});

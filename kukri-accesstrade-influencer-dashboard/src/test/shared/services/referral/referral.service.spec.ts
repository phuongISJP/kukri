import { Assert } from 'src/test/assert';
import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService, ReferralService
} from '../../../../app';
import { of, Observable } from 'rxjs';

export class MockApiService {
    postDataAndExtractResult( path: string, data: any ): Observable<any> {
        return of( path );
    }

    getData( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'ReferralService Test', () => {
    let underTest: ReferralService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ReferralService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [ReferralService], (
        referralService: ReferralService ) => {
        underTest = referralService;
    } ) );

    it( 'Method upsertReferral SHOULD upsert referral data WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/referral/referral-setting';
        const expected: boolean = true;
        spyOn( mockApiService, 'postDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.upsertReferral();

        // then
        expect( mockApiService.postDataAndExtractResult ).toHaveBeenCalledWith( url, '' );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method findReferralCampaignId SHOULD return referral campaign id WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/referral/referral-setting/campaign-id';
        const campaignId = 12;
        spyOn( mockApiService, 'getData' ).and.returnValue( of( campaignId ) );

        // when
        const actual = underTest.findReferralCampaignId();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( campaignId, value );
        });
    });

    it( 'Method isReferralAvailable SHOULD return referral campaign id WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/referral/referral-setting/is-referral-available';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.isReferralAvailable();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        });
    });
} );

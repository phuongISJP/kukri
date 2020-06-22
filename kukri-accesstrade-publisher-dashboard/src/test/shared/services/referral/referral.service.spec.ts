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
} );

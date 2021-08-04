import { TestBed, inject } from '@angular/core/testing';
import { Http } from '@angular/http';
import { ApiService, CreativeService } from '../../../../app/shared/services';
import { of, Observable } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

export class MockHttp { }

describe( 'CreativeService Test', () => {
    let underTest: CreativeService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Http, useValue: new MockHttp() },
                { provide: ApiService, useValue: mockApiService }
            ]
        });
    });

    beforeEach(
        inject( [ Http, ApiService ], (
            http: Http,
            apiService: ApiService) => {
                underTest = new CreativeService( http, apiService );
            }
    ));

    it( 'Method isShownGoogleAdsUrls SHOULD return call correct API request and correct data WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/account/is-shown-google-ads-urls';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.isShownGoogleAdsUrls();

        // then
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });
});

import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService, LocalizationService, SiteService
} from '../../../../app';
import { of, Observable } from 'rxjs';
import { Assert } from 'src/test/assert';
import { Http } from '@angular/http';

export class MockApiService {
    getDataAndExtractDataWithoutJwt(): Observable<any> {
        return of( null );
    }
}

export class MockHttp {
}

export class MockLocalizationService {
}

describe( 'PublisherAccountService Test', () => {
    let underTest: SiteService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [SiteService,
                { provide: Http, useValue: new MockHttp() },
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService }]
        } );
    } );

    beforeEach( inject( [SiteService], (
        siteService: SiteService ) => {
        underTest = siteService;
    } ) );

    it( 'Method isAccessibleUrl SHOULD return correct value WHEN called', () => {
        // given
        const url: string = '/accessible/site/url?siteUrl=';
        const siteUrl = "www.test.com";
        const expected = true;
        spyOn( mockApiService, 'getDataAndExtractDataWithoutJwt' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.isAccessibleUrl( siteUrl );

        // then
        expect( mockApiService.getDataAndExtractDataWithoutJwt ).toHaveBeenCalledWith( url + siteUrl );
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );
} );
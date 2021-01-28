import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService, LocalizationService, SiteService
} from '../../../../app';
import { of, Observable } from 'rxjs';
import { Assert } from 'src/test/assert';
import { Http } from '@angular/http';

export class MockApiService {
    postDataAndExtractDataWithoutJwt(): Observable<any> {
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

    it( 'Method isAvailableUrl SHOULD return correct value WHEN called', () => {
        // given
        const url: string = '/validate/site/url';
        const expected = true;
        const siteUrl = "www.test.com";
        spyOn( mockApiService, 'postDataAndExtractDataWithoutJwt' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.isAvailableUrl(siteUrl);

        // then
        expect( mockApiService.postDataAndExtractDataWithoutJwt ).toHaveBeenCalledWith( url, {
            "siteUrl": siteUrl
        } );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );
} );
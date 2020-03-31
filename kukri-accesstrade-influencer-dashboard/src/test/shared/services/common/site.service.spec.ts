import { inject, TestBed } from '@angular/core/testing';
import { Country, SiteService, ApiService } from '../../../../app';
import { Observable, of } from "rxjs";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'SiteService Test', () => {
    let underTest: SiteService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [SiteService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach( inject( [SiteService], ( siteService: SiteService ) => {
        underTest = siteService;
    }) );

    it( 'Method getCurrentSiteId SHOULD return correct site number WHEN it is available in localStorage', () => {
        // given
        localStorage.setItem( 'currentSiteId', '2' );
        const expected: string = '2';

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect( actual ).toBe( expected );
    });

    it( 'Method setCurrentSiteId SHOULD set correct site number into localStorage WHEN called', () => {
        // given
        const expected: string = '2';

        // when
        underTest.setCurrentSiteId( 2 );

        // then
        expect( localStorage.getItem( 'currentSiteId' ) ).toBe( expected );
    });

    it( 'Method getSite SHOULD return correct site WHEN called', () => {
        // given
        const expected = '/v1/publishers/me/sites/2';

        // when
        const actual = underTest.getSite( 2 );

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method listSites SHOULD return correct data WHEN called', () => {
        // given
        const expected = '/v1/publishers/me/sites';

        // when
        const actual = underTest.listSites();

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });
});

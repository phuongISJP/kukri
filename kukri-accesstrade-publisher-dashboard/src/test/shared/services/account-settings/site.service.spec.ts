import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    LocalizationService,
    SiteService,
    SmartLinkTagKeyDetailsModel
} from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getDataAndExtractDataWithoutJwt(): Observable<any> {
        return of( null );
    }

    getData(): Observable<any> {
        return of( null );
    }
}

export class MockLocalizationService {
}

describe( 'SiteService Test', () => {
    let underTest: SiteService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [SiteService,
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService }]
        } );
    } );

    beforeEach( inject( [SiteService], (
        siteService: SiteService ) => {
        underTest = siteService;
    } ) );

    it( 'Method getSmartLinkTagKey SHOULD return correct value WHEN called', () => {
        // given
        const siteId: number = 123;
        const url: string = `/v1/publishers/me/sites/${siteId}/smart-link-tag-key`;
        const expected = new SmartLinkTagKeyDetailsModel();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getSmartLinkTagKey( siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url);
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it( 'Method generateSmartLinkTagKey SHOULD return correct value WHEN called', () => {
        // given
        const siteId: number = 123;
        const url: string = `/v1/publishers/me/sites/${siteId}/generate-smart-link-tag-key`;
        const expected = new SmartLinkTagKeyDetailsModel();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.generateSmartLinkTagKey( siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url);
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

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

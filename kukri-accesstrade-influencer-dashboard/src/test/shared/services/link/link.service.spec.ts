import {inject, TestBed} from '@angular/core/testing';
import {ApiService, Link, LinkCreationRequest, LinkService} from '../../../../app';
import {Observable, of} from 'rxjs';
import {HttpResponse} from '@angular/common/http';
import {Assert} from '../../../assert';

class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }

    postDataAndExtractData( path: string, data: any ): Observable<any> {
        return of(path);
    }

    putDataAndExtractData( path: string, data: any ): Observable<any> {
        return of(path);
    }
}

describe('LinkService', () => {
    let underTest: LinkService;
    const mockApiService: MockApiService = new MockApiService();
    const siteId = '2';
    const name = 'name';
    const linkUrl = 'http://test.com';
    const creativeId = 123;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [LinkService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach( inject( [LinkService], ( linkService: LinkService ) => {
        underTest = linkService;
    }) );

    it( 'Method getCurrentSiteId SHOULD return correct site number WHEN it is available in localStorage', () => {
        // given
        localStorage.setItem( 'currentSiteId', siteId );
        const expected = '2';

        // when
        const actual = underTest.getCurrentSiteId();

        // then
        expect( actual ).toBe( expected );
    });

    it( 'Method listLinks SHOULD return correct data WHEN called', () => {
        // given
        const expected = `/v1/publishers/me/influencer/${siteId}/creatives/custom-links`;

        // when
        const actual = underTest.listLinks(siteId);

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method addLink SHOULD return correct data WHEN called', () => {
        // given
        const url = `/v1/publishers/me/influencer/${siteId}/creatives/custom`;
        const expected: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        const request: LinkCreationRequest = new LinkCreationRequest(name, linkUrl);
        spyOn( mockApiService, 'postDataAndExtractData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.addLink(siteId, request);

        // then
        expect( mockApiService.postDataAndExtractData ).toHaveBeenCalledWith( url, request );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it( 'Method updateLink SHOULD return correct data WHEN called', () => {
        // given
        const url = `/v1/publishers/me/influencer/${siteId}/creatives/custom`;
        const expected: HttpResponse<any> = new HttpResponse( { body: 'json', status: 200 });
        const request: Link = new Link(creativeId, name, linkUrl);
        spyOn( mockApiService, 'putDataAndExtractData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.updateLink(siteId, request);

        // then
        expect( mockApiService.putDataAndExtractData ).toHaveBeenCalledWith( url, request );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });
    });

    it( 'Method getLinkDetails SHOULD return correct data WHEN called', () => {
        // given
        const expected = `/v1/publishers/me/influencer/${siteId}/creative/${creativeId}`;

        // when
        const actual = underTest.getLinkDetails(creativeId, siteId);

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method setMessage SHOULD set correct message WHEN called', () => {
        // given
        const expected = 'this is message';

        // when
        underTest.setMessage(expected);

        // then
        underTest.successMessage$.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });
});

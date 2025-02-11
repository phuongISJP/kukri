import { inject, TestBed } from '@angular/core/testing';
import { ApiService, PublisherAccountService } from '../../../../app';
import { Observable, of } from 'rxjs';
import { Assert } from 'src/test/assert';

export class MockApiService {
    getPlainText(): Observable<any> {
        return of( null );
    }

    getData(): Observable<any> {
        return of( null );
    }
}

describe( 'PublisherAccountService Test', () => {
    let underTest: PublisherAccountService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [PublisherAccountService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [PublisherAccountService], (
        publisherAccountService: PublisherAccountService ) => {
        underTest = publisherAccountService;
    } ) );

    it( 'Method getHashedPublisherId SHOULD return correct hashed publisher id WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/account/hashed-publisher-id';
        const expected: string = 'hashedId';
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getHashedPublisherId();

        // then
        expect( mockApiService.getPlainText ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method getIsSmartLinkTagIsEnabled SHOULD return correct hashed publisher id WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/is-smart-link-tag-enabled';
        const expected: string = 'true';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getIsSmartLinkTagIsEnabled();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it('Method accountSettingsChecking SHOULD return correct statuses WHEN called', () => {
        // given
        const url: string = '/v1/publisher/me/account-setting-checking';
        const expected = {
            isBankAccountValid: true,
            isBankPassbookValid: true,
        }
        spyOn(mockApiService, 'getData').and.returnValue(of(expected));

        // when
        const actual = underTest.accountSettingsChecking();

        // then
        expect(mockApiService.getData).toHaveBeenCalledWith(url);
        actual.subscribe(value => {
            Assert.assertSame(expected, value);
        });
    });
} );

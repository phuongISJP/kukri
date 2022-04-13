import { TestBed, inject } from '@angular/core/testing';
import { ApiService, StaffAccountService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getPlainText( path: string ): Observable<string> {
        return of( path );
    }
}

describe( 'StaffAccountService Test', () => {
    let underTest: StaffAccountService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [StaffAccountService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [StaffAccountService], (
        staffAccountService: StaffAccountService ) => {
        underTest = staffAccountService;
    } ) );

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it( 'Method getEmail SHOULD return login staff email WHEN called', () => {
        // given
        const expected = 'staff@accesstrade.com';
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getEmail();

        // then
        expect( mockApiService.getPlainText ).toHaveBeenCalledWith( '/v1/staff/account/email' );
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
    } );
} );

import { inject, TestBed } from '@angular/core/testing';
import { ApiService, PermissionService } from "../../../../app/";
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getPlainText() {
    }
}

describe( 'Permission Test', () => {
    let underTest: PermissionService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ PermissionService,
                { provide: ApiService, useValue: mockApiService }
            ]
        } )
    } );

    beforeEach( inject( [ PermissionService ], ( permissionService: PermissionService ) => {
        underTest = permissionService;
    } ) );

    it( "Method isAllCountryDataAccessPermitted SHOULD return the correct value WHEN called", () => {
        // given
        let expected = "Result";
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( Observable.of( "Result" ) );

        // when
        let actual = underTest.isAllCountryDataAccessPermitted();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected )
            }
        )
    } );

    it( "Method hasPermission SHOULD return the correct value WHEN called", () => {
        // given
        let expected = true;
        let permissionName = "permission_name";
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( Observable.of( true ) );

        // when
        let actual = underTest.hasPermission(permissionName);

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected )
            }
        )
    } );
} );
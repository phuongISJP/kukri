import { inject, TestBed } from '@angular/core/testing';
import { ApiService, PermissionService } from "../../../../app/";
import { Observable, of } from "rxjs";

export class MockApiService {
    getData() {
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
        const expected = "Result";
        spyOn( mockApiService, 'getData' ).and.returnValue( of( "Result" ) );

        // when
        const actual = underTest.isAllCountryDataAccessPermitted();

        // then
        actual.subscribe(
            value => {
                expect( value.toString() ).toBe( expected )
            }
        )
    } );

    it( "Method hasPermission SHOULD return the correct value WHEN called", () => {
        // given
        const expected = true;
        const permissionName = "permission_name";
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.hasPermission(permissionName);

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected )
            }
        )
    } );

    it( "Method hasTaxMassUpdatePermission SHOULD return the correct value WHEN called", () => {
        // given
        const expected = true;
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.hasTaxMassUpdatePermission();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected )
            }
        )
    } );
} );

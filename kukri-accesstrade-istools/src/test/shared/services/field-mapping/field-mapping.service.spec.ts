import { inject, TestBed } from '@angular/core/testing';
import { ApiService, FieldMappingService } from '../../../../app';
import { Observable } from 'rxjs/Observable';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of( path );
    }
}

describe( 'FieldMappingService Test', () => {
    let underTest: FieldMappingService;
    let mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ FieldMappingService,
                { provide: ApiService, useValue: mockApiService } ]
        } );
    } );

    beforeEach( inject( [ FieldMappingService ], ( fieldMappingService: FieldMappingService ) => {
        underTest = fieldMappingService;
    } ) );

    it( 'Method getFieldMappingSetting SHOULD return correct data WHEN called', () => {
        // given
        let expected = "data";
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of( "data" ) );

        // when
        let actual = underTest.getFieldMappingSetting( 123 );

        // then
        actual.subscribe(
            data => {
                expect( data ).toBe( expected );
            }
        )
    } );

    it( 'Method getDefaultFieldMappingSetting SHOULD return correct data WHEN called', () => {
        // given
        let expected = "data";
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of( "data" ) );

        // when
        let actual = underTest.getDefaultFieldMappingSetting();

        // then
        actual.subscribe(
            data => {
                expect( data ).toBe( expected );
            }
        )
    } );
} );
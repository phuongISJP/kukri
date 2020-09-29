import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService, CountryService
} from '../../../../app';
import { of } from 'rxjs';

export class MockApiService {
    getDataAndExtractDataWithoutJwt() {
    }
}

describe( 'CountryService Test', () => {
    let underTest: CountryService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ CountryService,
                { provide: ApiService, useValue: mockApiService } ]
        } );
    } );

    beforeEach( inject( [ CountryService ], ( countryService: CountryService ) => {
        underTest = countryService;
    } ) );

    it( 'Method getCountries SHOULD return all countries WHEN called', () => {
        // given
        const expected: string = "All Countries";
        spyOn( mockApiService, 'getDataAndExtractDataWithoutJwt' ).and.returnValue( of( "All Countries" ) );

        // when
        const actual = underTest.getCountries();

        // then
        actual.subscribe(
            value => {
                expect( value.toString() ).toBe( expected );
            }
        )
    } );
} );

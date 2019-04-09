import { inject, TestBed } from '@angular/core/testing';
import { CountryService } from '../../../../app';
import { ApiService } from "../../../../app/shared/services/common/api.service";
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getDataAndExtractDataWithoutJwt() {
    }

    getPlainText() {

    }
}

describe( 'CheckboxService Test', () => {
    let underTest: CountryService;
    const mockApiService: MockApiService = new MockApiService();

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
        let expected: string = "All Countries";
        spyOn( mockApiService, 'getDataAndExtractDataWithoutJwt' ).and.returnValue( Observable.of( "All Countries" ) );

        // when
        let actual = underTest.getCountries();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it( 'Method getCountryCode SHOULD return correct country code WHEN called', () => {
        // given
        let expected: string = "CountryCode";
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( Observable.of( "CountryCode" ) );

        // when
        let actual = underTest.getCountryCode();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );
} );
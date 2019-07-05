import { inject, TestBed } from '@angular/core/testing';
import { Country, CountryService } from '../../../../app';
import { ApiService } from "../../../../app/shared/services/common/api.service";
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getDataAndExtractDataWithoutJwt() {
    }

    getPlainText() {
    }

    getData() {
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
        const expected: string = "All Countries";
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

    it( 'Method getStaffCountryCode SHOULD return correct country code WHEN called', () => {
        // given
        const expected: string = "CountryCode";
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( Observable.of( expected ) );

        // when
        let actual = underTest.getStaffCountryCode();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it( 'Method getPermittedCountries SHOULD return correct countries WHEN called', () => {
        // given
        const expected: Country[]  = [
            { code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" },
            { code: "SG", name: "Singapore", zoneId: "Asia/Singapore" } ];
        spyOn( mockApiService, 'getData' ).and.returnValue( Observable.of( expected ) );

        // when
        let actual = underTest.getPermittedCountries();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/countries/permitted' );
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );
} );
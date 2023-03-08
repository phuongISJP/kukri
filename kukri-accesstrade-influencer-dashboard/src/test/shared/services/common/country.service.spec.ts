import { inject, TestBed } from '@angular/core/testing';
import { Country, CountryService } from '../../../../app';
import { ApiService } from "../../../../app/shared/services/common/api.service";
import { of } from "rxjs";

export class MockApiService {
    getDataAndExtractDataWithoutJwt(): any {
    }

    getPlainText(): any {
    }

    getData(...params : any): any {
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

    it( 'Method getStaffCountryCode SHOULD return correct country code WHEN called', () => {
        // given
        const expected: string = "CountryCode";
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getStaffCountryCode();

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
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getPermittedCountries();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/countries/permitted' );
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );

    it( 'Method getZoneId SHOULD return correct zoneId WHEN it is not available in localStorage', () => {
        // given
        const expected: string = 'Asia/Kuala_Lumpur';
        spyOn( localStorage , 'getItem' ).and.returnValue( null );
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );
        
        // when
        const actual = underTest.getZoneId();

        // then
        actual.subscribe(
                value => {
                    expect( value ).toBe( expected );
                }
            )
    } );

    it( 'Method getZoneId SHOULD return correct zoneId WHEN it is available in localStorage', () => {
        // given
        localStorage.setItem('zoneId', 'Asia/Kuala_Lumpur');
        const expected: string = 'Asia/Kuala_Lumpur';
        
        // when
        const actual = underTest.getZoneId();

        // then
        actual.subscribe(
                value => {
                    expect( value ).toBe( expected );
                }
            )
    } );

    it( 'Method getCountryCode SHOULD return correct countries WHEN it is available in localStorage', () => {
        // given
        localStorage.setItem('countryCode', 'Asia/Kuala_Lumpur');
        const expected: string = 'Asia/Kuala_Lumpur';
        
        // when
        const actual = underTest.getCountryCode();

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method getPublisherCountryCode SHOULD return correct value WHEN called', () => {
        // given
        const expected: string = "CountryCode";
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getPublisherCountryCode();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        )
    } );
} );
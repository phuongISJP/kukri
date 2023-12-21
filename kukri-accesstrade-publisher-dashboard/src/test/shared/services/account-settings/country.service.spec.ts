import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService, CountryService
} from '../../../../app';
import { of } from 'rxjs';
import {Http} from '@angular/http';

export class MockApiService {
    getDataAndExtractDataWithoutJwt() { }
    getData() { }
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

    it( 'Method getActiveCountries SHOULD return active countries WHEN called', () => {
        // given
        const expected: string = "Activate Countries";
        spyOn( mockApiService, 'getDataAndExtractDataWithoutJwt' ).and.returnValue( of( "Activate Countries" ) );

        // when
        const actual = underTest.getActiveCountries();

        // then
        actual.subscribe(
            value => {
                expect( value.toString() ).toBe( expected );
            }
        )
    } );

    it( 'Method isSuperPointEnabled SHOULD return correct value WHEN called', () => {
        // given
        const expected: boolean = true;
        spyOn( mockApiService, 'getData' ).and.returnValue( of(expected) );

        // when
        const actual = underTest.isSuperPointEnabled();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        );
    } );

    it( 'Method isUrlAccessibleValidationEnabled SHOULD return correct value WHEN called', () => {
        // given
        const expected: boolean = true;
        spyOn( mockApiService, 'getData' ).and.returnValue( of(expected) );

        // when
        const actual = underTest.isUrlAccessibleValidationEnabled();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        );
    } );

    it( 'Method isPendingFormerchantPayment SHOULD return correct value WHEN called', () => {
        // given
        const expected: boolean = true;
        spyOn( mockApiService, 'getData' ).and.returnValue( of(expected) );

        // when
        const actual = underTest.isPendingFormerchantPayment();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        );
    } );
} );

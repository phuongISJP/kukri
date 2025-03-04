import { inject, TestBed } from '@angular/core/testing';
import { Country, CountryService } from '../../../../app';
import { ApiService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getDataAndExtractDataWithoutJwt(url: string): Observable<any> {
        return null;
    }

    getPlainText(): Observable<any> {
        return null;
    }

    getData( url: string ): Observable<any> {
        return null;
    }
}

describe( 'CheckboxService Test', () => {
    let underTest: CountryService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [CountryService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [CountryService], ( countryService: CountryService ) => {
        underTest = countryService;
    } ) );

    it( 'Method getCountries SHOULD return all countries WHEN called', () => {
        // given
        const expected = 'All Countries';
        spyOn( mockApiService, 'getDataAndExtractDataWithoutJwt' ).and.returnValue( of( 'All Countries' ) );

        // when
        const actual = underTest.getCountries();

        // then
        actual.subscribe(
            value => {
                expect( value.toString() ).toBe( expected );
            }
        );
    } );

    it( 'Method getStaffCountryCode SHOULD return correct country code WHEN called', () => {
        // given
        const expected = 'CountryCode';
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getStaffCountryCode();

        // then
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        );
    } );

    it( 'Method getPermittedCountries SHOULD return correct countries WHEN called', () => {
        // given
        const expected: Country[] = [
            { code: 'ID', name: 'Indonesia', zoneId: 'Asia/Jakarta' },
            { code: 'SG', name: 'Singapore', zoneId: 'Asia/Singapore' }];
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getPermittedCountries();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/countries/permitted' );
        actual.subscribe(
            value => {
                expect( value ).toBe( expected );
            }
        );
    } );
} );

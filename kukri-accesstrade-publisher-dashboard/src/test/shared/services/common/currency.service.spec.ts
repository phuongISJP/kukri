import { inject, TestBed } from '@angular/core/testing';
import { ApiService, CurrencyService } from '../../../../app/shared/services';
import { Currency } from '../../../../app/shared';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

describe( 'CurrencyService Test', () => {
    let underTest: CurrencyService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ApiService, useValue: mockApiService }
            ]
        });
    });

    beforeEach(
        inject( [ApiService], ( apiService: ApiService ) => {
            underTest = new CurrencyService( apiService );
        }
    ) );

    it( 'Method getAvailableCurrencies SHOULD return call correct API request and correct data WHEN called', () => {
        // given
        const expected = [new Currency()];
        spyOn( mockApiService, 'getData' ).and.returnValue( of(expected) );

        // when
        const actual = underTest.getAvailableCurrencies();

        // then
        actual.subscribe( actualData => {
            expect( actualData ).toEqual( expected );
        } );
    });

});

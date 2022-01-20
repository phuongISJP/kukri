import { TestBed, inject } from '@angular/core/testing';
import { ApiService, MonthlyClosureService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'MonthlyClosureService Test', () => {
    let underTest: MonthlyClosureService;
    let mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [MonthlyClosureService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [MonthlyClosureService], (
        monthlyClosureService: MonthlyClosureService ) => {
        underTest = monthlyClosureService;
    } ) );

    it( 'Method findTheMonthBeforeClosedMonth SHOULD return correct closedMonths WHEN called', () => {
        // given
        const expected: string = 'MAY';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.findTheMonthBeforeClosedMonth();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/monthly-closing/the-month-before-closed-month' );
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
    } );
} );

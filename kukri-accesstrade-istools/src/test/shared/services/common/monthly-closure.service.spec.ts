import { TestBed, inject } from '@angular/core/testing';
import { ApiService, ClosureTargetMonth, MonthlyClosureService } from '../../../../app';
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

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it( 'Method getClosedMonths SHOULD return correct closedMonths WHEN called', () => {
        // given
        const expected: ClosureTargetMonth[] = [{ countryCode: "ID", targetMonth: "2019-01" }, { countryCode: "MY", targetMonth: "2019-06" }];
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.getClosedMonths();

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/monthly-closure/closed-months' );
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
    } );
} );

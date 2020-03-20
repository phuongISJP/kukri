import { TestBed, inject } from '@angular/core/testing';

import { LastestReportComponent } from '../../app/dashboard/reports/lastest-report/lastest-report.component';
import { PaymentsService } from '../../app/shared/services/payments';
import { MomentService } from '../../app/shared/services/common';
import { Location } from '@angular/common';

class MockMomentService {
    getMoment(): any {
        return '';
    }
    formatMonth(): string {
        return '';
    }
};

class MockPaymentsService {
};

export class MockLocation {
    back(): void { }
};
describe('LastestReportComponent', () => {
    let underTest: LastestReportComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockPaymentsService = new MockPaymentsService();
    const mockMomentService = new MockMomentService();
    beforeEach(() => {

        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: PaymentsService, useValue: mockPaymentsService },
                { provide: MomentService, useValue: mockMomentService }
            ]
        });
    });

    beforeEach( inject( [Location, PaymentsService, MomentService],
            (location: Location, momentService: MomentService, paymentsService: PaymentsService) => {
        underTest = new LastestReportComponent(location, momentService, paymentsService);
    } ) );

    it( 'Method ngOnInit SHOULD call loadReportItems data WHEN called', () => {
        // given
        underTest.lastestReport = true;
        underTest.timeChange = 0;
        spyOn( underTest, 'getReportData' ).and.stub();
        spyOn( underTest, 'initTimeConditions' ).and.stub();
        spyOn( underTest, 'loadReportItems' ).and.stub();

        // when
        underTest.ngOnInit()

        // then
        expect( underTest.initTimeConditions ).toHaveBeenCalled();
        expect( underTest.loadReportItems ).toHaveBeenCalled();
     } );

    it( 'Method back SHOULD move to the previous page WHEN called', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalledWith();
    });

});

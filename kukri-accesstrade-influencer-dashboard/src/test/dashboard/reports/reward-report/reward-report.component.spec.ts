import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import {
    RewardReportComponent,
    RewardReport,
    CountryService,
    LocalStorageService,
    MomentService,
    ReportService
} from '../../../../app';

export class MockCountryService {
    getCountryCode(): string { return null; }
    getZoneId(): Observable<string> { return null; }
}

export class MockLocalStorageService {
    setItem( key: string, value: any ): void { };
    getStringItem( key: string ): string | null {
        return null;
    };
    removeItem( key: string ): void {
    };
}

export class MockMomentService {
    getMomentStartDateOfLatestMonths(): any { return null; }
    getStartDateOfThisMonth(): string { return "2020-03-01";}
    addMonths(): string { return; }
}

export class MockReportService {
    getConversionGroupedByTransactionReport(): Observable<RewardReport[]> {
        return null;
    }
}

class MockActivatedRoute {
};

describe("RewardReportComponent", () => {
    let underTest: RewardReportComponent;
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockMomentService: MockMomentService = new MockMomentService();
    const mockReportService: MockReportService = new MockReportService();
    const mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                        { provide: CountryService, useValue: mockCountryService },
                        { provide: LocalStorageService, useValue: mockLocalStorageService },
                        { provide: MomentService, useValue: mockMomentService },
                        { provide: ReportService, useValue: mockReportService },
                        { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
    });
    
    beforeEach( inject ([ActivatedRoute, CountryService, LocalStorageService, MomentService, ReportService],
            (activatedRoute: ActivatedRoute,
             countryService: CountryService,
             localStorageService: LocalStorageService,
             momentService: MomentService,
             reportService: ReportService
             ) => {
                 underTest = new RewardReportComponent(activatedRoute, countryService,
                    localStorageService, momentService, reportService);
             })
    );
    
    it('Method ngOnInit SHOULD set correct report data WHEN API call is successful', fakeAsync(()  => {
        // given
        const expectedCountryCode = 'ID';
        const expectedZonedId: string = "Asia/Kuala_Lumpur";
        const expectedTime: string = "2020-03-01";
        const expectedRewards = initRewardReport();
        spyOn( mockCountryService, 'getCountryCode').and.returnValue( expectedCountryCode );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );
        spyOn( mockMomentService, 'getMomentStartDateOfLatestMonths' ).and.returnValue( expectedTime );
        spyOn( mockMomentService, 'getStartDateOfThisMonth' ).and.returnValue( expectedTime );
        spyOn( mockMomentService, 'addMonths' ).and.returnValue( expectedTime );
        spyOn( mockReportService, 'getConversionGroupedByTransactionReport' ).and.returnValue( Observable.of( expectedRewards ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'getSiteIdParameter' ).and.returnValue( '10' );

        // when
        underTest.ngOnInit();
        tick(50);

        // then
        expect( underTest.countryCode ).toEqual(expectedCountryCode);
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( underTest.firstDateOfThisMonth ).toEqual(expectedTime);
        expect( underTest.currentTime ).toEqual( expectedTime );
        expect( underTest.rewardReports ).toEqual( expectedRewards );
        expect ( underTest.showLoader ).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
    }));

    it( 'Method loadReportData SHOULD set currentTime as pageTime WHEN pageTime exist', () => {
        // given
        const expectedPageTime = '2020-03-01';
        const expectedZonedId: string = "Asia/Kuala_Lumpur";
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'initializeData' ).and.stub();
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( expectedPageTime );
        spyOn( mockLocalStorageService, 'removeItem' ).and.stub();
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );

        // when
        underTest.loadReportData();

        // then
        expect( underTest.currentTime ).toEqual( expectedPageTime );
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( 'pageTime' );
        expect( mockLocalStorageService.removeItem ).toHaveBeenCalledWith( 'pageTime' );
        expect( underTest.initializeData ).toHaveBeenCalled();
    } );

    it( 'Method loadReportData SHOULD set currentTime as firstDateOfThisMonth WHEN pageTime does not exist', () => {
        // given
        const expectedTime: string = '2020-03-01';
        const expectedZonedId: string = "Asia/Kuala_Lumpur";
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'initializeData' ).and.stub();
        spyOn( mockLocalStorageService, 'getStringItem' ).and.stub();
        spyOn( mockMomentService, 'getStartDateOfThisMonth' ).and.returnValue( expectedTime );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );

        // when
        underTest.loadReportData();

        // then
        expect( underTest.currentTime ).toEqual( expectedTime );
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( 'pageTime' );
        expect( underTest.initializeData ).toHaveBeenCalled();
    } );

    it( 'Method getRewardDetailUrl SHOULD return correct URL WHEN call', () => {
        // given
        const rewardReport = new RewardReport( "2020-03-04T16:10:00", "1974921208", "35.00", "PENDING" );
        const expectedUrl = '/#/dashboard/reports/reward-detail?transactionId=1974921208&status=PENDING&conversionTime=2020-03-04T16:10:00';

        // when
        const actual = underTest.getRewardDetailUrl( rewardReport );

        // then
        expect( actual).toEqual( expectedUrl );
    } );

    function initRewardReport(): RewardReport[] {
        const rewardRaw1 = new RewardReport("2020-03-04T16:10:00+0000", "25342VAI", "35.00", "PENDING");
        const rewardRaw2 = new RewardReport("2020-03-04T16:10:00+0000", "25342VAI1", "40.00", "APPROVED");
        
        return [rewardRaw1, rewardRaw2];
    }
});
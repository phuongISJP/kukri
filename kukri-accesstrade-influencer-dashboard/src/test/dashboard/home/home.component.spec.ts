import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { CountryService, ReportService, LocalStorageService, SummaryReport, HomeComponent } from '../../../app';

class MockRouter {
    navigate(): void { }
};

class MockReportService {
    getSummaryReport( zoneId: string ): Observable<SummaryReport> {
        return Observable.of( null );
    }
};

class MockCountryService {
    getZoneId(): Observable<String> {
        return Observable.of( null );
    }
};

class MockLocalStorageService {
    getStringItem(): string { return null };
};

describe( 'HomeComponent', () => {
    let underTest: HomeComponent;
    const mockRouter = new MockRouter();
    const mockReportService = new MockReportService();
    const mockCountryService = new MockCountryService();
    const mockLocalStorageService = new MockLocalStorageService();
    beforeEach(() => {

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        });
    });

    beforeEach( inject( [Router, ReportService, CountryService, LocalStorageService],
        (
            router: Router,
            reportService: ReportService,
            countryService: CountryService,
            localStorageService: LocalStorageService ) => {
            underTest = new HomeComponent( router, reportService, countryService, localStorageService );
        }) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        const countryCode = 'ID';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( countryCode );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'getSummaryReport' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual( countryCode );
    });

    it( 'Method getSummaryReport SHOULD set correct summary report WHEN summary API call is successful', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const summaryReport = new SummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReport ) );
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReport ).toBe( summaryReport );
    });

    it( 'Method getSummaryReport SHOULD set correct summary report WHEN summary API call is failed', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const summaryReport = new SummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.throw( summaryReport ) );
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReport ).toBeUndefined();
    });

    it( 'Method getSummaryReport SHOULD not set summary report WHEN summary API call is failed', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const summaryReport = new SummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.throw( summaryReport ) );
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReport ).toBeUndefined();
    });

    it( 'Method getSummaryReport SHOULD not set summary report WHEN getZoneId API call is failed', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const summaryReport = new SummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.throw( zoneId ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReport ) );

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBeUndefined();
        expect( underTest.summaryReport ).toBeUndefined();
    });

});
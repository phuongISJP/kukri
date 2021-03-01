import { inject, TestBed } from "@angular/core/testing";
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from "rxjs"
import * as moment from 'moment';
import { ItemGroup } from '../../../../app/shared/models/common';
import { RefereeReportComponent } from "../../../../app/dashboard/referral/referee-report/referee-report.component";
import {
    conversionStatus,
    defaultPeriodForDailyReport,
    dateLimit,
    googleChartsTable,
    localStorageName,
    refereeReportTableColumnNames,
    reportMaxDate
} from '../../../../app/shared/constants';
import {
    RefereeReport,
    RefereeReportDetails,
    RefereeReportConditions,
    GoogleTableOptions
} from "../../../../app/shared/models/reports/";
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    ReportService,
    SiteService,
    PublisherAccountService,
} from "../../../../app/shared/services";

class MockCreativeService {}

class MockCampaignService {
    listRunningCampaignsName(  ): Observable<ItemGroup[]> {
        return null;
    }
}

class MockDateRangePickerService {
    generateOptions( startDate: string, endDate: string, alwaysShowCalendars: boolean = true, showCustomRangeLabel:boolean = true ): any {
    }
}

class MockMomentService {
    getDateDaysBefore( numberOfDaysBefore: number ) {}
    getDateToday() {}
    getMomentDate( date: string ):any {
        return null;
    }
    formatDate( momentDate: any ): string {
        return null;
    }
}

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison: boolean = false ): GoogleTableOptions {
        return null;
    }
}

class MockReportService {
    getRefereeReport( conditions: RefereeReportConditions, zoneId: string ): Observable<RefereeReportDetails> {
        return null;
    }
}

class MockLocalizationService {
    localize( message: string ) {
        return null;
    }
}

class MockFileService {}

class MockCountryService {
    getCurrency(): Observable<string> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId() {}
}

class MockActivatedRoute {}

class MockTranslateService {
    onLangChange: Observable<any> = null;
}

class MockPublisherAccountService {
    getCurrency(): Observable<string> {
        return null;
    }
}


describe( 'Test RefereeReportComponent: ', () => {
    let underTest: RefereeReportComponent;

    let mockCreativeService: MockCreativeService = new MockCreativeService();
    let mockCampaignService: MockCampaignService = new MockCampaignService();
    let mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
    let mockMomentService: MockMomentService = new MockMomentService();
    let mockGoogleChartsService: MockGoogleChartsService = new MockGoogleChartsService();
    let mockReportService: MockReportService = new MockReportService();
    let mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    let mockFileService: MockFileService = new MockFileService();
    let mockCountryService: MockCountryService = new MockCountryService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockActivatedRoute = new MockActivatedRoute();
    let mockTranslateService = new MockTranslateService();
    let mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();

    const totalClicksCount: number = 11;
    const totalConversionsCount: number = 22;
    const totalReward: number = 33.33;
    const zoneId: string = "Asia/Kuala_Lumpur";
    const conditions = new RefereeReportConditions( '', '' );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, CampaignService, DateRangePickerService, MomentService, GoogleChartsService, ReportService, LocalizationService, FileService, CountryService, ActivatedRoute, TranslateService, PublisherAccountService],
        ( creativeService: CreativeService,
          siteService: SiteService,
          campaignService: CampaignService,
          dateRangePickerService: DateRangePickerService,
          momentService: MomentService,
          googleChartsService: GoogleChartsService,
          reportService: ReportService,
          localizationService: LocalizationService,
          fileService: FileService,
          countryService: CountryService,
          activatedRoute: ActivatedRoute,
          translateService: TranslateService,
          publisherAccountService: PublisherAccountService) => {
            underTest = new RefereeReportComponent(
                dateRangePickerService,
                momentService,
                creativeService,
                siteService,
                campaignService,
                translateService,
                googleChartsService,
                reportService,
                localizationService,
                fileService,
                countryService,
                publisherAccountService );
        } ) );

    it( 'Method initConditions SHOULD set value to from date and to date WHEN called', () => {
        // given
        const fromDate = '2020-01-18';
        const toDate = '2020-01-19';
        spyOn( mockMomentService, 'getDateDaysBefore' ).and.returnValue( fromDate );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );
        spyOn( underTest, 'loadRunningCampaigns' ).and.stub();

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.conditions.fromDate );
        expect( toDate ).toBe( underTest.conditions.toDate );

        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalledWith( defaultPeriodForDailyReport );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( underTest.loadRunningCampaigns ).toHaveBeenCalled();
    });

    it( 'Method initRefereeRegistrationDateRangePicker SHOULD set range picker by calling generateOptions method and set date limit and max date WHEN called', () => {
        // given
        const fromDate = '2020-01-18';
        const toDate = '2020-01-19';
        let expectedDateRangePickerResult: any = {
            options:{
                maxDate: moment( '2020-01-01' ),
                dateLimit: {
                    days: 1
                }
            } 
        };
        const expectedMaxDate = moment( reportMaxDate );
        spyOn( mockDateRangePickerService, 'generateOptions' ).and.returnValue( expectedDateRangePickerResult );
        spyOn( mockMomentService, 'getMomentDate' ).and.returnValue( expectedMaxDate );

        // when
        underTest.initRefereeRegistrationDateRangePicker( fromDate, toDate );

        // then
        expect ( expectedDateRangePickerResult ).toBe( underTest.refereeRegistrationDateRangePicker );
        expect ( expectedMaxDate ).toBe( underTest.refereeRegistrationDateRangePicker.options.maxDate );
        expect ( dateLimit ).toBe( underTest.refereeRegistrationDateRangePicker.options.dateLimit.days );

        expect( mockDateRangePickerService.generateOptions ).toHaveBeenCalledWith( fromDate, toDate );
        expect( mockMomentService.getMomentDate ).toHaveBeenCalledWith( reportMaxDate );
    });

    it( 'Method loadRunningCampaigns SHOULD set campaigns WHEN API call is successful', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listRunningCampaignsName' ).and.returnValue( of( campaigns ) );

        // when
        underTest.loadRunningCampaigns();

        // then
        expect ( campaigns ).toBe( underTest.campaignsForSelector );
        expect ( false ).toBe( underTest.isLoading );
        expect( mockCampaignService.listRunningCampaignsName ).toHaveBeenCalled();
    });

    it( 'Method loadRunningCampaigns SHOULD not set campaigns WHEN error occurred and error instance is error', () => {
        // given
        const error: Error = new Error();
        spyOn( mockCampaignService, 'listRunningCampaignsName' ).and.returnValue( throwError( error ) );

        // when
        underTest.loadRunningCampaigns();

        // then
        expect( underTest.campaignsForSelector ).toEqual( [] );
        expect ( false ).toBe( underTest.isLoading );
    });

    it( 'Method showReport SHOULD set report and report count and call some methods WHEN API call is successful and report size is not 0', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const refereeReport: RefereeReport = new RefereeReport();
        const reportItems: RefereeReport[] = [ refereeReport ];
        const refereeReportDetails: RefereeReportDetails = createRefereeReportDetails( reportItems );
        spyOn( mockReportService, 'getRefereeReport' ).and.returnValue( of( refereeReportDetails ) );

        spyOn( underTest, 'setReportTableColumnNames' ).and.stub();
        spyOn( underTest, 'saveConditions' ).and.stub();
        spyOn( underTest, 'drawTable' ).and.stub();
        spyOn( underTest, 'resetSummaryData' ).and.stub();
        spyOn( underTest, 'setIdToString').and.stub();

        // when
        underTest.showReport();

        // then
        expect ( false ).toBe( underTest.isLoading );

        expect ( reportItems ).toBe( underTest.report );
        expect ( totalClicksCount  ).toBe( underTest.totalClicksCount );
        expect ( totalConversionsCount  ).toBe( underTest.totalConversionsCount );
        expect ( totalReward  ).toBe( underTest.totalReward );

        expect( mockReportService.getRefereeReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.setReportTableColumnNames ).toHaveBeenCalled();
        expect( underTest.saveConditions ).toHaveBeenCalledWith( localStorageName.refereeReport );
        expect( underTest.drawTable ).toHaveBeenCalled();
        expect( underTest.resetSummaryData ).toHaveBeenCalled();
    });

    it( 'Method showReport SHOULD not set report and report count and not call some methods WHEN API call is successful and report size is 0', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const reportItems: RefereeReport[] = [];
        const refereeReportDetails: RefereeReportDetails = createRefereeReportDetails( reportItems );

        spyOn( mockReportService, 'getRefereeReport' ).and.returnValue( of( refereeReportDetails ) );
        spyOn( underTest, 'resetSummaryData' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect ( false ).toBe( underTest.isLoading );
        expect ( 0 ).toBe( underTest.totalClicksCount );
        expect ( 0 ).toBe( underTest.totalConversionsCount );
        expect ( 0 ).toBe( underTest.totalReward );

        expect( mockReportService.getRefereeReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.resetSummaryData ).toHaveBeenCalled();
    });

    it( 'Method showReport SHOULD not set report and report count and not call some methods WHEN error occurred and error instance is error', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const error: Error = new Error();
        spyOn( mockReportService, 'getRefereeReport' ).and.returnValue( throwError( error ) );

        // when
        underTest.showReport();

        // then
        expect ( false ).toBe( underTest.isLoading );
        expect ( 0 ).toBe( underTest.totalClicksCount );
        expect ( 0 ).toBe( underTest.totalConversionsCount );
        expect ( 0 ).toBe( underTest.totalReward );

        expect( mockReportService.getRefereeReport ).toHaveBeenCalledWith( conditions, zoneId );
    });

    it( 'Method setCurrency SHOULD call API and set currency code WHEN called', () => {
        // given
        const countryCode: string = 'SG';
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( countryCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( countryCode ).toBe( underTest.currencyCode );
    });

    it( 'Method drawTable SHOULD set report to table option and set current table page size WHEN called', () => {
        // given
        const reportItems: RefereeReport[] = [];
        underTest.report = reportItems;
        underTest.refereeReportTableColumnNames = refereeReportTableColumnNames;
        const googleTableOptions = new GoogleTableOptions();
        googleTableOptions.options = googleChartsTable.options;
        spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

        // when
        underTest.drawTable();

        // then
        expect( googleTableOptions ).toBe( underTest.tableOptions );
        expect( googleChartsTable.options.pageSize ).toBe( underTest.currentTablePageSize );
        expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( underTest.report, underTest.refereeReportTableColumnNames );
    });

    it( 'Method setTablePageSize SHOULD set current table page size and call drawTable method WHEN called', () => {
        // given
        const size: number = 100;
        underTest.tableOptions = new GoogleTableOptions();
        underTest.tableOptions.options = googleChartsTable.options;
        spyOn( underTest, 'drawTable' ).and.stub();

        // when
        underTest.setTablePageSize( size );

        // then
        expect( size ).toBe( underTest.tableOptions.options.pageSize );
        expect( underTest.drawTable ).toHaveBeenCalled();
    });

    it( 'Method updateReportTableAndChartOnLanguageChange SHOULD set call drawTable method WHEN table option is found', () => {
        // given
        mockTranslateService.onLangChange = Observable.of( { lang: 'en' } );
        underTest.tableOptions = new GoogleTableOptions();
        spyOn( underTest, 'drawTable' ).and.stub();

        // when
        underTest.updateReportTableAndChartOnLanguageChange();

        // then
        expect( underTest.drawTable ).toHaveBeenCalled();
    });

    it( 'Method changePendingStatusToAll SHOULD set all to conversion status condition WHEN conversion status condition is pending', () => {
        // given
        underTest.conditions = new RefereeReportConditions( '', '' );
        underTest.conditions.selectedConversionStatus = conversionStatus.pending;
 
        // when
        underTest.changePendingStatusToAll();

        // then
        expect( conversionStatus.all ).toBe( underTest.conditions.selectedConversionStatus );
    });

    it( 'Method onRefereeRegistrationDateRangeSelected SHOULD set date to referee registration date condition WHEN called', () => {
        // given
        underTest.conditions = new RefereeReportConditions( '', '' );
        const rangeStartDate = '2020-01-18';
        const rangeEndDate = '2020-01-18';
        let momentRange: any = {};
        momentRange.start = rangeStartDate;
        momentRange.end = rangeEndDate;
        const refereeRegistrationDate = '2020-01-18';

        spyOn( mockMomentService, 'formatDate' ).and.returnValue( refereeRegistrationDate );

        // when
        underTest.onRefereeRegistrationDateRangeSelected( momentRange );

        // then
        expect( refereeRegistrationDate ).toBe( underTest.conditions.refereeRegistrationFromDate );
        expect( refereeRegistrationDate ).toBe( underTest.conditions.refereeRegistrationToDate );

        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( rangeStartDate );
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( rangeEndDate );
    });

    it( 'Method resetSummaryData SHOULD set zero to total count WHEN called', () => {
        // given
        underTest.totalClicksCount = 1;
        underTest.totalConversionsCount = 1;
        underTest.totalReward = 1;

        // when
        underTest.resetSummaryData( );

        // then
        expect ( 0 ).toBe( underTest.totalClicksCount );
        expect ( 0 ).toBe( underTest.totalConversionsCount );
        expect ( 0 ).toBe( underTest.totalReward );
    });

    it( 'Method setIdToString SHOULD set correct value WHEN called', () => {
        // given
        const refereeId = '111';
        const refereeStatus = 'aktif';
        const refereeReport1 : RefereeReport = new RefereeReport();
        refereeReport1.refereeId = refereeId
        refereeReport1.refereeStatus = 'activated';
        const reportItems: RefereeReport[] = [ refereeReport1 ];
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( refereeStatus );

        // when
        underTest.setIdToString(reportItems);

        // then
        expect( refereeId ).toBe( refereeReport1.refereeId );
        expect( refereeStatus ).toBe( refereeReport1.refereeStatus );
    });

    function createRefereeReportDetails( reportItems: RefereeReport[] ) {
        return new RefereeReportDetails( reportItems, totalClicksCount, totalConversionsCount, totalReward );
    }
});
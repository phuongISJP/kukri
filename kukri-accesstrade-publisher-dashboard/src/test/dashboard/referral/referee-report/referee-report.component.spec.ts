import { inject, TestBed } from "@angular/core/testing";
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, Observable, of, throwError } from "rxjs"
import * as moment from 'moment';
import {
    CampaignReport,
    CampaignReportConditions,
    campaignReportTableColumnNames,
    CampaignService,
    conversionStatus,
    CountryService,
    CreativeService,
    dateLimit,
    DateRangePickerService,
    defaultPeriodForDailyReport,
    FileService,
    GoogleChartsService,
    googleChartsTable,
    GoogleTableOptions,
    ItemGroup,
    LocalizationService,
    localStorageName,
    MomentService,
    PagesService,
    performanceBy,
    PublisherAccountService,
    RefereeReport,
    RefereeReportComponent,
    RefereeReportConditions,
    RefereeReportDetails,
    refereeReportTableColumnNames,
    reportColumnName,
    reportMaxDate,
    ReportService,
    SiteService
} from '../../../../app';
import { Store } from "@ngrx/store";
import { AppState } from "../../../../app/store/app.state";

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

    getBarChartOptions( report: any[], chartMajorAxis: string, chartSeriesName: string, isColumnPercentageType: boolean, maxBarNumber: number ) {
        return null;
    }

    isSmartPhoneWidth() {
    }
}

class MockReportService {
    getRefereeReport( conditions: RefereeReportConditions, zoneId: string ): Observable<RefereeReportDetails> {
        return null;
    }

    getRefereeCampaignReport( conditions: CampaignReportConditions, zoneId: string ): Observable<CampaignReport[]> {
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

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockStore {
    select ( key: string ) {
        return null;
    }
}

describe( 'Test RefereeReportComponent: ', () => {
    let underTest: RefereeReportComponent;

    const mockCreativeService: MockCreativeService = new MockCreativeService();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService: MockMomentService = new MockMomentService();
    const mockGoogleChartsService: MockGoogleChartsService = new MockGoogleChartsService();
    const mockReportService: MockReportService = new MockReportService();
    const mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    const mockFileService: MockFileService = new MockFileService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockTranslateService = new MockTranslateService();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    const mockPagesService = new MockPagesService();
    const mockStore = new MockStore();

    const totalClicksCount: number = 11;
    const totalConversionsCount: number = 22;
    const totalReward: number = 33.33;
    const zoneId: string = "Asia/Kuala_Lumpur";
    const conditions = new RefereeReportConditions( '', '' );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: PagesService, useValue: mockPagesService },
                { provide: Store, useValue: mockStore }
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService,
            MomentService,
            CreativeService,
            SiteService,
            CampaignService,
            TranslateService,
            GoogleChartsService,
            ReportService,
            LocalizationService,
            FileService,
            CountryService,
            PublisherAccountService,
            PagesService,
            Store],
        ( dateRangePickerService: DateRangePickerService,
          momentService: MomentService,
          creativeService: CreativeService,
          siteService: SiteService,
          campaignService: CampaignService,
          translateService: TranslateService,
          googleChartsService: GoogleChartsService,
          reportService: ReportService,
          localizationService: LocalizationService,
          fileService: FileService,
          countryService: CountryService,
          publisherAccountService: PublisherAccountService,
          pagesService: PagesService,
          store: Store<AppState>,
        ) => {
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
                publisherAccountService,
                pagesService,
                store
            );
            mockPagesService.pageTitle.next( 'Referee Report' );
        } ) );

    it( 'Method initConditions SHOULD set value to from date and to date WHEN called', () => {
        // given
        const fromDate = '2020-01-18';
        const toDate = '2020-01-19';
        spyOn( mockMomentService, 'getDateDaysBefore' ).and.returnValue( fromDate );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.conditions.fromDate );
        expect( toDate ).toBe( underTest.conditions.toDate );

        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalledWith( defaultPeriodForDailyReport );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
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

    it( 'Method showReport SHOULD get referee report WHEN performance by referee', () => {
        // given
        underTest.conditions = conditions;
        underTest.conditions.performanceBy = performanceBy.referee;
        underTest.isRefereeReportShowing = false;

        spyOn( underTest, 'getRefereeReport' ).and.stub();
        spyOn( underTest, 'saveConditions' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.getRefereeReport ).toHaveBeenCalled();
        expect( underTest.isRefereeReportShowing ).toBeTruthy();
        expect( underTest.saveConditions ).toHaveBeenCalledWith( localStorageName.refereeReport );
    } );

    it( 'Method showReport SHOULD get campaign report WHEN performance by campaign', () => {
        // given
        underTest.conditions = conditions;
        underTest.conditions.performanceBy = performanceBy.campaign;
        underTest.isRefereeReportShowing = true;

        spyOn( underTest, 'getRefereeCampaignReport' ).and.stub();
        spyOn( underTest, 'saveConditions' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.getRefereeCampaignReport ).toHaveBeenCalled();
        expect( underTest.isRefereeReportShowing ).toBeFalsy();
        expect( underTest.saveConditions ).toHaveBeenCalledWith( localStorageName.refereeReport );
    } );

    it( 'Method getRefereeReport SHOULD set report and report count and call some methods WHEN API call is successful and report size is not 0', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const refereeReport: RefereeReport = new RefereeReport();
        const reportItems: RefereeReport[] = [refereeReport];
        const refereeReportDetails: RefereeReportDetails = createRefereeReportDetails( reportItems );
        spyOn( mockReportService, 'getRefereeReport' ).and.returnValue( of( refereeReportDetails ) );

        spyOn( underTest, 'setReportTableColumnNames' ).and.stub();
        spyOn( underTest, 'drawRefereeTable' ).and.stub();
        spyOn( underTest, 'resetSummaryData' ).and.stub();
        spyOn( underTest, 'setIdToString' ).and.stub();

        // when
        underTest.getRefereeReport();

        // then
        expect( false ).toBe( underTest.isLoading );

        expect( reportItems ).toBe( underTest.report );
        expect( totalClicksCount ).toBe( underTest.totalClicksCount );
        expect( totalConversionsCount ).toBe( underTest.totalConversionsCount );
        expect( totalReward ).toBe( underTest.totalReward );

        expect( mockReportService.getRefereeReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.setReportTableColumnNames ).toHaveBeenCalled();
        expect( underTest.drawRefereeTable ).toHaveBeenCalled();
        expect( underTest.resetSummaryData ).toHaveBeenCalled();
    } );

    it( 'Method getRefereeReport SHOULD not set report and report count and not call some methods WHEN API call is successful and report size is 0', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const reportItems: RefereeReport[] = [];
        const refereeReportDetails: RefereeReportDetails = createRefereeReportDetails( reportItems );

        spyOn( mockReportService, 'getRefereeReport' ).and.returnValue( of( refereeReportDetails ) );
        spyOn( underTest, 'resetSummaryData' ).and.stub();

        // when
        underTest.getRefereeReport();

        // then
        expect( false ).toBe( underTest.isLoading );
        expect( 0 ).toBe( underTest.totalClicksCount );
        expect( 0 ).toBe( underTest.totalConversionsCount );
        expect( 0 ).toBe( underTest.totalReward );

        expect( mockReportService.getRefereeReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.resetSummaryData ).toHaveBeenCalled();
    } );

    it( 'Method getRefereeReport SHOULD not set report and report count and not call some methods WHEN error occurred and error instance is error', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const error: Error = new Error();
        spyOn( mockReportService, 'getRefereeReport' ).and.returnValue( throwError( () =>  error ) );

        // when
        underTest.getRefereeReport();

        // then
        expect( false ).toBe( underTest.isLoading );
        expect( 0 ).toBe( underTest.totalClicksCount );
        expect( 0 ).toBe( underTest.totalConversionsCount );
        expect( 0 ).toBe( underTest.totalReward );

        expect( mockReportService.getRefereeReport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method getRefereeCampaignReport SHOULD set report and call some methods WHEN API call is successful', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const siteId = 1;
        const campaignReport: CampaignReport = createCampaignReportData();
        const reportItems: CampaignReport[] = [campaignReport];
        spyOn( mockReportService, 'getRefereeCampaignReport' ).and.returnValue( of( reportItems ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        spyOn( underTest, 'drawCampaignTable' ).and.stub();
        spyOn( underTest, 'drawBarChart' ).and.stub();

        // when
        underTest.getRefereeCampaignReport();

        // then
        expect( false ).toBe( underTest.isLoading );

        expect( reportItems ).toBe( underTest.campaignReport );

        expect( mockReportService.getRefereeCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.drawCampaignTable ).toHaveBeenCalled();
        expect( underTest.drawBarChart ).toHaveBeenCalled();
    } );

    it( 'Method getRefereeCampaignReport SHOULD not set report and not call some methods WHEN error occurred and error instance is error', () => {
        // given
        underTest.conditions = conditions;
        underTest.zoneId = zoneId;

        const siteId = 1;
        const error: Error = new Error();
        spyOn( mockReportService, 'getRefereeCampaignReport' ).and.returnValue( throwError( () =>  error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.getRefereeCampaignReport();

        // then
        expect( false ).toBe( underTest.isLoading );
        expect( true ).toBe( underTest.isFailed );

        expect( mockReportService.getRefereeCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method setCurrency SHOULD call API and set currency code WHEN called', () => {
        // given
        const currencyCode: string = 'SGD';
        spyOn( mockStore, 'select' ).and.returnValue( of( currencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( currencyCode ).toBe( underTest.currencyCode );
    });

    it( 'Method drawRefereeTable SHOULD set report to table option and set current table page size WHEN called', () => {
        // given
        const reportItems: RefereeReport[] = [];
        underTest.report = reportItems;
        underTest.refereeReportTableColumnNames = refereeReportTableColumnNames;
        const googleTableOptions = new GoogleTableOptions();
        googleTableOptions.options = googleChartsTable.options;
        spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

        // when
        underTest.drawRefereeTable();

        // then
        expect( googleTableOptions ).toBe( underTest.tableRefereeOptions );
        expect( googleChartsTable.options.pageSize ).toBe( underTest.currentTablePageSize );
        expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( underTest.report, underTest.refereeReportTableColumnNames );
    });

    it( 'Method drawCampaignTable SHOULD set report to table option and set current table page size WHEN called', () => {
        // given
        const reportItems: CampaignReport[] = [];
        underTest.campaignReport = reportItems;
        underTest.campaignReportTableColumnNames = campaignReportTableColumnNames;
        const googleTableOptions = new GoogleTableOptions();
        googleTableOptions.options = googleChartsTable.options;
        spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

        // when
        underTest.drawCampaignTable();

        // then
        expect( googleTableOptions ).toBe( underTest.tableCampaignOptions );
        expect( googleChartsTable.options.pageSize ).toBe( underTest.currentTablePageSize );
        expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( underTest.campaignReport, underTest.campaignReportTableColumnNames );
    });

    it( 'Method setRefereeTablePageSize SHOULD set current table page size and call drawTable method WHEN called', () => {
        // given
        const size: number = 100;
        underTest.tableRefereeOptions = new GoogleTableOptions();
        underTest.tableRefereeOptions.options = googleChartsTable.options;
        spyOn( underTest, 'drawRefereeTable' ).and.stub();

        // when
        underTest.setRefereeTablePageSize( size );

        // then
        expect( size ).toBe( underTest.tableRefereeOptions.options.pageSize );
        expect( underTest.drawRefereeTable ).toHaveBeenCalled();
    });

    it( 'Method setCampaignTablePageSize SHOULD set current table page size and call drawTable method WHEN called', () => {
        // given
        const size: number = 100;
        underTest.tableCampaignOptions = new GoogleTableOptions();
        underTest.tableCampaignOptions.options = googleChartsTable.options;
        spyOn( underTest, 'drawCampaignTable' ).and.stub();

        // when
        underTest.setCampaignTablePageSize( size );

        // then
        expect( size ).toBe( underTest.tableCampaignOptions.options.pageSize );
        expect( underTest.drawCampaignTable ).toHaveBeenCalled();
    });

    it( 'Method updateReportTableAndChartOnLanguageChange SHOULD set call drawRefereeTable method WHEN referee table option is found', () => {
        // given
        mockTranslateService.onLangChange = of( { lang: 'en' } );
        underTest.tableRefereeOptions = new GoogleTableOptions();
        spyOn( underTest, 'drawRefereeTable' ).and.stub();

        // when
        underTest.updateReportTableAndChartOnLanguageChange();

        // then
        expect( underTest.drawRefereeTable ).toHaveBeenCalled();
    });

    it( 'Method updateReportTableAndChartOnLanguageChange SHOULD set call drawCampaignTable method WHEN campaign table option is found', () => {
        // given
        mockTranslateService.onLangChange = of( { lang: 'en' } );
        underTest.tableCampaignOptions = new GoogleTableOptions();
        spyOn( underTest, 'drawCampaignTable' ).and.stub();

        // when
        underTest.updateReportTableAndChartOnLanguageChange();

        // then
        expect( underTest.drawCampaignTable ).toHaveBeenCalled();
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

    it( 'Method drawBarChart SHOULD draw bar chart WHEN campaign report less than default bar number and full chart is false', () => {
        // given
        underTest.chartSeriesName = reportColumnName[reportColumnName.conversions];
        underTest.chartMajorAxis = reportColumnName[reportColumnName.campaignDisplayedName];

        const campaignReport: CampaignReport = createCampaignReportData();
        const reportItems: CampaignReport[] = [campaignReport];
        underTest.campaignReport = reportItems;
        underTest.isFullChartShown = false;
        spyOn( mockGoogleChartsService, 'getBarChartOptions' ).and.stub();
        spyOn( underTest, 'getCampaignDisplayedName' ).and.returnValue( 'campaignName' );
        // when
        underTest.drawBarChart();

        // then
        expect( mockGoogleChartsService.getBarChartOptions ).toHaveBeenCalledWith( reportItems, underTest.chartMajorAxis, underTest.chartSeriesName, false, 1 );
    } );

    it( 'Method drawBarChart SHOULD draw bar chart WHEN campaign report less than default bar number and full chart is true', () => {
        // given
        underTest.chartSeriesName = reportColumnName[reportColumnName.conversions];
        underTest.chartMajorAxis = reportColumnName[reportColumnName.campaignDisplayedName];

        const campaignReport: CampaignReport = createCampaignReportData();
        const reportItems: CampaignReport[] = [campaignReport];
        underTest.campaignReport = reportItems;
        underTest.isFullChartShown = true;
        spyOn( mockGoogleChartsService, 'getBarChartOptions' ).and.stub();
        spyOn( underTest, 'getCampaignDisplayedName' ).and.returnValue( 'campaignName' );
        // when
        underTest.drawBarChart();

        // then
        expect( mockGoogleChartsService.getBarChartOptions ).toHaveBeenCalledWith( reportItems, underTest.chartMajorAxis, underTest.chartSeriesName, false, 1 );
    } );

    it( 'Method drawBarChart SHOULD draw bar chart WHEN campaign report greater than default bar number and full chart is false', () => {
        // given
        underTest.chartSeriesName = reportColumnName[reportColumnName.conversions];
        underTest.chartMajorAxis = reportColumnName[reportColumnName.campaignDisplayedName];

        const reportItems: CampaignReport[] = createCampaignReportDataList();
        underTest.campaignReport = reportItems;
        underTest.isFullChartShown = false;
        spyOn( mockGoogleChartsService, 'getBarChartOptions' ).and.stub();

        // when
        underTest.drawBarChart();

        // then
        expect( mockGoogleChartsService.getBarChartOptions ).toHaveBeenCalledWith( reportItems, underTest.chartMajorAxis, underTest.chartSeriesName, false, 10 );
    } );

    it( 'Method drawBarChart SHOULD draw bar chart WHEN campaign report greater than default bar number and full chart is true', () => {
        // given
        underTest.chartSeriesName = reportColumnName[reportColumnName.conversions];
        underTest.chartMajorAxis = reportColumnName[reportColumnName.campaignDisplayedName];

        const reportItems: CampaignReport[] = createCampaignReportDataList();
        underTest.campaignReport = reportItems;
        underTest.isFullChartShown = true;
        spyOn( mockGoogleChartsService, 'getBarChartOptions' ).and.stub();

        // when
        underTest.drawBarChart();

        // then
        expect( mockGoogleChartsService.getBarChartOptions ).toHaveBeenCalledWith( reportItems, underTest.chartMajorAxis, underTest.chartSeriesName, false, 12 );
    } );

    it( 'Method getCampaignDisplayedName SHOULD return campaign name WHEN campaign name length less than max chars can be displayed', () => {
        // given
        const campaignReport: CampaignReport = createCampaignReportData();

        // when
        let actual = underTest.getCampaignDisplayedName( campaignReport );

        // then
        expect( actual ).toBe( campaignReport.campaignName );
    } );

    it( 'Method getCampaignDisplayedName SHOULD return campaign name WHEN campaign name length greater than max chars can be displayed', () => {
        // given
        let campaignReport: CampaignReport = new CampaignReport();
        campaignReport.campaignName = 'campaignNameDisplayedFull';

        // when
        let actual = underTest.getCampaignDisplayedName( campaignReport );

        // then
        expect( actual ).toBe( 'campaignNameDispl...' );
    } );

    it( 'Method showFullChart SHOULD work correctly WHEN called', () => {
        // given
        underTest.isFullChartShown = false;
        spyOn( underTest, 'drawBarChart' ).and.stub();

        // when
        underTest.showFullChart();

        // then
        expect( underTest.isFullChartShown ).toBeTruthy();
        expect( underTest.drawBarChart ).toHaveBeenCalled();
    } );

    it( 'Method showTopChart SHOULD work correctly WHEN called', () => {
        // given
        underTest.isFullChartShown = true;
        spyOn( underTest, 'drawBarChart' ).and.stub();

        // when
        underTest.showTopChart();

        // then
        expect( underTest.isFullChartShown ).toBeFalsy();
        expect( underTest.drawBarChart ).toHaveBeenCalled();
    } );

    it( 'Method onChartSeriesChanged SHOULD work correctly WHEN called', () => {
        // given
        const selectedChartSeriesName = 'conversion';
        spyOn( underTest, 'drawBarChart' ).and.stub();

        // when
        underTest.onChartSeriesChanged( selectedChartSeriesName );

        // then
        expect( underTest.chartSeriesName ).toBe( selectedChartSeriesName )
        expect( underTest.drawBarChart ).toHaveBeenCalled();
    } );

    function createRefereeReportDetails( reportItems: RefereeReport[] ) {
        return new RefereeReportDetails( reportItems, totalClicksCount, totalConversionsCount, totalReward );
    }

    function createCampaignReportData() {
        let campaignReport = new CampaignReport();
        campaignReport.campaignId = 1;
        campaignReport.campaignName = "campaignName";
        campaignReport.campaignDisplayedName = "campaignDisplayedName";
        return campaignReport;
    }

    function createCampaignReportDataList() {
        let reportItems: CampaignReport[] = [];
        let campaignReport = new CampaignReport();
        campaignReport.campaignId = 1;
        campaignReport.campaignName = "campaignName";
        campaignReport.campaignDisplayedName = "campaignDisplayedName";
        for ( let index = 0; index < 12; index++ ) {
            reportItems.push( campaignReport );
        }
        return reportItems;
    }
});

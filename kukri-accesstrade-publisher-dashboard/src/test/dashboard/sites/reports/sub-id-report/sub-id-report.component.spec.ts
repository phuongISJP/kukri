import { inject, TestBed } from "@angular/core/testing";
import { ItemGroup } from '../../../../../app/shared/models/common';
import { Observable, of } from "rxjs";
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService,
    ChartJsService
} from "../../../../../app/shared/services";
import {
    localStorageName
} from "../../../../../app/shared/";
import {
    SubIdReportComponent
} from "src/app/dashboard/sites/reports/sub-id-report/sub-id-report.component";
import { TranslateService } from "@ngx-translate/core";
import {
    SubIdReport
} from "src/app/shared/models/reports/sub-report/sub-id-report.model";
import {
    SubIdReportConditions
} from "src/app/shared/models/reports/sub-report/sub-id-report-conditions.model";

class MockCreativeService {

}
class MockCampaignService {

    listRunningAffiliatedCampaignsName(siteId: number): Observable<ItemGroup[]> {
        return null;
    }
}
class MockDateRangePickerService {
    generateDateRangePickerOptions(fromDate: any, todate: any, maxDaysreport: number): any{
        return '';
    }
}
class MockMomentService {
    getDateDaysBefore(momentDate: any) {
        return '';
    }
}
class MockGoogleChartsService {
    getBarChartOptions() { }
    getSubIdTableOptions() { }
    jsonArrayToDataTable( jsonArray: any[], columnNames: string[] ): any[][]{
        return [];
    }
    isSmartPhoneWidth() { }
}
class MockReportService {
    getSubIdReport() { }
    roundNumericReportData(report: any[][], fractionalDigitCount: number){}
}
class MockLocalizationService {
    localizeMultiple(reportHeaderClone: string[]):void{
        return;
    }

    localizeWithParameters(exportFileName : string, parameters = {}):Observable<string> {
        return of( "" );
    }
}
class MockFileService {
    downloadCSVFile(data: (string[][] | {}), fileName: string): void{
        return ;
    }
}
class MockCountryService {

}

class MockSiteService {

    getCurrentSiteId() { }
}

class MockTranslateService {
    onLangChange: Observable<any> = null;
}

class MockPublisherAccountService {
    getCurrency(): Observable<string> {
        return null;
    }
}

class MockChartJsService {
    createChartOptions() { return null; }
}

describe('Test SubIdReportComponent: ', () => {
    let underTest: SubIdReportComponent;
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
    let mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    let mockTranslateService: MockTranslateService = new MockTranslateService();
    let mockChartJsService: MockChartJsService = new MockChartJsService();

    beforeEach(() => {
        TestBed.configureTestingModule({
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
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: ChartJsService, useValue: mockChartJsService }
            ]
        });
    });

    beforeEach( inject( [CreativeService, SiteService, CampaignService, DateRangePickerService, MomentService, GoogleChartsService, ReportService, LocalizationService, FileService, CountryService, PublisherAccountService, TranslateService, ChartJsService],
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
          publisherAccountService: PublisherAccountService,
          translate: TranslateService,
          chartJsService: ChartJsService
        ) => {
            underTest = new SubIdReportComponent(
                dateRangePickerService,
                momentService,
                siteService,
                campaignService,
                creativeService,
                translate,
                chartJsService,
                googleChartsService,
                reportService,
                localizationService,
                fileService,
                countryService,
                publisherAccountService,
            );
        } ) );

    it('Method initConditions SHOULD set value to from date and to date when called', () => {
        // given
        const fromDate = '2018-10-01';
        const toDate = '2018-10-17';
        const prieodFromDate = 6;
        const prieodToDate = 1;
        const getDateDaysBeforeBySpyOn = spyOn( mockMomentService, 'getDateDaysBefore' );
        getDateDaysBeforeBySpyOn.withArgs( prieodFromDate ).and.returnValue( fromDate );
        getDateDaysBeforeBySpyOn.withArgs( prieodToDate ).and.returnValue( toDate );
        const conditions = new SubIdReportConditions(fromDate, toDate);

        // when
        underTest.initConditions();

        // then
        expect(fromDate).toBe(underTest.conditions.fromDate);
        expect(toDate).toBe(underTest.conditions.toDate);

        expect(mockMomentService.getDateDaysBefore).toHaveBeenCalled();
        expect(underTest.conditions).toEqual(conditions);
    });

    it('Method ngOnInit SHOULD set report items when called', () => {
        // given
        const fromDate = '2021-10-01';
        const toDate = '2021-10-17';
        underTest.conditions = new SubIdReportConditions(fromDate, toDate);
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();
        spyOn(underTest, 'loadConditions').and.stub();
        spyOn(underTest, 'loadCampaigns').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(underTest, 'showReport').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.loadConditions).toHaveBeenCalledWith(localStorageName.subIdReport);
        expect(underTest.initDateRangePicker).toHaveBeenCalledWith(fromDate, toDate);
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.showReport).toHaveBeenCalled();
    });

    it('Method showReport SHOULD respond correct sub id reports table and chart when get sub id report successfully', () => {
        // given
        const subIdReportItem1: SubIdReport = createSubIdReport("google ads", 361, 345);
        const subIdReportItem2: SubIdReport = createSubIdReport("facebook ads", 361, 500);
        const expected: SubIdReport[] = [subIdReportItem1, subIdReportItem2];
        const response: Observable<SubIdReport[]> = of(expected);
        const expectedSelectedSubIdType: string = 'UTM_SOURCE';
        const expectSubIdReportTableColumnNames: string[] = ['subId', 'campaignId', 'campaignName', 'clicks', 'conversions', 'conversionRate', 'transactionAmount', 'reward', 'earningsPerClick'];
        const expectSubIdReportTableColumnNamesDispayed: string[] = ['UTM_SOURCE', 'campaignId', 'campaignName', 'clicks', 'conversions', 'conversionRate', 'transactionAmount', 'reward', 'earningsPerClick'];
        underTest.conditions = new SubIdReportConditions('', '');
        spyOn(mockReportService, 'getSubIdReport').and.returnValue(response);
        spyOn(underTest, 'saveConditions').and.stub();
        spyOn(underTest, 'drawTable').and.stub();
        spyOn(underTest, 'drawBarChart').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();

        // when
        underTest.showReport();

        // then
        expect(underTest.conditions.selectedSubIdType).toBe(expectedSelectedSubIdType);
        expect(underTest.subIdReportTableColumnNames).toEqual(expectSubIdReportTableColumnNames);
        expect(underTest.subIdReportTableColumnNamesDispayed).toEqual(expectSubIdReportTableColumnNamesDispayed);
        expect(underTest.report).toBe(expected);
        expect(underTest.saveConditions).toHaveBeenCalled();
        expect(underTest.drawTable).toHaveBeenCalled();
        expect(underTest.drawBarChart).toHaveBeenCalled();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method showReport SHOULD respond no report data is available when get sub id report is empty', () => {
        // given
        const expected: SubIdReport[] = [];
        const response: Observable<SubIdReport[]> = of(expected);
        const expectedSelectedSubIdType: string = 'UTM_SOURCE';
        const expectSubIdReportTableColumnNames: string[] = ['subId', 'campaignId', 'campaignName', 'clicks', 'conversions', 'conversionRate', 'transactionAmount', 'reward', 'earningsPerClick'];
        const expectSubIdReportTableColumnNamesDispayed: string[] = ['UTM_SOURCE', 'campaignId', 'campaignName', 'clicks', 'conversions', 'conversionRate', 'transactionAmount', 'reward', 'earningsPerClick'];
        underTest.conditions = new SubIdReportConditions('', '');
        spyOn(mockReportService, 'getSubIdReport').and.returnValue(response);
        spyOn(underTest, 'saveConditions').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'drawTable').and.stub();
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.showReport();

        // then
        expect(underTest.conditions.selectedSubIdType).toBe(expectedSelectedSubIdType);
        expect(underTest.subIdReportTableColumnNames).toEqual(expectSubIdReportTableColumnNames);
        expect(underTest.subIdReportTableColumnNamesDispayed).toEqual(expectSubIdReportTableColumnNamesDispayed);
        expect(underTest.report).toBe(expected);
        expect(underTest.saveConditions).toHaveBeenCalled();
        expect(underTest.drawTable).not.toHaveBeenCalled();
        expect(underTest.drawBarChart).not.toHaveBeenCalled();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method onChartSeriesChanged SHOULD draw bar chart when sub id type is changed', () => {
        // given
        const selectedChartSeriesName = 'clicks';
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.onChartSeriesChanged(selectedChartSeriesName);

        // then
        expect(underTest.chartSeriesName).toBe(selectedChartSeriesName);
        expect(underTest.drawBarChart).toHaveBeenCalled();
    });

    it('Method showFullChart SHOULD draw bar chart when choose bar number option all', () => {
        // given
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.showFullChart();

        // then
        expect(underTest.isFullChartShown).toBeTruthy();
        expect(underTest.drawBarChart).toHaveBeenCalled();
    });

    it('Method showTopChart SHOULD draw bar chart when choose bar number option top', () => {
        // given
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.showTopChart();

        // then
        expect(underTest.isFullChartShown).toBeFalsy();
        expect(underTest.drawBarChart).toHaveBeenCalled();
    });

    it('Method drawTable SHOULD create correct tableData and allItemsCount when called', () => {
        // given
        const subIdReportItem1: SubIdReport = createSubIdReport("google ads", 361, 345);
        const subIdReportItem2: SubIdReport = createSubIdReport("facebook ads", 361, 500);
        const reportItems: SubIdReport[] = [subIdReportItem1, subIdReportItem2];
        underTest.report = reportItems;
        underTest.currentPage = 1;
        underTest.currentPageSize = 10;

        // when
        underTest.drawTable();

        // then
        expect(underTest.tableData).toEqual(reportItems);
        expect(underTest.allItemsCount).toBe(2);
    })

    it('Method drawBarChart SHOULD create correct chartOptions and set maxBarNumber and set subIdDisplayedName when called', () => {
        // given
        const isColumnPercentageType = false;
        underTest.isFullChartShown = true;
        const maxBarNumber = 2;
        const subIdReportItem1: SubIdReport = createSubIdReport("google ads", 361, 345);
        const subIdReportItem2: SubIdReport = createSubIdReport("facebook ads", 361, 500);
        const reportItems: SubIdReport[] = [subIdReportItem1, subIdReportItem2];
        underTest.report = reportItems;
        const chartMajorAxis = 'google ads';
        underTest.chartMajorAxis = chartMajorAxis;
        const chartSeriesName = 'conversions';
        underTest.chartSeriesName = chartSeriesName;
        const googleTableOptions = new Object();
        spyOn(mockGoogleChartsService, 'getBarChartOptions').and.returnValue(googleTableOptions);

        // when
        underTest.drawBarChart();

        // then
        expect(underTest.chartOptions).toBe(googleTableOptions as any);
        expect(mockGoogleChartsService.getBarChartOptions).toHaveBeenCalledWith(reportItems, chartMajorAxis, chartSeriesName, isColumnPercentageType, maxBarNumber);
    })

    it('Method initDateRangePicker SHOULD generate date range picker options when fromDate and toDate have been selected', () => {
        // given
        const fromDate = '2018-10-01';
        const toDate = '2018-10-17';
        const periodTo = 1;
        const maxDaysReport = 180;
        spyOn(mockDateRangePickerService, 'generateDateRangePickerOptions').withArgs(fromDate, toDate, periodTo, maxDaysReport).and.returnValue(1);

        // when
        underTest.initDateRangePicker(fromDate, toDate);

        // then
        expect(mockDateRangePickerService.generateDateRangePickerOptions).toHaveBeenCalledWith(fromDate, toDate, periodTo, maxDaysReport);
        expect(underTest.dateRangePicker).toBe(1);
    });

    it('Method exportSubIdTableToCSV SHOULD call exportSubIdTableToCSV when called', () => {
        // given
        const reportItems: SubIdReport[] = [createSubIdReport('facebook', 1, 200), createSubIdReport('email', 2, 300)];
        const expectedJsonDataTable: any[][] = [['facebook', 1, 200], ['email', 2, 300]];
        underTest.report = reportItems;
        const subIdReportTableColumnNamesDispayed = ['UTM_SOURCE', 'campaignId', 'campaignName', 'reward',];
        const exportFileName = 'Sub ID report';
        const periodFrom = '2021-01-01';
        const periodTo = '2021-05-01';
        const expectedFileName = 'Sub ID report 2018-01-01-2018-01-01';
        const expectSubIdReportTableColumnNames = ['subId', 'campaignId', 'campaignName', 'reward'];
        underTest.subIdReportTableColumnNames = expectSubIdReportTableColumnNames;
        spyOn(underTest, 'exportTableToCSV').and.stub();
        spyOn(mockGoogleChartsService, 'jsonArrayToDataTable').and.returnValue(expectedJsonDataTable);
        spyOn(mockReportService, 'roundNumericReportData').and.stub();
        spyOn(mockLocalizationService, 'localizeMultiple').and.stub();
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(expectedFileName));
        spyOn(mockFileService, 'downloadCSVFile').and.stub();

        // when
        underTest.exportSubIdTableToCSV(reportItems, subIdReportTableColumnNamesDispayed, periodFrom, periodTo, exportFileName);

        // then
        expect(mockFileService.downloadCSVFile).toHaveBeenCalled();
    });

    function createSubIdReport(subId, campaignId, reward: number): SubIdReport {
        let suIdReport: SubIdReport = new SubIdReport();
        suIdReport.reward = reward;
        suIdReport.campaignId = campaignId;
        suIdReport.subId = subId;
        suIdReport.campaignName = 'campaignName';
        return suIdReport;
    }
});

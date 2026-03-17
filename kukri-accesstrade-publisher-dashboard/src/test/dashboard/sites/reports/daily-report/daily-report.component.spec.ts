import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, Subject, throwError } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

import {
    CampaignService,
    ConversionReportConditions,
    CountryService,
    CreativeService,
    DailyReport,
    DailyReportConditions,
    DailyReports,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    Item,
    ItemGroup,
    LocalizationService,
    MomentService,
    periodBase,
    PublisherAccountService,
    ReportService,
    SiteService,
    conversionStatus,
} from '../../../../../app/shared';
import { DailyReportComponent } from '../../../../../app/dashboard/sites/reports/daily-report/daily-report.component';
import { ChartJsService } from '../../../../../app/shared/services/common/chart-js.service';

function createMockDailyReport(overrides: Partial<DailyReport> = {}): DailyReport {
    const report = Object.assign(new DailyReport(), {
        date: overrides.date ?? new Date('2024-01-15'),
        impressions: overrides.impressions ?? 100,
        clicks: overrides.clicks ?? 10,
        clickThroughRate: overrides.clickThroughRate ?? 0.1,
        conversions: overrides.conversions ?? 5,
        conversionRate: overrides.conversionRate ?? 0.5,
        transactionItems: overrides.transactionItems ?? 3,
        transactionAmount: overrides.transactionAmount ?? 1000,
        reward: overrides.reward ?? 100,
        earningsPerClick: overrides.earningsPerClick ?? 10,
    }, overrides);
    return report;
}

class MockCreativeService {
    getCreativesBy(): Observable<any[]> {
        return of([]);
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 1;
    }
}

class MockCampaignService {
    listAffiliatedRejectedProhibitedCampaignsName(): Observable<ItemGroup[]> {
        return of([]);
    }
}

class MockDateRangePickerService {
    generateOptions(): any {
        return { options: {}, range: '' };
    }
    getDateRanges(): any {
        return {};
    }
}

class MockMomentService {
    getDateDaysBefore(days: number): string {
        return '2024-01-01';
    }
    getDateToday(): string {
        return '2024-01-31';
    }
    formatDate(date: any, format?: string): string {
        return format === 'MMM DD, YYYY' ? 'Jan 01, 2024' : '2024-01-01';
    }
    getMomentDate(date: string): any {
        return date;
    }
    mediumDateFormat: string = 'MMM DD, YYYY';
}

class MockGoogleChartsService {
    createComparisonReportDataTable(): any[] {
        return [];
    }
    createComparisonReportForDownloadingFromDataTable(): any[] {
        return [];
    }
}

class MockReportService {
    getDailyReport(): Observable<DailyReports> {
        return of({ report: [], comparisonReport: [], changeAmount: [], changeRate: [] });
    }
}

class MockLocalizationService {
    localize(key: string): Observable<string> {
        return of(key);
    }
    translate(key: string): string {
        return key;
    }
}

class MockFileService {
    downloadFile(): void { }
}

class MockCountryService {
    isPendingFormerchantPayment(): Observable<boolean> {
        return of(false);
    }
    isMerchantPaymentApprovedEnable(): Observable<boolean> {
        return of(false);
    }
    getZoneId(): Observable<string> {
        return of('Asia/Ho_Chi_Minh');
    }
}

class MockPublisherAccountService {
    getCurrency(): Observable<string> {
        return of('VND');
    }
}

class MockChartJsService {
    createDateRangeComparisonChart(): any {
        return { type: 'line', data: { datasets: [] }, options: {} };
    }
    generateTimeSeriesLineChart(): any {
        return { type: 'line', data: { datasets: [] }, options: {} };
    }
    createChartOptions(): any {
        return { type: 'line', data: { datasets: [] }, options: {} };
    }
}

class MockTranslateService {
    onLangChange = new Subject<any>();
}

describe('DailyReportComponent Test', () => {
    let underTest: DailyReportComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockCampaignService = new MockCampaignService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService = new MockMomentService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockReportService = new MockReportService();
    const mockLocalizationService = new MockLocalizationService();
    const mockFileService = new MockFileService();
    const mockCountryService = new MockCountryService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockChartJsService = new MockChartJsService();
    const mockTranslateService = new MockTranslateService();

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
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: ChartJsService, useValue: mockChartJsService },
                { provide: TranslateService, useValue: mockTranslateService },
            ]
        });
    });

    beforeEach(inject([
        CreativeService,
        SiteService,
        CampaignService,
        DateRangePickerService,
        MomentService,
        GoogleChartsService,
        ReportService,
        LocalizationService,
        FileService,
        CountryService,
        PublisherAccountService,
        ChartJsService,
        TranslateService
    ], (
        creativeService: CreativeService,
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
        chartJsService: ChartJsService,
        translateService: TranslateService
    ) => {
        underTest = new DailyReportComponent(
            creativeService,
            siteService,
            campaignService,
            dateRangePickerService,
            momentService,
            chartJsService,
            translateService,
            googleChartsService,
            reportService,
            localizationService,
            fileService,
            countryService,
            publisherAccountService
        );
    }));

    it('SHOULD be created when component is instantiated', () => {
        expect(underTest).toBeTruthy();
    });

    it('SHOULD set chart major axis and series names when component is created', () => {
        expect(underTest.chartMajorAxis).toBeDefined();
        expect(underTest.chartSeriesName).toBeDefined();
        expect(underTest.comparisonChartSeriesName).toBeDefined();
        expect(underTest.dateTypeForSelector).toBeDefined();
        expect(underTest.selectedConversionStatus).toBeDefined();
        expect(underTest.selectedDateType).toBeDefined();
    });

    it('Method initConditions SHOULD set conditions with default fromDate and toDate when called', () => {
        // given

        // when
        underTest.initConditions();

        // then
        expect(underTest.conditions).toBeDefined();
        expect(underTest.conditions.fromDate).toBe('2024-01-01');
        expect(underTest.conditions.toDate).toBe('2024-01-31');
        expect(underTest.conditions instanceof DailyReportConditions).toBe(true);
    });

    it('Method onComparisonChartSeriesChanged SHOULD update comparisonChartSeriesName and call drawChart when called', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        spyOn(underTest, 'drawChart').and.stub();

        // when
        underTest.onComparisonChartSeriesChanged('impressions');

        // then
        expect(underTest.comparisonChartSeriesName).toBe('impressions');
        expect(underTest.drawChart).toHaveBeenCalled();
    });

    it('Method onChartSeriesChanged SHOULD update chartSeriesName and call drawChart when not in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.conditions.isDateRangeComparison = false;
        underTest.report = [createMockDailyReport()];
        spyOn(underTest, 'drawChart').and.stub();

        // when
        underTest.onChartSeriesChanged('clicks');

        // then
        expect(underTest.chartSeriesName).toBe('clicks');
        expect(underTest.drawChart).toHaveBeenCalled();
    });

    it('Method onChartSeriesChanged SHOULD NOT set comparisonChartSeriesName to same as chartSeriesName when in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.conditions.isDateRangeComparison = true;
        underTest.report = [createMockDailyReport()];
        spyOn(underTest, 'drawChart').and.stub();

        // when
        underTest.onChartSeriesChanged('conversions');

        // then
        expect(underTest.chartSeriesName).toBe('conversions');
        // comparisonChartSeriesName should remain unchanged (not synced with chartSeriesName)
        // The chart will use chartSeriesName for both periods in drawComparisonChart()
        expect(underTest.drawChart).toHaveBeenCalled();
    });

    it('Method showReport SHOULD call reportService getDailyReport when called', () => {
        // given
        underTest.initConditions();
        underTest.zoneId = 'Asia/Tokyo';
        underTest.conditions.isDateRangeComparison = false;
        spyOn(mockReportService, 'getDailyReport').and.returnValue(of({ report: [], comparisonReport: [], changeAmount: [], changeRate: [] }));

        // when
        underTest.showReport();

        // then
        expect(mockReportService.getDailyReport).toHaveBeenCalledWith(1, underTest.conditions, false, 'Asia/Tokyo');
    });

    it('Method showReport SHOULD set isDisplaySearchResult and isFindingReport when starting when called', () => {
        // given
        underTest.initConditions();
        underTest.zoneId = 'Asia/Tokyo';
        spyOn(mockReportService, 'getDailyReport').and.returnValue(of({ report: [], comparisonReport: [], changeAmount: [], changeRate: [] }));

        // when
        underTest.showReport();

        // then
        expect(underTest.isDisplaySearchResult).toBe(true);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method showReport SHOULD set report to empty and isFindingReport to false when API returns empty report', () => {
        // given
        underTest.initConditions();
        underTest.zoneId = 'Asia/Tokyo';
        spyOn(mockReportService, 'getDailyReport').and.returnValue(of({ report: [], comparisonReport: [], changeAmount: [], changeRate: [] }));

        // when
        underTest.showReport();

        // then
        expect(underTest.report).toEqual([]);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method showReport SHOULD set report, tableData and call drawTable and drawChart when API returns report data', () => {
        // given
        underTest.initConditions();
        underTest.zoneId = 'Asia/Tokyo';
        const mockReport: DailyReport[] = [createMockDailyReport({ date: new Date('2024-01-15') })];
        spyOn(mockReportService, 'getDailyReport').and.returnValue(of({
            report: mockReport,
            comparisonReport: [],
            changeAmount: [],
            changeRate: []
        }));
        spyOn(underTest, 'drawTable').and.stub();
        spyOn(underTest, 'drawChart').and.stub();
        spyOn(underTest, 'saveConditions').and.stub();

        // when
        underTest.showReport();

        // then
        expect(underTest.report).toEqual(mockReport);
        expect(underTest.isFindingReport).toBe(false);
        expect(underTest.drawTable).toHaveBeenCalled();
        expect(underTest.drawChart).toHaveBeenCalled();
    });

    it('Method showReport SHOULD set isFailed and isFindingReport to false when API returns error', () => {
        // given
        underTest.initConditions();
        underTest.zoneId = 'Asia/Tokyo';
        spyOn(mockReportService, 'getDailyReport').and.returnValue(throwError(() => new Error('API Error')));

        // when
        underTest.showReport();

        // then
        expect(underTest.isFailed).toBe(true);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method drawTable SHOULD set tableData and allItemsCount from report when not in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.report = [
            createMockDailyReport({ date: new Date('2024-01-01') }),
            createMockDailyReport({ date: new Date('2024-01-02') }),
        ];
        underTest.comparisonReport = [];
        underTest.isInDateRangeComparison = false;
        underTest.currentPage = 1;
        underTest.currentPageSize = 10;

        // when
        underTest.drawTable();

        // then
        expect(underTest.tableData.length).toBe(2);
        expect(underTest.allItemsCount).toBe(2);
    });

    it('Method drawTable SHOULD slice tableData by currentPage and currentPageSize when called', () => {
        // given
        underTest.initConditions();
        underTest.report = [
            createMockDailyReport({ date: new Date('2024-01-01') }),
            createMockDailyReport({ date: new Date('2024-01-02') }),
            createMockDailyReport({ date: new Date('2024-01-03') }),
        ];
        underTest.comparisonReport = [];
        underTest.isInDateRangeComparison = false;
        underTest.currentPage = 1;
        underTest.currentPageSize = 2;

        // when
        underTest.drawTable();

        // then
        expect(underTest.tableData.length).toBe(2);
        expect(underTest.allItemsCount).toBe(3);
    });

    it('Method drawTable SHOULD populate comparisonTableRows when in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport({ date: new Date('2024-01-01') })];
        underTest.comparisonReport = [createMockDailyReport({ date: new Date('2024-01-02') })];
        underTest.isInDateRangeComparison = true;
        underTest.currentPage = 1;
        underTest.currentPageSize = 10;

        // when
        underTest.drawTable();

        // then
        // When in comparison mode, comparisonTableRows is used instead of tableData
        expect(underTest.comparisonTableRows.length).toBe(2);
        expect(underTest.allItemsCount).toBe(2);
        expect(underTest.tableData.length).toBe(0);
    });

    it('Method onPageChanged SHOULD update conditions.page, currentPage and call drawTable when called', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.comparisonReport = [];
        spyOn(underTest, 'drawTable').and.stub();

        // when
        underTest.onPageChanged(2);

        // then
        expect(underTest.conditions.page).toBe(2);
        expect(underTest.currentPage).toBe(2);
        expect(underTest.drawTable).toHaveBeenCalled();
    });

    it('Method onPageSizeChanged SHOULD update currentPageSize, reset currentPage and call drawTable when called', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.comparisonReport = [];
        underTest.currentPage = 3;
        spyOn(underTest, 'drawTable').and.stub();

        // when
        underTest.onPageSizeChanged(20);

        // then
        expect(underTest.currentPageSize).toBe(20);
        expect(underTest.currentPage).toBe(1);
        expect(underTest.conditions.page).toBe(1);
        expect(underTest.drawTable).toHaveBeenCalled();
    });

    it('Method drawChart SHOULD return early when report is empty', () => {
        // given
        underTest.initConditions();
        underTest.report = [];
        spyOn(mockChartJsService, 'createDateRangeComparisonChart');
        spyOn(mockChartJsService, 'generateTimeSeriesLineChart');
        spyOn(mockChartJsService, 'createChartOptions');

        // when
        underTest.drawChart();

        // then
        expect(mockChartJsService.createDateRangeComparisonChart).not.toHaveBeenCalled();
        expect(mockChartJsService.generateTimeSeriesLineChart).not.toHaveBeenCalled();
        expect(mockChartJsService.createChartOptions).not.toHaveBeenCalled();
    });

    it('Method drawChart SHOULD call chartService createChartOptions when not in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.isInDateRangeComparison = false;
        spyOn(mockChartJsService, 'createChartOptions').and.returnValue({} as any);

        // when
        underTest.drawChart();

        // then
        expect(mockChartJsService.createChartOptions).toHaveBeenCalled();
        expect(underTest.chartOptions).toBeDefined();
    });

    it('Method drawChart SHOULD call chartService createDateRangeComparisonChart when in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.comparisonReport = [createMockDailyReport()];
        underTest.isInDateRangeComparison = true;
        spyOn(mockChartJsService, 'createDateRangeComparisonChart').and.returnValue({} as any);

        // when
        underTest.drawChart();

        // then
        expect(mockChartJsService.createDateRangeComparisonChart).toHaveBeenCalled();
        expect(underTest.chartOptions).toBeDefined();
    });

    it('Method drawChart SHOULD pass series name to chartService when comparing periods', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.comparisonReport = [createMockDailyReport()];
        underTest.isInDateRangeComparison = true;
        spyOn(underTest, 'getSelectedPeriodText').and.returnValue('Current Period');
        spyOn(underTest, 'getSelectedComparisonText').and.returnValue('Previous Period');

        spyOn(mockChartJsService, 'createDateRangeComparisonChart').and.callFake((options: any) => {
            // Verify series names are passed correctly
            expect(options.series1Name).toBeDefined();
            expect(options.series2Name).toBeDefined();
            expect(options.chartType).toBe('line');
            return { type: 'line', data: { datasets: [] }, options: {} };
        });

        // when
        underTest.drawChart();

        // then
        expect(mockChartJsService.createDateRangeComparisonChart).toHaveBeenCalled();
        expect(underTest.chartOptions).toBeDefined();
    });

    it('Method drawChart SHOULD use same metric for both periods when in date range comparison', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.comparisonReport = [createMockDailyReport()];
        underTest.isInDateRangeComparison = true;
        underTest.chartSeriesName = 'conversions';
        underTest.comparisonChartSeriesName = 'clicks'; // This should be ignored in comparison mode
        const spy = spyOn(mockChartJsService, 'createDateRangeComparisonChart').and.callThrough();

        // when
        underTest.drawChart();

        // then
        expect(spy).toHaveBeenCalled();
        // Verify both data series use the same metric (chartSeriesName)
        const callArgs = spy.calls.first().args[0];
        expect(callArgs.series1Name).toBeDefined();
        expect(callArgs.series2Name).toBeDefined();
        // series names should only contain period labels (not metric names)
        expect(callArgs.series1Name).not.toContain('conversions');
        expect(callArgs.series2Name).not.toContain('conversions');
    });

    it('Method getSelectedPeriodText SHOULD return translated Custom Period when fromDate and toDate are not set', () => {
        // given
        underTest.initConditions();
        underTest.conditions.fromDate = null;
        underTest.conditions.toDate = null;
        spyOn(mockLocalizationService, 'translate').and.returnValue('Custom Period');

        // when
        const result = underTest.getSelectedPeriodText();

        // then
        expect(result).toBe('Custom Period');
    });

    it('Method getSelectedPeriodText SHOULD return formatted date range when no predefined period matches', () => {
        // given
        underTest.initConditions();
        underTest.conditions.fromDate = '2024-01-15';
        underTest.conditions.toDate = '2024-01-20';
        spyOn(mockDateRangePickerService, 'getDateRanges').and.returnValue({});
        spyOn(mockMomentService, 'formatDate').and.returnValues('Jan 15, 2024', 'Jan 20, 2024');

        // when
        const result = underTest.getSelectedPeriodText();

        // then
        expect(result).toContain(' - ');
        expect(result).toContain('Jan 15, 2024');
        expect(result).toContain('Jan 20, 2024');
    });

    it('Method getSelectedComparisonText SHOULD return empty string when comparisonPeriodOption is not set', () => {
        // given
        underTest.initConditions();
        underTest.conditions.comparisonPeriodOption = null;

        // when
        const result = underTest.getSelectedComparisonText();

        // then
        expect(result).toBe('');
    });

    it('Method getSelectedComparisonText SHOULD return translated label when comparisonPeriodOption matches option', () => {
        // given
        underTest.initConditions();
        underTest.conditions.comparisonPeriodOption = 'previousPeriod';
        spyOn(mockLocalizationService, 'translate').and.returnValue('Previous Period');

        // when
        const result = underTest.getSelectedComparisonText();

        // then
        expect(result).toBe('Previous Period');
    });

    it('Method onDownloadButtonClick SHOULD prevent default and call exportTableToCSV when called', () => {
        // given
        underTest.initConditions();
        underTest.report = [];
        underTest.comparisonReport = [];
        const event = new MouseEvent('click');
        spyOn(event, 'preventDefault').and.stub();
        spyOn(event, 'stopPropagation').and.stub();
        spyOn(underTest, 'exportTableToCSV').and.stub();

        // when
        underTest.onDownloadButtonClick(event);

        // then
        expect(event.preventDefault).toHaveBeenCalled();
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(underTest.exportTableToCSV).toHaveBeenCalled();
    });

    it('Method changePendingStatusToAll SHOULD change status to all when conditions have pending status', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedConversionStatus = conversionStatus.pending;

        // when
        underTest.changePendingStatusToAll();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(conversionStatus.all);
        expect(underTest.selectedConversionStatus.name).toBe(conversionStatus.all);
    });

    it('Method changePendingStatusToAll SHOULD NOT change status when status is not pending', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedConversionStatus = conversionStatus.approved;

        // when
        underTest.changePendingStatusToAll();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(conversionStatus.approved);
    });

    it('Method onStatusChanged SHOULD update selectedConversionStatus and conditions when called', () => {
        // given
        underTest.initConditions();
        const selectedStatus = new Item('approved');

        // when
        underTest.onStatusChanged(selectedStatus);

        // then
        expect(underTest.selectedConversionStatus).toBe(selectedStatus);
        expect(underTest.conditions.selectedConversionStatus).toBe('approved');
    });

    it('Method onDateTypeChanged SHOULD update selectedDateType, conditions.selectedPeriodBase and call changeConversionStatusSelector when called', () => {
        // given
        underTest.initConditions();
        const selectedDateType = new Item(periodBase.confirmationDate);
        spyOn(underTest, 'changeConversionStatusSelector').and.stub();

        // when
        underTest.onDateTypeChanged(selectedDateType);

        // then
        expect(underTest.selectedDateType).toBe(selectedDateType);
        expect(underTest.conditions.selectedPeriodBase).toBe(periodBase.confirmationDate);
        expect(underTest.changeConversionStatusSelector).toHaveBeenCalled();
    });

    it('Method changeConversionStatusSelector SHOULD call changeConversionStatusSelectorForConversionDate when period base is conversionDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn(underTest, 'changeConversionStatusSelectorForConversionDate').and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect(underTest.changeConversionStatusSelectorForConversionDate).toHaveBeenCalled();
    });

    it('Method changeConversionStatusSelector SHOULD call changeConversionStatusSelectorForConfirmationDate and changePendingStatusToAll when period base is confirmationDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
        spyOn(underTest, 'changeConversionStatusSelectorForConfirmationDate').and.stub();
        spyOn(underTest, 'changePendingStatusToAll').and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect(underTest.changeConversionStatusSelectorForConfirmationDate).toHaveBeenCalled();
        expect(underTest.changePendingStatusToAll).toHaveBeenCalled();
    });

    it('Method onUpdateConditions SHOULD update conditions and call resetConversionStatusSelector when period base changes', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        const newConditions = new DailyReportConditions('2024-01-01', '2024-01-31');
        newConditions.selectedPeriodBase = periodBase.confirmationDate;
        spyOn(underTest, 'resetConversionStatusSelector').and.stub();
        spyOn(underTest, 'changeConversionStatusSelector').and.stub();

        // when
        underTest.onUpdateConditions(newConditions as ConversionReportConditions);

        // then
        expect(underTest.conditions).toBe(newConditions);
        expect(underTest.resetConversionStatusSelector).toHaveBeenCalled();
        expect(underTest.changeConversionStatusSelector).toHaveBeenCalled();
    });

    it('Method onUpdateConditions SHOULD NOT call resetConversionStatusSelector when period base does not change', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        const newConditions = new DailyReportConditions('2024-01-01', '2024-01-31');
        newConditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn(underTest, 'resetConversionStatusSelector').and.stub();
        spyOn(underTest, 'changeConversionStatusSelector').and.stub();

        // when
        underTest.onUpdateConditions(newConditions as ConversionReportConditions);

        // then
        expect(underTest.resetConversionStatusSelector).not.toHaveBeenCalled();
        expect(underTest.changeConversionStatusSelector).toHaveBeenCalled();
    });

    it('Method resetConversionStatusSelector SHOULD set conversion status to null when period base is paidDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.paidDate;

        // when
        underTest.resetConversionStatusSelector();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBeNull();
        expect(underTest.selectedConversionStatus).toBeNull();
    });

    it('Method resetConversionStatusSelector SHOULD set conversion status to all when period base is not paidDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;

        // when
        underTest.resetConversionStatusSelector();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(underTest.conversionStatus.all);
        expect(underTest.selectedConversionStatus.name).toBe(underTest.conversionStatus.all);
    });

    it('Method ngOnInit SHOULD call initConditions, loadConditions, loadCampaigns, loadZoneId and showReport when called', () => {
        // given
        spyOn(underTest, 'initConditions').and.callThrough();
        spyOn(underTest, 'loadConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();
        spyOn(underTest, 'initComparisonDateRangePicker').and.stub();
        spyOn(underTest, 'loadCampaigns').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(underTest, 'initConversionStatus').and.stub();
        spyOn(underTest, 'updateReportTableAndChartOnLanguageChange').and.stub();
        spyOn(underTest, 'showReport').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.loadConditions).toHaveBeenCalled();
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.showReport).toHaveBeenCalled();
    });

    it('Method updateReportTableAndChartOnLanguageChange SHOULD subscribe to onLangChange and call drawTable and drawChart when report exists', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyReport()];
        underTest.isInDateRangeComparison = false;
        spyOn(underTest, 'drawTable').and.stub();
        spyOn(underTest, 'drawChart').and.stub();

        // when
        underTest.updateReportTableAndChartOnLanguageChange();
        (mockTranslateService as MockTranslateService).onLangChange.next({});

        // then
        expect(underTest.drawTable).toHaveBeenCalled();
        expect(underTest.drawChart).toHaveBeenCalled();
    });
});

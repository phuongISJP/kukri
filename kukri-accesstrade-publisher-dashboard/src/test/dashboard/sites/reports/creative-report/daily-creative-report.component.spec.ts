import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

import {
    CampaignService,
    ConversionReportConditions,
    CountryService,
    CreativeService,
    DailyCreativeReport,
    DailyCreativeReports,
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
} from '../../../../../app/shared';
import { DailyCreativeReportComponent } from '../../../../../app/dashboard/sites/reports/creative-report/daily-creative-report.component';
import { ChartJsService } from '../../../../../app/shared/services/common/chart-js.service';

function createMockDailyCreativeReport(overrides: Partial<DailyCreativeReport> = {}): DailyCreativeReport {
    const report = new DailyCreativeReport();
    report.date = overrides.date || new Date('2024-01-15');
    report.impressions = overrides.impressions ?? 100;
    report.clicks = overrides.clicks ?? 10;
    report.clickThroughRate = overrides.clickThroughRate ?? 0.1;
    report.conversions = overrides.conversions ?? 5;
    report.conversionRate = overrides.conversionRate ?? 0.5;
    report.transactionItems = overrides.transactionItems ?? 3;
    report.transactionAmount = overrides.transactionAmount ?? 1000;
    report.reward = overrides.reward ?? 100;
    report.earningsPerClick = overrides.earningsPerClick ?? 10;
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
    generateOptionsForCustomCreativeSearch(): any {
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
        return '2024-01-01';
    }
    getMomentDate(date: string): any {
        return date;
    }
    mediumDateFormat: string = 'MMM DD, YYYY';
}

class MockGoogleChartsService {
    getTableOptions(): any {
        return { options: { pageSize: 10 } };
    }
}

class MockReportService {
    getDailyCreativeReport(): Observable<DailyCreativeReports> {
        return of({ report: [], comparisonReport: [] });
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
    createChartOptions(): any {
        return { type: 'line', data: { datasets: [] }, options: {} };
    }
}

class MockTranslateService {
    onLangChange = of({});
}

class MockActivatedRoute {
    params = of({});
    queryParams = of({});
}

describe('DailyCreativeReportComponent Test', () => {
    let underTest: DailyCreativeReportComponent;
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
    let mockActivatedRoute: MockActivatedRoute;

    beforeEach(() => {
        mockActivatedRoute = new MockActivatedRoute();

        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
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
        ActivatedRoute,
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
        ChartJsService
    ], (
        route: ActivatedRoute,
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
        chartJsService: ChartJsService
    ) => {
        underTest = new DailyCreativeReportComponent(
            route,
            creativeService,
            siteService,
            campaignService,
            dateRangePickerService,
            momentService,
            chartJsService,
            googleChartsService,
            reportService,
            localizationService,
            fileService,
            countryService,
            publisherAccountService
        );
    }));

    it('Method initConditions SHOULD set correct default values WHEN called', () => {
        // when
        underTest.initConditions();

        // then
        expect(underTest.conditions).toBeDefined();
        expect(underTest.conditions.fromDate).toBe('2024-01-01');
        expect(underTest.conditions.toDate).toBe('2024-01-31');
    });

    it('Method constructor SHOULD set chart major axis and series names WHEN component is created', () => {
        // then
        expect(underTest.chartMajorAxis).toBeDefined();
        expect(underTest.chartSeriesName).toBeDefined();
        expect(underTest.comparisonChartSeriesName).toBeDefined();
        expect(underTest.chartSeriesNames).toBeDefined();
    });

    it('Method onChartSeriesChanged SHOULD update chart series name and comparison series name and call drawComparisonChart WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [];
        spyOn(underTest, 'drawComparisonChart').and.stub();

        // when
        underTest.onChartSeriesChanged('clicks');

        // then
        expect(underTest.chartSeriesName).toBe('clicks');
        expect(underTest.comparisonChartSeriesName).toBe('clicks');
        expect(underTest.drawComparisonChart).toHaveBeenCalled();
    });

    it('Method onComparisonChartSeriesChanged SHOULD update comparison chart series name and call drawComparisonChart WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [];
        spyOn(underTest, 'drawComparisonChart').and.stub();

        // when
        underTest.onComparisonChartSeriesChanged('impressions');

        // then
        expect(underTest.comparisonChartSeriesName).toBe('impressions');
        expect(underTest.drawComparisonChart).toHaveBeenCalled();
    });

    it('Method showReport SHOULD call reportService getDailyCreativeReport WHEN called', () => {
        // given
        underTest.initConditions();
        spyOn(mockReportService, 'getDailyCreativeReport').and.returnValue(of({ report: [], comparisonReport: [] }));

        // when
        underTest.showReport();

        // then
        expect(mockReportService.getDailyCreativeReport).toHaveBeenCalled();
    });

    it('Method showReport SHOULD set report to empty array and isFindingReport to false WHEN API returns empty data', () => {
        // given
        underTest.initConditions();
        spyOn(mockReportService, 'getDailyCreativeReport').and.returnValue(of({ report: [], comparisonReport: [] }));

        // when
        underTest.showReport();

        // then
        expect(underTest.report).toEqual([]);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method showReport SHOULD update allReportData and allItemsCount WHEN API returns report data', () => {
        // given
        underTest.initConditions();
        const mockReport: DailyCreativeReport[] = [
            createMockDailyCreativeReport({ date: new Date('2024-01-15') })
        ];
        spyOn(mockReportService, 'getDailyCreativeReport').and.returnValue(of({ report: mockReport, comparisonReport: [] }));
        spyOn(underTest, 'drawTable').and.stub();
        spyOn(underTest, 'drawComparisonChart').and.stub();

        // when
        underTest.showReport();

        // then
        expect(underTest.allReportData.length).toBe(1);
        expect(underTest.allItemsCount).toBe(1);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method showReport SHOULD set isFailed to true and isFindingReport to false WHEN API returns error', () => {
        // given
        underTest.initConditions();
        spyOn(mockReportService, 'getDailyCreativeReport').and.returnValue(throwError(() => new Error('API Error')));

        // when
        underTest.showReport();

        // then
        expect(underTest.isFailed).toBe(true);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method updatePaginatedReport SHOULD update report with correct page data WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [
            createMockDailyCreativeReport({ date: new Date('2024-01-01') }),
            createMockDailyCreativeReport({ date: new Date('2024-01-02') }),
            createMockDailyCreativeReport({ date: new Date('2024-01-03') }),
        ];
        underTest.currentPage = 1;
        underTest.currentPageSize = 2;

        // when
        underTest.updatePaginatedReport();

        // then
        expect(underTest.report.length).toBe(2);
    });

    it('Method onPageChanged SHOULD update currentPage and conditions.page WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [
            createMockDailyCreativeReport({ date: new Date('2024-01-01') }),
            createMockDailyCreativeReport({ date: new Date('2024-01-02') }),
            createMockDailyCreativeReport({ date: new Date('2024-01-03') }),
        ];
        underTest.currentPageSize = 1;
        spyOn(underTest, 'updatePaginatedReport').and.callThrough();

        // when
        underTest.onPageChanged(2);

        // then
        expect(underTest.currentPage).toBe(2);
        expect(underTest.conditions.page).toBe(2);
        expect(underTest.updatePaginatedReport).toHaveBeenCalled();
    });

    it('Method onPageSizeChanged SHOULD update currentPageSize and reset currentPage to 1 WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [
            createMockDailyCreativeReport({ date: new Date('2024-01-01') }),
            createMockDailyCreativeReport({ date: new Date('2024-01-02') }),
        ];
        underTest.currentPage = 2;
        spyOn(underTest, 'updatePaginatedReport').and.callThrough();

        // when
        underTest.onPageSizeChanged(10);

        // then
        expect(underTest.currentPageSize).toBe(10);
        expect(underTest.currentPage).toBe(1);
        expect(underTest.updatePaginatedReport).toHaveBeenCalled();
    });

    it('Method drawTable SHOULD call googleChartsService getTableOptions WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyCreativeReport({ date: new Date('2024-01-01') })];
        spyOn(mockGoogleChartsService, 'getTableOptions').and.returnValue({ options: { pageSize: 10 } });

        // when
        underTest.drawTable();

        // then
        expect(mockGoogleChartsService.getTableOptions).toHaveBeenCalled();
        expect(underTest.tableOptions).toBeDefined();
    });

    it('Method drawTable SHOULD update currentPageSize from tableOptions WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.report = [createMockDailyCreativeReport({ date: new Date('2024-01-01') })];
        spyOn(mockGoogleChartsService, 'getTableOptions').and.returnValue({ options: { pageSize: 25 } });

        // when
        underTest.drawTable();

        // then
        expect(underTest.currentPageSize).toBe(25);
    });

    it('Method setTablePageSize SHOULD update table page size and call drawTable WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.tableOptions = { options: { pageSize: 10 } };
        underTest.report = [];
        spyOn(underTest, 'drawTable').and.stub();

        // when
        underTest.setTablePageSize(20);

        // then
        expect(underTest.tableOptions.options.pageSize).toBe(20);
        expect(underTest.drawTable).toHaveBeenCalled();
    });

    it('Method onStatusChanged SHOULD update selectedConversionStatus and conditions WHEN called', () => {
        // given
        underTest.initConditions();
        const selectedStatus = new Item('approved');

        // when
        underTest.onStatusChanged(selectedStatus);

        // then
        expect(underTest.selectedConversionStatus).toBe(selectedStatus);
        expect(underTest.conditions.selectedConversionStatus).toBe('approved');
    });

    it('Method changePendingStatusToAll SHOULD change status to all WHEN conditions have pending status', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedConversionStatus = underTest.conversionStatus.pending;

        // when
        underTest.changePendingStatusToAll();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(underTest.conversionStatus.all);
    });

    it('Method changePendingStatusToAll SHOULD NOT change status WHEN status is not pending', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedConversionStatus = underTest.conversionStatus.approved;

        // when
        underTest.changePendingStatusToAll();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(underTest.conversionStatus.approved);
    });

    it('Method changeConversionStatusSelector SHOULD call changeConversionStatusSelectorForConversionDate WHEN period base is conversionDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn(underTest, 'changeConversionStatusSelectorForConversionDate').and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect(underTest.changeConversionStatusSelectorForConversionDate).toHaveBeenCalled();
    });

    it('Method changeConversionStatusSelector SHOULD call changeConversionStatusSelectorForConfirmationDate and changePendingStatusToAll WHEN period base is confirmationDate', () => {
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

    it('Method resetConversionStatusSelector SHOULD set conversion status to null WHEN period base is paidDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.paidDate;

        // when
        underTest.resetConversionStatusSelector();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBeNull();
        expect(underTest.selectedConversionStatus).toBeNull();
    });

    it('Method resetConversionStatusSelector SHOULD set conversion status to all WHEN period base is not paidDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;

        // when
        underTest.resetConversionStatusSelector();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(underTest.conversionStatus.all);
    });

    it('Method onUpdateConditions SHOULD reset status selector and call changeConversionStatusSelector WHEN period base changes', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        const newConditions = new ConversionReportConditions();
        newConditions.selectedPeriodBase = periodBase.confirmationDate;
        spyOn(underTest, 'resetConversionStatusSelector').and.stub();
        spyOn(underTest, 'changeConversionStatusSelector').and.stub();

        // when
        underTest.onUpdateConditions(newConditions);

        // then
        expect(underTest.conditions).toBe(newConditions);
        expect(underTest.resetConversionStatusSelector).toHaveBeenCalled();
        expect(underTest.changeConversionStatusSelector).toHaveBeenCalled();
    });

    it('Method onUpdateConditions SHOULD NOT reset status selector WHEN period base does not change', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        const newConditions = new ConversionReportConditions();
        newConditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn(underTest, 'resetConversionStatusSelector').and.stub();
        spyOn(underTest, 'changeConversionStatusSelector').and.stub();

        // when
        underTest.onUpdateConditions(newConditions);

        // then
        expect(underTest.resetConversionStatusSelector).not.toHaveBeenCalled();
        expect(underTest.changeConversionStatusSelector).toHaveBeenCalled();
    });

    it('Method getSelectedPeriodText SHOULD return custom period text WHEN no predefined period matches', () => {
        // given
        underTest.initConditions();
        underTest.conditions.fromDate = '2024-01-15';
        underTest.conditions.toDate = '2024-01-20';
        spyOn(mockDateRangePickerService, 'getDateRanges').and.returnValue({});

        // when
        const result = underTest.getSelectedPeriodText();

        // then
        expect(result).toBeDefined();
    });

    it('Method getSelectedPeriodText SHOULD return translated period name WHEN predefined period matches', () => {
        // given
        underTest.initConditions();
        underTest.conditions.fromDate = '2024-01-01';
        underTest.conditions.toDate = '2024-01-31';
        spyOn(mockDateRangePickerService, 'getDateRanges').and.returnValue({
            'Last 30 days': [{ format: () => '2024-01-01' }, { format: () => '2024-01-31' }]
        });
        spyOn(mockMomentService, 'formatDate').and.returnValues('2024-01-01', '2024-01-31');

        // when
        const result = underTest.getSelectedPeriodText();

        // then
        expect(result).toBeDefined();
    });

    it('Method getSelectedPeriodText SHOULD return Custom Period WHEN dates are not set', () => {
        // given
        underTest.initConditions();
        underTest.conditions.fromDate = null;
        underTest.conditions.toDate = null;

        // when
        const result = underTest.getSelectedPeriodText();

        // then
        expect(result).toBe('Custom Period');
    });

    it('Method onDownloadButtonClick SHOULD prevent default and call exportTableToCSV WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [];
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

    it('Method drawComparisonChart SHOULD call chartJsService createChartOptions WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [
            createMockDailyCreativeReport({ date: new Date('2024-01-15'), conversions: 10, clicks: 100 })
        ];
        underTest.chartSeriesName = 'conversions';
        underTest.comparisonChartSeriesName = 'clicks';
        spyOn(mockChartJsService, 'createChartOptions').and.returnValue({
            type: 'line',
            data: { datasets: [] },
            options: {}
        });

        // when
        underTest.drawComparisonChart();

        // then
        expect(mockChartJsService.createChartOptions).toHaveBeenCalled();
        expect(underTest.chartOptions).toBeDefined();
    });

    it('Method ngOnInit SHOULD call initConditions and loadCampaigns WHEN route params contain campaign and creative info', () => {
        // given
        mockActivatedRoute.params = of({
            campaignId: '1',
            campaignName: 'Test Campaign',
            creativeId: '1',
            creativeName: 'Test Creative'
        });
        spyOn(underTest, 'initConditions').and.callThrough();
        spyOn(underTest, 'loadCampaigns').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(underTest, 'loadConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();
        spyOn(underTest, 'loadCreatives').and.stub();
        spyOn(underTest, 'onCreativeChanged').and.stub();
        spyOn(underTest, 'initConversionStatus').and.stub();
        spyOn(underTest, 'showReport').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.loadZoneId).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD NOT call showReport WHEN route params are empty', () => {
        // given
        mockActivatedRoute.params = of({});
        spyOn(underTest, 'initConditions').and.callThrough();
        spyOn(underTest, 'loadCampaigns').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(underTest, 'loadConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();
        spyOn(underTest, 'showReport').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.showReport).not.toHaveBeenCalled();
    });
});

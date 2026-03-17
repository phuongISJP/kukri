import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';

import {
    CampaignService,
    ConversionReportConditions,
    CountryService,
    CreativeReport,
    CreativeService,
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
import { CreativeReportComponent } from '../../../../../app/dashboard/sites/reports/creative-report/creative-report.component';
import { ChartJsService } from '../../../../../app/shared/services/common/chart-js.service';
import { AppState } from '../../../../../app/store/app.state';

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
}

class MockGoogleChartsService {
    getCreativeTableOptions(): any {
        return { options: { pageSize: 10 } };
    }
}

class MockReportService {
    getCreativeReport(): Observable<CreativeReport[]> {
        return of([]);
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
        return { type: 'bar', data: { datasets: [] }, options: {} };
    }
}

class MockTranslateService {
    onLangChange = of({});
}

class MockStore {
    dispatch(): void { }
    select(): Observable<any> {
        return of(null);
    }
}

describe('CreativeReportComponent Test', () => {
    let underTest: CreativeReportComponent;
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
    const mockStore = new MockStore();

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
                { provide: Store, useValue: mockStore },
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
        TranslateService,
        Store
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
        translateService: TranslateService,
        store: Store<AppState>
    ) => {
        underTest = new CreativeReportComponent(
            dateRangePickerService,
            momentService,
            creativeService,
            siteService,
            campaignService,
            chartJsService,
            translateService,
            store,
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

    it('Method onChartSeriesChanged SHOULD update chart series name and call drawBarChart WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [];
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.onChartSeriesChanged('clicks');

        // then
        expect(underTest.chartSeriesName).toBe('clicks');
        expect(underTest.drawBarChart).toHaveBeenCalled();
    });

    it('Method showFullChart SHOULD set isFullChartShown to true and call drawBarChart WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [];
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.showTop15Chart();

        // then
        expect(underTest.isFullChartShown).toBe(true);
        expect(underTest.drawBarChart).toHaveBeenCalled();
    });

    it('Method showTopChart SHOULD set isFullChartShown to false and call drawBarChart WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [];
        underTest.isFullChartShown = true;
        spyOn(underTest, 'drawBarChart').and.stub();

        // when
        underTest.showTop10Chart();

        // then
        expect(underTest.isFullChartShown).toBe(false);
        expect(underTest.drawBarChart).toHaveBeenCalled();
    });

    it('Method showReport SHOULD call reportService getCreativeReport WHEN called', () => {
        // given
        underTest.initConditions();
        spyOn(mockReportService, 'getCreativeReport').and.returnValue(of([]));

        // when
        underTest.showReport();

        // then
        expect(mockReportService.getCreativeReport).toHaveBeenCalled();
    });

    it('Method showReport SHOULD set report to empty array and isFindingReport to false WHEN API returns empty data', () => {
        // given
        underTest.initConditions();
        spyOn(mockReportService, 'getCreativeReport').and.returnValue(of([]));

        // when
        underTest.showReport();

        // then
        expect(underTest.report).toEqual([]);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method showReport SHOULD update allReportData and allItemsCount WHEN API returns report data', () => {
        // given
        underTest.initConditions();
        const mockReport: CreativeReport[] = [
            {
                creativeId: '1',
                creativeName: 'Test Creative',
                campaignId: '1',
                campaignName: 'Test Campaign',
                impressions: 100,
                clicks: 10,
                clickThroughRate: 0.1,
                conversions: 5,
                conversionRate: 0.5,
                transactionItems: 3,
                transactionAmount: 1000,
                reward: 100,
                earningsPerClick: 10,
                creativeDisplayedName: 'Test Creative'
            }
        ];
        spyOn(mockReportService, 'getCreativeReport').and.returnValue(of(mockReport));
        spyOn(underTest, 'drawTable').and.stub();
        spyOn(underTest, 'drawBarChart').and.stub();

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
        spyOn(mockReportService, 'getCreativeReport').and.returnValue(throwError(() => new Error('API Error')));

        // when
        underTest.showReport();

        // then
        expect(underTest.isFailed).toBe(true);
        expect(underTest.isFindingReport).toBe(false);
    });

    it('Method showReport SHOULD set correct table column names WHEN period base is conversionDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn(mockReportService, 'getCreativeReport').and.returnValue(of([]));

        // when
        underTest.showReport();

        // then
        expect(underTest.creativeReportTableColumnNames).toBeDefined();
    });

    it('Method showReport SHOULD set correct table column names WHEN period base is confirmationDate', () => {
        // given
        underTest.initConditions();
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
        spyOn(mockReportService, 'getCreativeReport').and.returnValue(of([]));

        // when
        underTest.showReport();

        // then
        expect(underTest.creativeReportTableColumnNames).toBeDefined();
    });

    it('Method updatePaginatedReport SHOULD update report with correct page data WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [
            { creativeId: '1', creativeName: 'Test 1' } as CreativeReport,
            { creativeId: '2', creativeName: 'Test 2' } as CreativeReport,
            { creativeId: '3', creativeName: 'Test 3' } as CreativeReport,
        ];
        underTest.currentPage = 1;
        underTest.currentPageSize = 2;

        // when
        underTest.updatePaginatedReport();

        // then
        expect(underTest.report.length).toBe(2);
        expect(underTest.report[0].creativeId).toBe('1');
    });

    it('Method onPageChanged SHOULD update currentPage and conditions.page WHEN called', () => {
        // given
        underTest.initConditions();
        underTest.allReportData = [
            { creativeId: '1', creativeName: 'Test 1' } as CreativeReport,
            { creativeId: '2', creativeName: 'Test 2' } as CreativeReport,
            { creativeId: '3', creativeName: 'Test 3' } as CreativeReport,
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
            { creativeId: '1', creativeName: 'Test 1' } as CreativeReport,
            { creativeId: '2', creativeName: 'Test 2' } as CreativeReport,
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

    it('Method onDateTypeChanged SHOULD update selectedDateType and call changeConversionStatusSelector WHEN called', () => {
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

    it('Method trackByCreativeReportId SHOULD return creativeId WHEN called', () => {
        // given
        const creativeReport = { creativeId: '123' } as CreativeReport;

        // when
        const result = underTest.trackByCreativeReportId(0, creativeReport);

        // then
        expect(result).toBe('123');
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

    it('Method createChartOptions SHOULD call chartJsService createChartOptions and return chart options WHEN called', () => {
        // given
        underTest.initConditions();
        const report = [
            { creativeName: 'Test', conversions: 10, creativeDisplayedName: 'Test' } as CreativeReport
        ];
        spyOn(mockChartJsService, 'createChartOptions').and.returnValue({
            type: 'bar',
            data: { datasets: [] },
            options: {}
        });

        // when
        const result = underTest.createChartOptions(report, 'creativeDisplayedName', 'conversions', false, 5);

        // then
        expect(mockChartJsService.createChartOptions).toHaveBeenCalled();
        expect(result).toBeDefined();
    });
});

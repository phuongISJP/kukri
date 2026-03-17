import { TestBed, inject } from "@angular/core/testing";
import { of, Subject, throwError } from "rxjs";
import {
  CampaignService,
  conversionStatus,
  CountryService,
  CreativeService,
  DateRangePickerService,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  MomentService,
  MonthlyReport,
  MonthlyReports,
  periodBase,
  PublisherAccountService,
  reportColumnName,
  ReportService,
  SiteService,
} from "../../../../../app/shared";
import { ChartJsService } from "../../../../../app/shared/services/common/chart-js.service";
import { MonthlyReportComponent } from "../../../../../app/dashboard/sites/reports/monthly-report/monthly-report.component";
import { TranslateService } from "@ngx-translate/core";

class MockCreativeService {
  listCreativeSummaries(): any {
    return null;
  }
}

class MockSiteService {
  getCurrentSiteId(): number {
    return 1;
  }
}

class MockCampaignService {
  listAffiliatedRejectedProhibitedCampaignsName(): any {
    return null;
  }
}

class MockDateRangePickerService {
  generateOptions(): any {
    return { options: { locale: {} }, range: "" };
  }
  getDateRanges(): any {
    return {};
  }
  generateMonthRangePickerOptions(): any {
    return { options: { locale: {} }, range: "" };
  }
  reportRanges: any = {};
}

class MockMomentService {
  getDateDaysBefore(days: number): string {
    return "2024-01-01";
  }
  getDateToday(): string {
    return "2024-01-31";
  }
  getMonthMonthsBefore(months: number): string {
    return "2024-01";
  }
  formatDate(date: any, format?: string): string {
    return "2024-01-01";
  }
  formatMonth(date: any, format?: string): string {
    return format === "MMM YYYY" ? "Jan 2024" : "2024-01";
  }
  getMomentDate(date: string): any {
    return date;
  }
  mediumDateFormat: string = "MMM DD, YYYY";
  longMonthFormat: string = "MMM YYYY";
}

class MockChartJsService {
  createDateRangeComparisonChart(): any {
    return { type: "line", data: { datasets: [] }, options: {} };
  }
  generateTimeSeriesLineChart(): any {
    return { type: "line", data: { datasets: [] }, options: {} };
  }
  createChartOptions(): any {
    return { type: "line", data: { datasets: [] }, options: {} };
  }
}

class MockTranslateService {
  onLangChange = new Subject<any>();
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
  getMonthlyReport(): any {
    return null;
  }
}

class MockLocalizationService {
  localize(key: string): any {
    return null;
  }
  translate(key: string): string {
    return key;
  }
}

class MockFileService {
  downloadFile(): void {}
}

class MockCountryService {
  isPendingFormerchantPayment(): any {
    return null;
  }
  isMerchantPaymentApprovedEnable(): any {
    return null;
  }
  getZoneId(): any {
    return null;
  }
}

class MockPublisherAccountService {
  getCurrency(): any {
    return null;
  }
  getEmail(): any {
    return null;
  }
}

function createMockMonthlyReport(
  overrides: any = {},
): MonthlyReport {
  return {
    month: "2024-01",
    impressions: 100,
    clicks: 10,
    conversions: 1,
    reward: 500,
    ...overrides,
  } as MonthlyReport;
}

describe("MonthlyReportComponent", () => {
  let underTest: MonthlyReportComponent;
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockChartJsService = new MockChartJsService();
  const mockTranslateService = new MockTranslateService();
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockReportService = new MockReportService();
  const mockLocalizationService = new MockLocalizationService();
  const mockFileService = new MockFileService();
  const mockCountryService = new MockCountryService();
  const mockPublisherAccountService = new MockPublisherAccountService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: CreativeService, useValue: mockCreativeService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: CampaignService, useValue: mockCampaignService },
        { provide: DateRangePickerService, useValue: mockDateRangePickerService },
        { provide: MomentService, useValue: mockMomentService },
        { provide: ChartJsService, useValue: mockChartJsService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: GoogleChartsService, useValue: mockGoogleChartsService },
        { provide: ReportService, useValue: mockReportService },
        { provide: LocalizationService, useValue: mockLocalizationService },
        { provide: FileService, useValue: mockFileService },
        { provide: CountryService, useValue: mockCountryService },
        { provide: PublisherAccountService, useValue: mockPublisherAccountService },
      ],
    });
  });

  beforeEach(
    inject(
      [
        CreativeService,
        SiteService,
        CampaignService,
        DateRangePickerService,
        MomentService,
        ChartJsService,
        TranslateService,
        GoogleChartsService,
        ReportService,
        LocalizationService,
        FileService,
        CountryService,
        PublisherAccountService,
      ],
      (
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        chartJsService: ChartJsService,
        translateService: TranslateService,
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new MonthlyReportComponent(
          creativeService,
          siteService,
          campaignService,
          dateRangePickerService,
          momentService,
          chartJsService,
          translateService as any,
          googleChartsService,
          reportService,
          localizationService,
          fileService,
          countryService,
          publisherAccountService,
        );
      },
    ),
  );

  it("Constructor SHOULD create component instance", () => {
    // given
    // when
    // then
    expect(underTest).toBeDefined();
  });

  it("Constructor SHOULD set chart major axis to month", () => {
    // given
    // when
    // then
    expect(underTest.chartMajorAxis).toBe(
      reportColumnName[reportColumnName.month],
    );
  });

  it("Constructor SHOULD set chart series name to conversions", () => {
    // given
    // when
    // then
    expect(underTest.chartSeriesName).toBe(
      reportColumnName[reportColumnName.conversions],
    );
  });

  it("Method initConditions SHOULD create MonthlyReportConditions with 12-month range", () => {
    // given
    // when
    underTest.initConditions();

    // then
    expect(underTest.conditions).toBeDefined();
    expect(underTest.conditions.fromMonth).toBeDefined();
    expect(underTest.conditions.toMonth).toBeDefined();
  });

  it("Method showReport SHOULD fetch monthly report from service", () => {
    // given
    const monthlyReports: MonthlyReports = {
      report: [createMockMonthlyReport()],
      comparisonReport: {} as any,
      changeAmount: [],
      changeRate: [],
    };
    spyOn(mockReportService, "getMonthlyReport").and.returnValue(
      of(monthlyReports),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(mockReportService.getMonthlyReport).toHaveBeenCalled();
    expect(underTest.report.length).toBe(1);
  });

  it("Method showReport SHOULD handle empty report", () => {
    // given
    spyOn(mockReportService, "getMonthlyReport").and.returnValue(
      of({ report: [], comparisonReport: {}, changeAmount: [], changeRate: [] }),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle comparison mode with data", () => {
    // given
    const monthlyReports: MonthlyReports = {
      report: [createMockMonthlyReport({ month: "2024-01" })],
      comparisonReport: [createMockMonthlyReport({ month: "2023-01" })] as any,
      changeAmount: [{ conversions: 1 }] as any,
      changeRate: [{ conversions: 100 }] as any,
    };
    spyOn(mockReportService, "getMonthlyReport").and.returnValue(
      of(monthlyReports),
    );
    underTest.initConditions();
    underTest.conditions.isMonthRangeComparison = true;
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.report.length).toBe(1);
  });

  it("Method showReport SHOULD handle error", () => {
    // given
    spyOn(mockReportService, "getMonthlyReport").and.returnValue(
      throwError("error"),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFailed).toBe(true);
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD switch table columns for confirmation date", () => {
    // given
    spyOn(mockReportService, "getMonthlyReport").and.returnValue(
      of({ report: [], comparisonReport: {}, changeAmount: [], changeRate: [] }),
    );
    underTest.initConditions();
    underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.monthlyReportTableColumnNames).toBeDefined();
  });

  it("Method drawTable SHOULD paginate report data in normal mode", () => {
    // given
    underTest.report = [
      createMockMonthlyReport({ month: "2024-01" }),
      createMockMonthlyReport({ month: "2024-02" }),
      createMockMonthlyReport({ month: "2024-03" }),
    ];
    underTest.isInMonthRangeComparison = false;
    underTest.currentPage = 1;
    underTest.currentPageSize = 2;

    // when
    underTest.drawTable();

    // then
    expect(underTest.tableData.length).toBe(2);
    expect(underTest.allItemsCount).toBe(3);
    expect(underTest.comparisonTableRows.length).toBe(0);
  });

  it("Method drawTable SHOULD create interleaved rows in comparison mode", () => {
    // given
    underTest.report = [
      createMockMonthlyReport({ month: "2024-01" }),
      createMockMonthlyReport({ month: "2024-02" }),
    ];
    underTest.comparisonReport = [
      createMockMonthlyReport({ month: "2023-01" }),
      createMockMonthlyReport({ month: "2023-02" }),
    ];
    underTest.isInMonthRangeComparison = true;
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;

    // when
    underTest.drawTable();

    // then
    expect(underTest.comparisonTableRows.length).toBe(4);
    expect(underTest.comparisonTableRows[0].type).toBe("report");
    expect(underTest.comparisonTableRows[1].type).toBe("comparison");
    expect(underTest.tableData.length).toBe(0);
  });

  it("Method drawTable SHOULD handle empty report in normal mode", () => {
    // given
    underTest.report = [];
    underTest.isInMonthRangeComparison = false;
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;

    // when
    underTest.drawTable();

    // then
    expect(underTest.tableData.length).toBe(0);
    expect(underTest.allItemsCount).toBe(0);
  });

  describe("onChartSeriesChanged", () => {
    it("Method onChartSeriesChanged SHOULD update chart series name", () => {
      // given
      underTest.comparisonChartSeriesName = "clicks";
      underTest.report = [createMockMonthlyReport()];

      // when
      underTest.onChartSeriesChanged("impressions");

      // then
      expect(underTest.chartSeriesName).toBe("impressions");
    });

    it("Method onChartSeriesChanged SHOULD swap when selecting same as comparison", () => {
      // given
      underTest.chartSeriesName = "impressions";
      underTest.comparisonChartSeriesName = "clicks";
      underTest.report = [createMockMonthlyReport()];

      // when
      underTest.onChartSeriesChanged("clicks");

      // then
      expect(underTest.chartSeriesName).toBe("clicks");
      expect(underTest.comparisonChartSeriesName).toBe("impressions");
    });
  });

  describe("onComparisonChartSeriesChanged", () => {
    it("Method onComparisonChartSeriesChanged SHOULD update comparison series name", () => {
      // given
      underTest.chartSeriesName = "impressions";
      underTest.report = [createMockMonthlyReport()];

      // when
      underTest.onComparisonChartSeriesChanged("conversions");

      // then
      expect(underTest.comparisonChartSeriesName).toBe("conversions");
    });

    it("Method onComparisonChartSeriesChanged SHOULD swap when selecting same as main", () => {
      // given
      underTest.chartSeriesName = "impressions";
      underTest.comparisonChartSeriesName = "clicks";
      underTest.report = [createMockMonthlyReport()];

      // when
      underTest.onComparisonChartSeriesChanged("impressions");

      // then
      expect(underTest.comparisonChartSeriesName).toBe("impressions");
      expect(underTest.chartSeriesName).toBe("clicks");
    });
  });

  describe("onPageChanged", () => {
    it("Method onPageChanged SHOULD update page and redraw", () => {
      // given
      underTest.initConditions();
      underTest.report = [createMockMonthlyReport()];
      underTest.isInMonthRangeComparison = false;

      // when
      underTest.onPageChanged(2);

      // then
      expect(underTest.currentPage).toBe(2);
      expect(underTest.conditions.page).toBe(2);
    });
  });

  describe("onPageSizeChanged", () => {
    it("Method onPageSizeChanged SHOULD update page size and reset to first page", () => {
      // given
      underTest.initConditions();
      underTest.report = [createMockMonthlyReport()];
      underTest.isInMonthRangeComparison = false;

      // when
      underTest.onPageSizeChanged(50);

      // then
      expect(underTest.currentPageSize).toBe(50);
      expect(underTest.currentPage).toBe(1);
    });
  });

  describe("onDateTypeChanged", () => {
    it("Method onDateTypeChanged SHOULD set period base on conditions", () => {
      // given
      underTest.initConditions();
      underTest.isPendingAndApprovedForMerchantPayment = false;
      underTest.isMerchantPaymentApproved = false;
      const dateType = new Item(periodBase.confirmationDate);

      // when
      underTest.onDateTypeChanged(dateType);

      // then
      expect(underTest.conditions.selectedPeriodBase).toBe(
        periodBase.confirmationDate,
      );
    });
  });

  describe("onStatusChanged", () => {
    it("Method onStatusChanged SHOULD update conversion status", () => {
      // given
      underTest.initConditions();
      const status = new Item(conversionStatus.approved);

      // when
      underTest.onStatusChanged(status);

      // then
      expect(underTest.conditions.selectedConversionStatus).toBe(
        conversionStatus.approved,
      );
    });
  });

  describe("changePendingStatusToAll", () => {
    it("Method changePendingStatusToAll SHOULD change pending to all", () => {
      // given
      underTest.initConditions();
      underTest.conditions.selectedConversionStatus = conversionStatus.pending;

      // when
      underTest.changePendingStatusToAll();

      // then
      expect(underTest.conditions.selectedConversionStatus).toBe(
        conversionStatus.all,
      );
    });
  });

  describe("getSelectedPeriodText", () => {
    it("Method getSelectedPeriodText SHOULD return formatted period text", () => {
      // given
      underTest.initConditions();

      // when
      const result = underTest.getSelectedPeriodText();

      // then
      expect(result).toBeDefined();
    });

    it("Method getSelectedPeriodText SHOULD return custom period when no months set", () => {
      // given
      underTest.initConditions();
      underTest.conditions.fromMonth = null;
      underTest.conditions.toMonth = null;

      // when
      const result = underTest.getSelectedPeriodText();

      // then
      expect(result).toBe("Custom Period");
    });
  });

  describe("getSelectedComparisonText", () => {
    it("Method getSelectedComparisonText SHOULD return empty when no comparison option", () => {
      // given
      underTest.initConditions();
      underTest.conditions.comparisonPeriodOption = null;

      // when
      // then
      expect(underTest.getSelectedComparisonText()).toBe("");
    });
  });

  describe("drawChart", () => {
    it("Method drawChart SHOULD not draw when report is empty", () => {
        // given
        underTest.report = [];

        // when
        underTest.drawChart();

        // then
        expect(underTest.chartOptions).toBeFalsy();
    });

    it("Method drawChart SHOULD draw chart when report has data", () => {
        // given
        underTest.report = [createMockMonthlyReport()];
        underTest.chartSeriesName = "conversions";
        underTest.comparisonChartSeriesName = "clicks";

        // when
        underTest.drawChart();

        // then
        expect(underTest.chartOptions).toBeDefined();
    });

    it("Method drawChart SHOULD call createDateRangeComparisonChart when in month range comparison", () => {
      // given
      underTest.initConditions();
      underTest.report = [createMockMonthlyReport()];
      underTest.comparisonReport = [createMockMonthlyReport()];
      underTest.isInMonthRangeComparison = true;
      spyOn(mockChartJsService, 'createDateRangeComparisonChart').and.returnValue({} as any);

      // when
      underTest.drawChart();

      // then
      expect(mockChartJsService.createDateRangeComparisonChart).toHaveBeenCalled();
      expect(underTest.chartOptions).toBeDefined();
    });

    it("Method drawChart SHOULD pass series name to chartService when comparing periods", () => {
      // given
      underTest.initConditions();
      underTest.report = [createMockMonthlyReport()];
      underTest.comparisonReport = [createMockMonthlyReport()];
      underTest.isInMonthRangeComparison = true;
      spyOn(mockChartJsService, 'createDateRangeComparisonChart').and.callFake((options: any) => {
        expect(options.series1Name).toBeDefined();
        expect(options.series2Name).toBeDefined();
        return { type: 'line', data: { datasets: [] }, options: {} };
      });

      // when
      underTest.drawChart();

      // then
      expect(mockChartJsService.createDateRangeComparisonChart).toHaveBeenCalled();
      expect(underTest.chartOptions).toBeDefined();
    });
  });

  describe("onUpdateConditions", () => {
    it("Method onUpdateConditions SHOULD update conditions and trigger selector change", () => {
      // given
      underTest.initConditions();
      underTest.isPendingAndApprovedForMerchantPayment = false;
      underTest.isMerchantPaymentApproved = false;
      const newConditions = {
        ...underTest.conditions,
        selectedPeriodBase: periodBase.conversionDate,
      } as any;

      // when
      underTest.onUpdateConditions(newConditions);

      // then
      expect(underTest.conditions).toBe(newConditions);
    });
  });

  describe("onDownloadButtonClick", () => {
    it("Method onDownloadButtonClick SHOULD trigger CSV export", () => {
      // given
      underTest.initConditions();
      underTest.report = [createMockMonthlyReport()];
      underTest.comparisonReport = [];
      spyOn(underTest, "exportTableToCSV");
      const event = new Event("click");
      spyOn(event, "preventDefault");
      spyOn(event, "stopPropagation");

      // when
      underTest.onDownloadButtonClick(event);

      // then
      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
      expect(underTest.exportTableToCSV).toHaveBeenCalled();
    });
  });

  describe("updateReportTableAndChartOnLanguageChange", () => {
    it("Method updateReportTableAndChartOnLanguageChange SHOULD subscribe to language changes", () => {
      // given
      underTest.updateReportTableAndChartOnLanguageChange();
      underTest.report = [createMockMonthlyReport()];
      underTest.isInMonthRangeComparison = false;
      underTest.chartSeriesName = "conversions";
      underTest.comparisonChartSeriesName = "clicks";
      underTest.currentPage = 1;
      underTest.currentPageSize = 10;

      // when
      mockTranslateService.onLangChange.next({ lang: "ja" });

      // then
      expect(underTest.chartOptions).toBeDefined();
    });
  });
});

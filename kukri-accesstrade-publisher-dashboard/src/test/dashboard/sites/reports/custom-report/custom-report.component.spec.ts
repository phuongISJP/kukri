import { TestBed, inject } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import {
  CampaignService,
  conversionStatus,
  CountryService,
  CreativeService,
  CustomReports,
  DateRangePickerService,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  MomentService,
  periodBase,
  PublisherAccountService,
  reportColumnName,
  ReportService,
  SiteService,
} from "../../../../../app/shared";
import { ChartJsService } from "../../../../../app/shared/services/common/chart-js.service";
import { CustomReportComponent } from "../../../../../app/dashboard/sites/reports/custom-report/custom-report.component";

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
}

class MockMomentService {
  getDateDaysBefore(days: number): string {
    return "2024-01-01";
  }
  getDateToday(): string {
    return "2024-01-31";
  }
  formatDate(date: any, format?: string): string {
    return format === "MMM DD, YYYY" ? "Jan 01, 2024" : "2024-01-01";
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

class MockGoogleChartsService {
  createComparisonReportDataTable(): any[] {
    return [];
  }
  createComparisonReportForDownloadingFromDataTable(): any[] {
    return [];
  }
}

class MockReportService {
  getCustomReport(): any {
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

function createMockCustomReport(overrides: any = {}): any {
  return {
    date: "2024-01-01",
    impressions: 100,
    clicks: 10,
    conversions: 1,
    reward: 500,
    ...overrides,
  };
}

describe("CustomReportComponent", () => {
  let underTest: CustomReportComponent;
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockChartJsService = new MockChartJsService();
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
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new CustomReportComponent(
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
          publisherAccountService,
        );
      },
    ),
  );

  it("Method initConditions SHOULD initialize conditions with 30-day date range", () => {
    // given

    // when
    underTest.initConditions();

    // then
    expect(underTest.conditions).toBeDefined();
    expect(underTest.conditions.fromDate).toBeDefined();
    expect(underTest.conditions.toDate).toBeDefined();
  });

  it("Method showReport SHOULD fetch report from service", () => {
    // given
    const reportData = {
      report: [createMockCustomReport()],
      comparisonReport: [],
      changeAmount: [],
      changeRate: [],
    };
    spyOn(mockReportService, "getCustomReport").and.returnValue(
      of(reportData),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(mockReportService.getCustomReport).toHaveBeenCalled();
    expect(underTest.report.length).toBe(1);
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle empty report", () => {
    // given
    spyOn(mockReportService, "getCustomReport").and.returnValue(
      of({ report: [], comparisonReport: [], changeAmount: [], changeRate: [] }),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle comparison report data", () => {
    // given
    const reportData = {
      report: [createMockCustomReport({ date: "2024-01-01" })],
      comparisonReport: [createMockCustomReport({ date: "2023-01-01" })],
      changeAmount: [{ conversions: 1 }],
      changeRate: [{ conversions: 100 }],
    };
    spyOn(mockReportService, "getCustomReport").and.returnValue(
      of(reportData),
    );
    underTest.initConditions();
    underTest.conditions.isDateRangeComparison = true;
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.report.length).toBe(1);
  });

  it("Method showReport SHOULD handle error from service", () => {
    // given
    spyOn(mockReportService, "getCustomReport").and.returnValue(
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

  it("Method onChartSeriesChanged SHOULD update chart series name", () => {
    // given
    underTest.comparisonChartSeriesName = "clicks";
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockCustomReport()];

    // when
    underTest.onChartSeriesChanged("conversions");

    // then
    expect(underTest.chartSeriesName).toBe("conversions");
  });

  it("Method onChartSeriesChanged SHOULD swap when selecting same as comparison", () => {
    // given
    underTest.comparisonChartSeriesName = "clicks";
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockCustomReport()];

    // when
    underTest.onChartSeriesChanged("clicks");

    // then
    expect(underTest.chartSeriesName).toBe("clicks");
    expect(underTest.comparisonChartSeriesName).toBe("impressions");
  });

  it("Method onComparisonChartSeriesChanged SHOULD update comparison chart series name", () => {
    // given
    underTest.chartSeriesName = "impressions";
    underTest.comparisonChartSeriesName = "clicks";
    underTest.report = [createMockCustomReport()];

    // when
    underTest.onComparisonChartSeriesChanged("conversions");

    // then
    expect(underTest.comparisonChartSeriesName).toBe("conversions");
  });

  it("Method onComparisonChartSeriesChanged SHOULD swap when selecting same as main", () => {
    // given
    underTest.chartSeriesName = "impressions";
    underTest.comparisonChartSeriesName = "clicks";
    underTest.report = [createMockCustomReport()];

    // when
    underTest.onComparisonChartSeriesChanged("impressions");

    // then
    expect(underTest.comparisonChartSeriesName).toBe("impressions");
    expect(underTest.chartSeriesName).toBe("clicks");
  });

    it("Method drawTable SHOULD paginate report data", () => {
      // given
      underTest.report = [
        createMockCustomReport({ date: "2024-01-01" }),
        createMockCustomReport({ date: "2024-01-02" }),
        createMockCustomReport({ date: "2024-01-03" }),
      ];
      underTest.isInDateRangeComparison = false;
      underTest.currentPage = 1;
      underTest.currentPageSize = 2;

      // when
      underTest.drawTable();

      // then
      expect(underTest.tableData.length).toBe(2);
      expect(underTest.allItemsCount).toBe(3);
    });

    it("Method onPageChanged SHOULD update current page", () => {
      // given
      underTest.initConditions();
      underTest.report = [createMockCustomReport()];
      underTest.isInDateRangeComparison = false;

      // when
      underTest.onPageChanged(3);

      // then
      expect(underTest.currentPage).toBe(3);
    });

  it("Method onPageSizeChanged SHOULD update page size and reset page to 1", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockCustomReport()];
    underTest.isInDateRangeComparison = false;

    // when
    underTest.onPageSizeChanged(25);

    // then
    expect(underTest.currentPageSize).toBe(25);
    expect(underTest.currentPage).toBe(1);
  });

  it("Method onDateTypeChanged SHOULD update period base on conditions", () => {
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

  it("Method changePendingStatusToAll SHOULD not change non-pending status", () => {
    // given
    underTest.initConditions();
    underTest.conditions.selectedConversionStatus = conversionStatus.approved;

    // when
    underTest.changePendingStatusToAll();

    // then
    expect(underTest.conditions.selectedConversionStatus).toBe(
      conversionStatus.approved,
    );
  });

  it("Method getSelectedPeriodText SHOULD return period text", () => {
    // given
    underTest.initConditions();

    // when
    const result = underTest.getSelectedPeriodText();

    // then
    expect(result).toBeDefined();
  });

  it("Method getSelectedComparisonText SHOULD return empty string when no comparison option", () => {
    // given
    underTest.initConditions();
    underTest.conditions.comparisonPeriodOption = null;

    // when
    const result = underTest.getSelectedComparisonText();

    // then
    expect(result).toBe("");
  });

  it("Method onUpdateConditions SHOULD update conditions", () => {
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

  it("Method drawChart SHOULD not draw chart when report is empty", () => {
    // given
    underTest.report = [];

    // when
    underTest.drawChart();

    // then
    expect(underTest.chartOptions).toBeFalsy();
  });

  it("Method drawChart SHOULD draw chart when report has data", () => {
    // given
    underTest.report = [createMockCustomReport()];
    underTest.chartSeriesName = "conversions";
    underTest.comparisonChartSeriesName = "clicks";
    underTest.isInDateRangeComparison = false;

    // when
    underTest.drawChart();

    // then
    expect(underTest.chartOptions).toBeDefined();
  });

  it("Method drawChart SHOULD call createDateRangeComparisonChart when in date range comparison", () => {
    // given
    underTest.report = [createMockCustomReport()];
    underTest.comparisonReport = [createMockCustomReport()];
    underTest.isInDateRangeComparison = true;
    underTest.chartSeriesName = "conversions";
    spyOn(mockChartJsService, "createDateRangeComparisonChart").and.callThrough();
    spyOn(underTest, "getSelectedPeriodText").and.returnValue("Current Period");
    spyOn(underTest, "getSelectedComparisonText").and.returnValue("Previous Period");

    // when
    underTest.drawChart();

    // then
    expect(mockChartJsService.createDateRangeComparisonChart).toHaveBeenCalled();
    expect(underTest.chartOptions).toBeDefined();
  });

  it("Method drawChart SHOULD pass series names with period labels only when comparing", () => {
    // given
    underTest.report = [createMockCustomReport()];
    underTest.comparisonReport = [createMockCustomReport()];
    underTest.isInDateRangeComparison = true;
    spyOn(underTest, "getSelectedPeriodText").and.returnValue("Jan 2024");
    spyOn(underTest, "getSelectedComparisonText").and.returnValue("Dec 2023");
    spyOn(mockChartJsService, "createDateRangeComparisonChart").and.callFake((options: any) => {
      expect(options.series1Name).toBe("Jan 2024");
      expect(options.series2Name).toBe("Dec 2023");
      return { type: "line", data: { datasets: [] }, options: {} };
    });

    // when
    underTest.drawChart();

    // then
    expect(mockChartJsService.createDateRangeComparisonChart).toHaveBeenCalled();
  });
});

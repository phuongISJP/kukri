import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    CampaignService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    DateRangePickerService,
    exportFileLocalizationNames,
    FileService,
    GoogleChartsService,
    googleChartsTable,
    GoogleTableOptions,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    periodBase,
    PublisherAccountService,
    PublisherSiteReport,
    PublisherSiteReportConditions,
    PublisherSiteReportItem,
    ReportService,
    SiteService,
    CategoryService,
    ItemValuesPipe,
    Item
} from '../../../../app';
import {
    reportHeaderByConfirmationDate,
    reportHeaderByConversionDate
} from "../../../../app/shared/constants/reports/publisher-site-report";
import { PublisherSiteReportComponent } from "../../../../app/istools/report/publisher-site-report/publisher-site-report.component";

export class MockDateRangePickerService {
}

export class MockCategoryService {

}

export class MockMomentService {
    getMomentStartDateOfThisMonth(): string {
        return '';
    }
    getDateToday(): string {
        return '';
    }
    formatDate( momentDate: any ) {
        return '';
    }
};

export class MockLocalizationService {

};

export class MockFileService {
    downloadCSVFile(data: (string[][] | {}), fileName: string): void {}
};

export class MockCheckboxService {
    initCheckboxes( array: string[] ): Checkbox[] {
        return null;
    }
};

export class MockCheckboxFilterPipe {
    transform( checkboxes: Checkbox[] ): Checkbox[] { return checkboxes; };
};

export class MockMerchantAccountService {

};

export class MockPublisherAccountService {

};

export class MockCampaignService {

};

export class MockSiteService {

};

export class MockReportService {
    getPublisherSiteReport( conditions: PublisherSiteReportConditions, selectedStatuses: Checkbox[] ):
        Observable<PublisherSiteReport[]> { return Observable.of( null ); };
};

export class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison = false ): GoogleTableOptions {
        return null;
    }
};

export class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        } ).join( separator );
    }
};

describe('PublisherSiteReportComponent Test', () => {
  let underTest: PublisherSiteReportComponent;
  let mockDateRangePickerService = new MockDateRangePickerService();
  let mockMomentService = new MockMomentService();
  let mockLocalizationService = new MockLocalizationService();
  let mockFileService = new MockFileService();
  let mockCheckboxService = new MockCheckboxService();
  let mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
  let mockMerchantAccountService = new MockMerchantAccountService();
  let mockPublisherAccountService = new MockPublisherAccountService();
  let mockCampaignService = new MockCampaignService();
  let mockSiteService = new MockSiteService();
  let mockReportService = new MockReportService();
  let mockCategoryService = new MockCategoryService();
  let mockGoogleChartsService = new MockGoogleChartsService();
  let mockItemValuesPipe = new MockItemValuesPipe();

  beforeEach(() => {
    TestBed.configureTestingModule({
        providers: [
            { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            { provide: MomentService, useValue: mockMomentService },
            { provide: LocalizationService, useValue: mockLocalizationService },
            { provide: FileService, useValue: mockFileService },
            { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
            { provide: MerchantAccountService, useValue: mockMerchantAccountService },
            { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            { provide: CampaignService, useValue: mockCampaignService },
            { provide: SiteService, useValue: mockSiteService },
            { provide: ReportService, useValue: mockReportService },
            { provide: CheckboxService, useValue: mockCheckboxService },
            { provide: CategoryService, useValue: mockCategoryService },
            { provide: GoogleChartsService, useValue: mockGoogleChartsService },
            { provide: ItemValuesPipe, useValue: mockItemValuesPipe }
            ]
    });
  });

  beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
      FileService, CheckboxFilterPipe,
      MerchantAccountService, PublisherAccountService,
      CampaignService, SiteService, ReportService, GoogleChartsService, CategoryService, CheckboxService, ItemValuesPipe],
      ( dateRangePickerService: DateRangePickerService, momentService: MomentService, localizationService: LocalizationService,
          fileService: FileService, checkboxFilterPipe: CheckboxFilterPipe,
          merchantAccountService: MerchantAccountService, publisherAccountService: PublisherAccountService,
          campaignService: CampaignService, siteService: SiteService, reportService: ReportService,
          googleChartsService: GoogleChartsService, categoryService: CategoryService, checkboxService: CheckboxService, itemValuesPipe: ItemValuesPipe ) => {
          underTest = new PublisherSiteReportComponent( dateRangePickerService, momentService,
              localizationService, fileService, checkboxFilterPipe, merchantAccountService,
              publisherAccountService, campaignService, siteService, reportService,
              googleChartsService, categoryService, checkboxService, itemValuesPipe );
      } ) );

  it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
      // given
      let startDateOfThisMonth = '1538319600000';
      let fromDate = '2018-10-01';
      let toDate = '2018-10-17';
      spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( startDateOfThisMonth );
      spyOn( mockMomentService, 'formatDate' ).and.returnValue( fromDate );
      spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );

      // when
      underTest.initConditions();

      // then
      expect( fromDate ).toBe( underTest.conditions.fromDate );
      expect( toDate ).toBe( underTest.conditions.toDate );

      expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
      expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
      expect( mockMomentService.getDateToday ).toHaveBeenCalled();
  });

  it('Method ngOnInit SHOULD set report items WHEN called', () => {
      // given
      let checkboxes = [new Checkbox('a', true)];
      let fromDate = '2018-01-01';
      let toDate = '2018-01-31';
      let days = 365;
      underTest.conditions = new PublisherSiteReportConditions( fromDate, toDate );
      spyOn( underTest, 'initConditions' ).and.stub();
      spyOn( underTest, 'initDateRangePicker' ).and.stub();
      spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( checkboxes );
      spyOn( underTest, 'loadSiteTypes' ).and.stub();
      spyOn( underTest, 'loadCategories' ).and.stub();

      // when
      underTest.ngOnInit();

      // then
      expect( underTest.initConditions ).toHaveBeenCalled();
      expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, days );
      expect( underTest.loadSiteTypes ).toHaveBeenCalled();
      expect( underTest.loadCategories ).toHaveBeenCalled();
      expect( mockCheckboxService.initCheckboxes ).toHaveBeenCalledTimes( 1 );
      expect( underTest.conversionStatuses ).toEqual( checkboxes );
  });

  it('Method setTablePageSize SHOULD set correct data WHEN called', () => {
      // given
      let expected = 15;
      spyOn(underTest, 'drawTable').and.stub();

      let googleTableOptions = new GoogleTableOptions();
      googleTableOptions.options = [];
      underTest.tableOptions = googleTableOptions;

      // when
      underTest.setTablePageSize( expected );

      // then
      expect( underTest.tableOptions.options.pageSize ).toBe( expected );
      expect( underTest.drawTable ).toHaveBeenCalled();
  });

  it('Method drawTable SHOULD create correct tableOptions and set currentPageSize WHEN called', () => {
      // given
      let reportItems: PublisherSiteReportItem[];
      underTest.reportItems = reportItems;
      let publisherSiteReportTableColumnNames: string[] = [];
      underTest.publisherSiteReportTableColumnNames = publisherSiteReportTableColumnNames;
      let expectedFrozenColumns = 2;
      let googleTableOptions = new GoogleTableOptions();
      googleTableOptions.options = googleChartsTable.options;

      spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

      // when
      underTest.drawTable();

      // then
      expect( underTest.tableOptions ).toBe( googleTableOptions );
      expect( underTest.tableOptions.options['frozenColumns'] ).toBe( expectedFrozenColumns );
      expect( underTest.currentPageSize ).toBe( googleChartsTable.options.pageSize );
      expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( reportItems, publisherSiteReportTableColumnNames );
  });

  it('Method showReport SHOULD set correct publisher site data WHEN no error occurred and periodBase is conversionDate', () => {
      // given
      let conditions = new PublisherSiteReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      let selectedSiteTypes = [new Item('', 'PORTAL')];
      underTest.selectedSiteTypes = selectedSiteTypes;
      let selectedSiteCategories = [new Item('', '2')];
      underTest.selectedSiteCategories = selectedSiteCategories;
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      let selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      let publisherSiteReport: PublisherSiteReport = new PublisherSiteReport();
      let reportItems: PublisherSiteReportItem[] = [new PublisherSiteReportItem(), new PublisherSiteReportItem()];
      let summary: PublisherSiteReportItem = new PublisherSiteReportItem();
      publisherSiteReport.reportItems = reportItems;
      publisherSiteReport.totalReport = summary;
      spyOn( mockReportService, 'getPublisherSiteReport' ).and.returnValue( Observable.of( publisherSiteReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.publisherSiteReportTableColumnNames ).toEqual( reportHeaderByConversionDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSiteTypes, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSiteCategories, '|' );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockReportService.getPublisherSiteReport ).toHaveBeenCalledWith( conditions, 'PORTAL', '2', selectedStatuses );
      expect( underTest.isFailed ).toBe( false );
  });

  it('Method showReport SHOULD set correct publisher site data WHEN no error occured and periodBase is confirmationDate', () => {
      // given
      let conditions = new PublisherSiteReportConditions( '2018-01-01', '2018-01-01' );
      conditions.selectedPeriodBase = periodBase.confirmationDate;
      underTest.conditions = conditions;
      let selectedSiteTypes = [new Item('', 'PORTAL')];
      underTest.selectedSiteTypes = selectedSiteTypes;
      let selectedSiteCategories = [new Item('', '2')];
      underTest.selectedSiteCategories = selectedSiteCategories;
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      let selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      let publisherSiteReport: PublisherSiteReport = new PublisherSiteReport();
      let reportItems: PublisherSiteReportItem[] = [new PublisherSiteReportItem(), new PublisherSiteReportItem()];
      let summary: PublisherSiteReportItem = new PublisherSiteReportItem();
      publisherSiteReport.reportItems = reportItems;
      publisherSiteReport.totalReport = summary;
      spyOn( mockReportService, 'getPublisherSiteReport' ).and.returnValue( Observable.of( publisherSiteReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.publisherSiteReportTableColumnNames ).toEqual( reportHeaderByConfirmationDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSiteTypes, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSiteCategories, '|' );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockReportService.getPublisherSiteReport ).toHaveBeenCalledWith( conditions, 'PORTAL','2', selectedStatuses );
      expect( underTest.isFailed ).toBe( false );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred', () => {
      // given
      let conditions = new PublisherSiteReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      let selectedSiteTypes = [new Item('', 'PORTAL')];
      underTest.selectedSiteTypes = selectedSiteTypes;
      let selectedSiteCategories = [new Item('', '2')];
      underTest.selectedSiteCategories = selectedSiteCategories;
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      let selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      let publisherSiteReport: PublisherSiteReport = new PublisherSiteReport();
      let reportItems: PublisherSiteReportItem[] = [new PublisherSiteReportItem(), new PublisherSiteReportItem()];
      let summary: PublisherSiteReportItem = new PublisherSiteReportItem();
      publisherSiteReport.reportItems = reportItems;
      publisherSiteReport.totalReport = summary;
      spyOn( mockReportService, 'getPublisherSiteReport' ).and.returnValue( Observable.throw( new Error() ) );
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSiteTypes, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSiteCategories, '|' );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockReportService.getPublisherSiteReport ).toHaveBeenCalledWith( conditions, 'PORTAL','2', selectedStatuses );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
  });

  it('Method exportReportToCSV SHOULD call exportTableToCSV WHEN called', () => {
      // give
      let conditions = new PublisherSiteReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      let reportItems: PublisherSiteReportItem[] = [new PublisherSiteReportItem(), new PublisherSiteReportItem()];
      underTest.reportItems = reportItems;
      let summary: PublisherSiteReportItem = new PublisherSiteReportItem();
      underTest.summary = summary;
      let publisherSiteReportItemsAndSummary: PublisherSiteReportItem[] = [new PublisherSiteReportItem(), new PublisherSiteReportItem(), summary];
      let publisherSiteReportTableColumnNames = [];
      underTest.publisherSiteReportTableColumnNames = publisherSiteReportTableColumnNames;
      spyOn( underTest, 'exportTableToCSV' ).and.stub();

      // when
      underTest.exportReportToCSV();

      // then
      expect( underTest.exportTableToCSV ).toHaveBeenCalledWith( publisherSiteReportItemsAndSummary,
          publisherSiteReportTableColumnNames, conditions.fromDate, conditions.toDate,
          exportFileLocalizationNames.publisherSiteReport );
      expect( underTest.summary.siteName ).toBe( 'TOTAL:' );
  });
});

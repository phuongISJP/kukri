import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { DailyReportComponent, DateRangePickerService, MomentService,
    LocalizationService, FileService, CheckboxService, CheckboxFilterPipe,
    ItemValuesPipe, MerchantAccountService, PublisherAccountService,
    CampaignService, SiteService, ReportService, CategoryService, Checkbox,
    DailyReportConditions, DailyReport, Item, GoogleChartsService,
    GoogleTableOptions, googleChartsTable, DailyReportItem, ItemGroup,
    dailyReportTableColumnNamesByConversionDate, dailyReportTableColumnNamesByConfirmationDate,
    periodBase, exportFileLocalizationNames
} from '../../../../app';

export class MockDateRangePickerService {
};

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

export class MockItemValuesPipe {
    transform(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        }).join( separator );
    }
};

export class MockMerchantAccountService {

};

export class MockPublisherAccountService {

};

export class MockCampaignService {

};

export class MockSiteService {
    getSiteTypes(): Observable<Item[]> { return Observable.of( null ) };
};

export class MockReportService {
    getDailyReport( conditions: DailyReportConditions, selectedStatuses: Checkbox[],
            selectedPublishers: string, selectedMerchants: string, selectedSites: string,
            selectedCampaigns: string ):
        Observable<DailyReport[]> { return Observable.of( null ); };
};

export class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison = false ): GoogleTableOptions {
        return null;
    }
};

export class MockCategoryService {
    getCategories(): Observable<any> { return Observable.of( null ) };
};

describe('DailyReportComponent Test', () => {
  let underTest: DailyReportComponent;
  let mockDateRangePickerService = new MockDateRangePickerService();
  let mockMomentService = new MockMomentService();
  let mockLocalizationService = new MockLocalizationService();
  let mockFileService = new MockFileService();
  let mockCheckboxService = new MockCheckboxService();
  let mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
  let mockItemValuesPipe = new MockItemValuesPipe();
  let mockMerchantAccountService = new MockMerchantAccountService();
  let mockPublisherAccountService = new MockPublisherAccountService();
  let mockCampaignService = new MockCampaignService();
  let mockSiteService = new MockSiteService();
  let mockReportService = new MockReportService();
  let mockGoogleChartsService = new MockGoogleChartsService();
  let mockCategoryService = new MockCategoryService();

  beforeEach(() => {
    TestBed.configureTestingModule({
        providers: [
            { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            { provide: MomentService, useValue: mockMomentService },
            { provide: LocalizationService, useValue: mockLocalizationService },
            { provide: FileService, useValue: mockFileService },
            { provide: CheckboxService, useValue: mockCheckboxService },
            { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
            { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
            { provide: MerchantAccountService, useValue: mockMerchantAccountService },
            { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            { provide: CampaignService, useValue: mockCampaignService },
            { provide: SiteService, useValue: mockSiteService },
            { provide: ReportService, useValue: mockReportService },
            { provide: GoogleChartsService, useValue: mockGoogleChartsService },
            { provide: CategoryService, useValue: mockCategoryService }
            ]
    });
  });

  beforeEach(inject([DateRangePickerService, MomentService, LocalizationService,
                 FileService, CheckboxService, CheckboxFilterPipe, ItemValuesPipe,
                 MerchantAccountService, PublisherAccountService,
                 CampaignService, SiteService, ReportService, GoogleChartsService, CategoryService],
                 (dps: DateRangePickerService, ms: MomentService, ls: LocalizationService,
                     fs: FileService, cs: CheckboxService, cfp: CheckboxFilterPipe,
                     ivp: ItemValuesPipe, mas: MerchantAccountService,
                     pas: PublisherAccountService, mcs: CampaignService,
                     pss: SiteService, rs: ReportService, gcs: GoogleChartsService,
                     ctgrys: CategoryService) => {
      underTest = new DailyReportComponent(dps, ms, ls, fs, cs, cfp, ivp, mas, pas, mcs,
              pss, rs, gcs, ctgrys);
  }));

  it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
      // given
      let startDateOfThisMonth = '1538319600000';
      let fromDate = '2018-10-01';
      let toDate = '2018-10-17';
      let siteTypes: Item[] = [new Item()];
      let categories: ItemGroup[] = [new ItemGroup()];
      spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( startDateOfThisMonth );
      spyOn( mockMomentService, 'formatDate' ).and.returnValue( fromDate );
      spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );
      spyOn( mockSiteService, 'getSiteTypes' ).and.returnValue( Observable.of( siteTypes ) );
      spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
      spyOn( underTest, 'translateSiteTypeNames' ).and.stub();

      // when
      underTest.initConditions();

      // then
      expect( fromDate ).toBe( underTest.conditions.fromDate );
      expect( toDate ).toBe( underTest.conditions.toDate );

      expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
      expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
      expect( mockMomentService.getDateToday ).toHaveBeenCalled();
      expect( mockSiteService.getSiteTypes ).toHaveBeenCalled();
      expect( mockCategoryService.getCategories ).toHaveBeenCalled();
      expect( underTest.translateSiteTypeNames ).toHaveBeenCalled();
  });

  it('Method ngOnInit SHOULD set report items WHEN called', () => {
      // given
      let checkboxes = [new Checkbox('a', true)];
      let fromDate = '2018-01-01';
      let toDate = '2018-01-31';
      let days = 365;
      underTest.conditions = new DailyReportConditions( fromDate, toDate );
      spyOn( underTest, 'initConditions' ).and.stub();
      spyOn( underTest, 'initDateRangePicker' ).and.stub();
      spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( checkboxes );

      // when
      underTest.ngOnInit();

      // then
      expect( underTest.initConditions ).toHaveBeenCalled();
      expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, days );
      expect( mockCheckboxService.initCheckboxes ).toHaveBeenCalledTimes( 1 );
      expect( underTest.conversionStatuses ).toEqual( checkboxes );
  });

  it('Method toggleConversion SHOULD set correct data WHEN given different value with selectedConversionIndex', () => {
      // given
      underTest.selectedConversionIndex = 'index';
      let expected = 'index1';

      // when
      underTest.toggleConversion( expected );

      // then
      expect( underTest.selectedConversionIndex ).toBe( expected );
  });

  it('Method toggleConversion SHOULD set empty WHEN given same value with selectedConversionIndex', () => {
      // given
      underTest.selectedConversionIndex = 'index1';
      let targetConversionIndex = 'index1';
      let expected = '';

      // when
      underTest.toggleConversion( targetConversionIndex );

      // then
      expect( underTest.selectedConversionIndex ).toBe( expected );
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
      let reportItems: DailyReportItem[];
      underTest.reportItems = reportItems;
      let dailyReportTableColumnNames: string[] = [];
      underTest.dailyReportTableColumnNames = dailyReportTableColumnNames;
      let expectedFrozenColumns = 1;
      let googleTableOptions = new GoogleTableOptions();
      googleTableOptions.options = googleChartsTable.options;

      spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

      // when
      underTest.drawTable();

      // then
      expect( underTest.tableOptions ).toBe( googleTableOptions );
      expect( underTest.tableOptions.options['frozenColumns'] ).toBe( expectedFrozenColumns );
      expect( underTest.currentPageSize ).toBe( googleChartsTable.options.pageSize );
      expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( reportItems, dailyReportTableColumnNames );
  });

  it('Method showReport SHOULD set correct daily data WHEN no error occurred and periodBase is conversionDate', () => {
      // given
      let conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      let selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      let selectedPublishers = [new Item('', '1')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedMerchants = [new Item('', '2')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedSites = [new Item('', '3')];
      underTest.selectedSiteNames = selectedSites;
      let selectedCampaigns = [new Item('', '4')];
      underTest.selectedCampaignNames = selectedCampaigns;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let dailyReport: DailyReport = new DailyReport();
      let reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      let summary: DailyReportItem = new DailyReportItem();
      dailyReport.reportItems = reportItems;
      dailyReport.summary = summary;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( Observable.of( dailyReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.dailyReportTableColumnNames ).toEqual( dailyReportTableColumnNamesByConversionDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( conditions, selectedStatuses,
              '1', '2', '3', '4' );
      expect( underTest.isFailed ).toBe( false );
  });

  it('Method showReport SHOULD set correct daily data WHEN no error occured and periodBase is confirmationDate', () => {
      // given
      let conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      conditions.selectedPeriodBase = periodBase.confirmationDate;
      underTest.conditions = conditions;
      let selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      let selectedPublishers = [new Item('', '1')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedMerchants = [new Item('', '2')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedSites = [new Item('', '3')];
      underTest.selectedSiteNames = selectedSites;
      let selectedCampaigns = [new Item('', '4')];
      underTest.selectedCampaignNames = selectedCampaigns;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let dailyReport: DailyReport = new DailyReport();
      let reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      let summary: DailyReportItem = new DailyReportItem();
      dailyReport.reportItems = reportItems;
      dailyReport.summary = summary;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( Observable.of( dailyReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.dailyReportTableColumnNames ).toEqual( dailyReportTableColumnNamesByConfirmationDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( conditions, selectedStatuses,
              '1', '2', '3', '4' );
      expect( underTest.isFailed ).toBe( false );
  });

  it('Method showReport SHOULD set true on failed WHEN error occured', () => {
      // given
      let conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      let selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      let selectedPublishers = [new Item('', '1')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedMerchants = [new Item('', '2')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedSites = [new Item('', '3')];
      underTest.selectedSiteNames = selectedSites;
      let selectedCampaigns = [new Item('', '4')];
      underTest.selectedCampaignNames = selectedCampaigns;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let dailyReport: DailyReport = new DailyReport();
      let reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      let summary: DailyReportItem = new DailyReportItem();
      dailyReport.reportItems = reportItems;
      dailyReport.summary = summary;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( Observable.throw( new Error() ) );
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( conditions, selectedStatuses,
              '1', '2', '3', '4' );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
  });

  it('Method exportDailyReportToCSV SHOULD call exportTableToCSV WHEN called', () => {
      // give
      let conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      let reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      underTest.reportItems = reportItems;
      let summary: DailyReportItem = new DailyReportItem();
      underTest.summary = summary;
      let dailyReportItemsAndSummary: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem(), summary];
      let dailyReportTableColumnNames = [];
      underTest.dailyReportTableColumnNames = dailyReportTableColumnNames;
      spyOn( underTest, 'exportTableToCSV' ).and.stub();

      // when
      underTest.exportDailyReportToCSV();

      // then
      expect( underTest.exportTableToCSV ).toHaveBeenCalledWith( dailyReportItemsAndSummary,
          dailyReportTableColumnNames, conditions.fromDate, conditions.toDate,
          exportFileLocalizationNames.dailyReport );
      expect( underTest.summary.date ).toBe( 'TOTAL:' );
  });
});

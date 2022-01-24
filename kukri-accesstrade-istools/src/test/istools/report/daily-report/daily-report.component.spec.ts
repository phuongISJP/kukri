import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    DailyReport,
    DailyReportComponent,
    DailyReportConditions,
    DailyReportItem,
    dailyReportTableColumnNamesByConfirmationDate,
    dailyReportTableColumnNamesByConversionDate,
    DateRangePickerService,
    exportFileLocalizationNames,
    FileService,
    GoogleChartsService,
    googleChartsTable,
    GoogleTableOptions,
    Item,
    ItemValuesPipe,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    periodBase,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    EmailService,
    PermissionService,
    conversionStatus
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { CountryService } from "../../../../app/shared/services/common/country.service";
import { PendingForMerchantPaymentConfiguration } from 'src/app/shared/models/campaign-closure/pending-for-merchant-payment-configurations.model';

class MockDateRangePickerService {
};

class MockMomentService {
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

class MockLocalizationService {
    localize(): string {
        return "";
    }
};

class MockFileService {
    downloadCSVFile(data: (string[][] | {}), fileName: string): void {}
};

class MockCheckboxService {
    initCheckboxes( array: string[] ): Checkbox[] {
        return null;
    }
};

class MockCheckboxFilterPipe {
    transform( checkboxes: Checkbox[] ): Checkbox[] {
        return null;
    }
};

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return "";
    }
};

class MockMerchantAccountService {
};

class MockPublisherAccountService {
};

class MockCampaignService {
};

class MockSiteService {
};

class MockReportService {
    getDailyReport( conditions: DailyReportConditions ):
        Observable<DailyReport[]> { return of( null ); };
};

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison = false ): GoogleTableOptions {
        return null;
    }
};

class MockCategoryService {
};

class MockPublisherAgencyService {
};

class MockCountryService {
    getPendingForMerchantPayment(): Observable<PendingForMerchantPaymentConfiguration[]>{
        return null;
    }
}

class MockEmailService {

};

class MockPermissionService {

};

describe('DailyReportComponent Test', () => {
  let underTest: DailyReportComponent;
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockLocalizationService = new MockLocalizationService();
  const mockFileService = new MockFileService();
  const mockCheckboxService = new MockCheckboxService();
  const mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
  const mockItemValuesPipe = new MockItemValuesPipe();
  const mockMerchantAccountService = new MockMerchantAccountService();
  const mockPublisherAccountService = new MockPublisherAccountService();
  const mockCampaignService = new MockCampaignService();
  const mockSiteService = new MockSiteService();
  const mockReportService = new MockReportService();
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockCategoryService = new MockCategoryService();
  const mockPublisherAgencyService = new MockPublisherAgencyService();
  const mockCountryService = new MockCountryService();
  const mockEmailService = new MockEmailService();
  const mockPermissionService = new MockPermissionService();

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
            { provide: CategoryService, useValue: mockCategoryService },
            { provide: PublisherAgencyService, useValue: mockPublisherAgencyService },
            { provide: CountryService, useValue: mockCountryService },
            { provide: EmailService, useValue: mockEmailService },
            { provide: PermissionService, useValue: mockPermissionService },
            ]
    });
  });

  beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
      FileService, CheckboxService, CheckboxFilterPipe, ItemValuesPipe,
      MerchantAccountService, PublisherAccountService,
      CampaignService, SiteService, ReportService, GoogleChartsService,
      CategoryService, PublisherAgencyService, CountryService, EmailService, PermissionService],
      ( dateRangePickerService: DateRangePickerService,
          momentService: MomentService,
          localizationService: LocalizationService,
          fileService: FileService,
          checkboxService: CheckboxService,
          checkboxFilterPipe: CheckboxFilterPipe,
          itemValuesPipe: ItemValuesPipe,
          merchantAccountService: MerchantAccountService,
          publisherAccountService: PublisherAccountService,
          campaignService: CampaignService,
          siteService: SiteService,
          reportService: ReportService,
          googleChartsService: GoogleChartsService,
          categoryService: CategoryService,
          publisherAgencyService: PublisherAgencyService,
          countryService: CountryService,
          emailService: EmailService,
          permissionService: PermissionService ) => {
          underTest = new DailyReportComponent( dateRangePickerService, momentService,
              localizationService, fileService, checkboxService, checkboxFilterPipe,
              itemValuesPipe, merchantAccountService, publisherAccountService,
              campaignService, siteService, reportService, googleChartsService,
              categoryService, publisherAgencyService, countryService, emailService, permissionService );
  }));

  it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
      // given
      const startDateOfThisMonth = '1538319600000';
      const fromDate = '2018-10-01';
      const toDate = '2018-10-17';
      spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( startDateOfThisMonth );
      spyOn( mockMomentService, 'formatDate' ).and.returnValue( fromDate );
      spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );

      // when
      underTest.initConditions();

      // then
      expect( underTest.conditions.fromDate ).toBe( fromDate );
      expect( underTest.conditions.toDate ).toBe( toDate );
      expect( underTest.conditions.selectedPeriodBase ).toBe( periodBase.conversionDate );
      expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
      expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
      expect( mockMomentService.getDateToday ).toHaveBeenCalled();
  });

  it('Method ngOnInit SHOULD set report items WHEN called', () => {
      // given
      const fromDate = '2018-10-01';
      const toDate = '2018-10-17';
      const days = 365;
      underTest.conditions = new DailyReportConditions( fromDate, toDate );
      spyOn( underTest, 'initConditions' ).and.stub();
      spyOn( underTest, 'initDateRangePicker' ).and.stub();
      spyOn( underTest, 'loadNonEmptySiteTypes' ).and.stub();
      spyOn( underTest, 'loadCategories' ).and.stub();
      spyOn( underTest, 'loadCampaignTypes' ).and.stub();
      spyOn( underTest, 'loadCampaignStatuses' ).and.stub();
      spyOn( underTest, 'getActiveCountriesAndSetDefaultSelectedCountryCode' ).and.stub();
      spyOn( underTest, 'enablePublisherType' ).and.stub();
      spyOn( underTest, 'initConversionStatuses').and.stub();

      // when
      underTest.ngOnInit();

      // then
      expect( underTest.initConditions ).toHaveBeenCalled();
      expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, days );
      expect( underTest.initConversionStatuses).toHaveBeenCalled();
      expect( underTest.loadNonEmptySiteTypes ).toHaveBeenCalled();
      expect( underTest.loadCategories ).toHaveBeenCalled();
      expect( underTest.loadCampaignTypes ).toHaveBeenCalled();
      expect( underTest.loadCampaignStatuses ).toHaveBeenCalled();
      expect( underTest.getActiveCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
      expect( underTest.enablePublisherType ).toHaveBeenCalled();
  });

  it('Method toggleConversion SHOULD set correct data WHEN given different value with selectedConversionIndex', () => {
      // given
      underTest.selectedConversionIndex = 'index';
      const expected = 'index1';

      // when
      underTest.toggleConversion( expected );

      // then
      expect( underTest.selectedConversionIndex ).toBe( expected );
  });

  it('Method toggleConversion SHOULD set empty WHEN given same value with selectedConversionIndex', () => {
      // given
      underTest.selectedConversionIndex = 'index1';
      const targetConversionIndex = 'index1';
      const expected = '';

      // when
      underTest.toggleConversion( targetConversionIndex );

      // then
      expect( underTest.selectedConversionIndex ).toBe( expected );
  });

  it('Method setTablePageSize SHOULD set correct data WHEN called', () => {
      // given
      const expected = 15;
      spyOn(underTest, 'drawTable').and.stub();

      const googleTableOptions = new GoogleTableOptions();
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
      const reportItems: DailyReportItem[] = [];
      underTest.reportItems = reportItems;
      const tableColumnNames: string[] = [];
      underTest.tableColumnNames = tableColumnNames;
      const expectedFrozenColumns = 1;
      const googleTableOptions = new GoogleTableOptions();
      googleTableOptions.options = googleChartsTable.options;
      underTest.tableOption = expectedFrozenColumns;

      spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

      // when
      underTest.drawTable();

      // then
      expect( underTest.tableOptions ).toBe( googleTableOptions );
      expect( underTest.tableOptions.options['frozenColumns'] ).toBe( expectedFrozenColumns );
      expect( underTest.currentPageSize ).toBe( googleChartsTable.options.pageSize );
      expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( reportItems, tableColumnNames );
  });

  it( 'Method showReport SHOULD set correct daily data WHEN no error occurred and periodBase is conversionDate', () => {
      // given
      underTest.conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      setUpSelectedSearchConditions();
      spyItemMockPipe();
      spyCheckBoxMockPipe();

      const dailyReport: DailyReport = new DailyReport();
      const reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      const summary: DailyReportItem = new DailyReportItem();
      const currencyCode = 'SGD';
      const zoneId = 'Asia/Singapore';
      dailyReport.reportItems = reportItems;
      dailyReport.summary = summary;
      dailyReport.currency = currencyCode;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( of( dailyReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      
      // when
      underTest.showReport();

      // then
      assertSelectedSearchConditions();
      expect( underTest.tableColumnNames ).toEqual( dailyReportTableColumnNamesByConversionDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.currencyCode ).toEqual( currencyCode );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.isFailed ).toBe( false );
  });

  it( 'Method showReport SHOULD set correct daily data WHEN no error occured and periodBase is confirmationDate', () => {
      // given
      underTest.conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
      setUpSelectedSearchConditions();
      spyItemMockPipe();
      spyCheckBoxMockPipe();

      const dailyReport: DailyReport = new DailyReport();
      const reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      const summary: DailyReportItem = new DailyReportItem();
      const currencyCode = 'SGD';
      const zoneId = 'Asia/Singapore';
      dailyReport.reportItems = reportItems;
      dailyReport.summary = summary;
      dailyReport.currency = currencyCode;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( of( dailyReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      // when
      underTest.showReport();

      // then
      assertSelectedSearchConditions();
      expect( underTest.tableColumnNames ).toEqual( dailyReportTableColumnNamesByConfirmationDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.currencyCode ).toEqual( currencyCode );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.isFailed ).toBe( false );
  });

  it( 'Method showReport SHOULD set true on failed WHEN error occured and error instance is Error', () => {
      // given
      underTest.conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      setUpSelectedSearchConditions();
      spyItemMockPipe();
      spyCheckBoxMockPipe();

      const error = new Error();
      const zoneId = 'Asia/Singapore';
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( throwError( error ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      
      // when
      underTest.showReport();

      // then
      expect( underTest.conditions.selectedPeriodBase ).toEqual( periodBase.conversionDate );
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.conditions.selectedPublisherIds ).toBe( '1' );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( error );
  });

  it( 'Method showReport SHOULD set true on failed WHEN error occured and error instance is Response and error status is 404', () => {
      // given
      underTest.conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      setUpSelectedSearchConditions();
      spyItemMockPipe();
      spyCheckBoxMockPipe();

      const response = new Response( new ResponseOptions() );
      const zoneId = 'Asia/Singapore';
      response.status = 404;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( throwError( response ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      // when
      underTest.showReport();

      // then
      expect( underTest.conditions.selectedPeriodBase ).toEqual( periodBase.conversionDate );
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.conditions.selectedPublisherIds ).toBe( '1' );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
  });

  it( 'Method showReport SHOULD set true on failed WHEN error occured and error instance is Response and error status is 500', () => {
      // given
      underTest.conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      setUpSelectedSearchConditions();
      spyItemMockPipe();
      spyCheckBoxMockPipe();

      const response = new Response( new ResponseOptions() );
      const zoneId = 'Asia/Singapore';
      response.status = 500;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( throwError( response ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      // when
      underTest.showReport();

      // then
      expect( underTest.conditions.selectedPeriodBase ).toEqual( periodBase.conversionDate );
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.conditions.selectedPublisherIds ).toBe( '1' );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getDailyReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
  });

  it('Method exportDailyReportToCSV SHOULD call exportTableToCSV WHEN called', () => {
      // give
      const conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      const reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      underTest.reportItems = reportItems;
      const summary: DailyReportItem = new DailyReportItem();
      underTest.summary = summary;
      const dailyReportItemsAndSummary: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem(), summary];
      const tableColumnNames = [];
      underTest.tableColumnNames = tableColumnNames;
      spyOn( underTest, 'exportTableToCSV' ).and.stub();
      spyOn( mockLocalizationService, 'localize').and.returnValue('TOTAL');

      // when
      underTest.exportDailyReportToCSV();

      // then
      expect( underTest.exportTableToCSV ).toHaveBeenCalledWith( dailyReportItemsAndSummary,
              tableColumnNames, conditions.fromDate, conditions.toDate,
          exportFileLocalizationNames.dailyReport );
      expect( underTest.summary.date ).toBe( 'TOTAL:' );
  });

  it('Method showReport SHOULD call loadReportItems WHEN it called', () => {
      // given
      underTest.conditions = new DailyReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
      setUpSelectedSearchConditions();
      spyItemMockPipe();
      spyCheckBoxMockPipe();

      const dailyReport: DailyReport = new DailyReport();
      const reportItems: DailyReportItem[] = [new DailyReportItem(), new DailyReportItem()];
      const summary: DailyReportItem = new DailyReportItem();
      const currencyCode = 'SGD';
      const zoneId = 'Asia/Singapore';
      dailyReport.reportItems = reportItems;
      dailyReport.summary = summary;
      dailyReport.currency = currencyCode;
      spyOn( mockReportService, 'getDailyReport' ).and.returnValue( of( dailyReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'loadReportItems' ).and.stub();
      const campaignReportObservable = mockReportService.getDailyReport( underTest.conditions);

      // when
      underTest.showReport();

      // then
      expect( underTest.loadReportItems ).toHaveBeenCalledWith( campaignReportObservable, underTest.doNext);
  });
  it('Method initConversionStatuses SHOULD return correct data WHEN called', () => {
    // Given
    const pendingForMerchantConfigurations = [new PendingForMerchantPaymentConfiguration('ID', false),
    new PendingForMerchantPaymentConfiguration('MY', true),
    new PendingForMerchantPaymentConfiguration('SG', true)
    ]
    spyOn(mockCountryService, 'getPendingForMerchantPayment').and.returnValue(of(pendingForMerchantConfigurations));
    spyOn(underTest, 'setConversionStatuses').and.stub();

    // when
    underTest.initConversionStatuses();

    // then
    console.log(underTest.countriesHasPendingForMerchantPayment);
    expect(underTest.countriesHasPendingForMerchantPayment).toBe(pendingForMerchantConfigurations);
    expect(underTest.setConversionStatuses).toHaveBeenCalled();
});

    it('Method setConversionStatuses SHOULD return correct data WHEN the country has pending for merchant payment', () => {
        // Given
        const pendingForMerchantConfigurations = [new PendingForMerchantPaymentConfiguration('ID', false),
        new PendingForMerchantPaymentConfiguration('MY', true),
        new PendingForMerchantPaymentConfiguration('SG', true)
        ]
        underTest.countriesHasPendingForMerchantPayment = pendingForMerchantConfigurations;
        underTest.selectedCountryCode = 'SG';
        const expected = createConversionStatusesContainPendingForMerchantPayment();
        spyOn(mockCheckboxService, 'initCheckboxes').and.returnValue(expected);

        // when
        underTest.setConversionStatuses();

        // then
        expect(underTest.conversionStatuses).toEqual(expected);
    });

    it('Method setConversionStatuses SHOULD return correct data WHEN the country does not have pending for merchant payment', () => {
        // Given
        const pendingForMerchantConfigurations = [new PendingForMerchantPaymentConfiguration('ID', false),
        new PendingForMerchantPaymentConfiguration('MY', false),
        new PendingForMerchantPaymentConfiguration('SG', false)
        ]
        underTest.countriesHasPendingForMerchantPayment = pendingForMerchantConfigurations;
        underTest.selectedCountryCode = 'SG';
        const expected = createConversionStatusesDoNotContainPendingForMerchantPayment();
        spyOn(mockCheckboxService, 'initCheckboxes').and.returnValue(expected);

        // when
        underTest.setConversionStatuses();

        // then
        expect(underTest.conversionStatuses).toEqual(expected);
    });

    it('Method changeConversionStatusAndPublisherType SHOULD return correct data WHEN called', () => {
        // Given
        spyOn(underTest, 'setPublisherType').and.stub;
        spyOn(underTest, 'setConversionStatuses').and.stub;

        // when
        underTest.changeConversionStatusAndPublisherType();

        // then
        expect(underTest.setPublisherType).toHaveBeenCalled();
        expect(underTest.setConversionStatuses).toHaveBeenCalled();
    });
  function setUpSelectedSearchConditions(): void {
      underTest.conversionStatuses = [new Checkbox( 'APPROVED', true )];
      underTest.campaignTypes = [new Checkbox( 'CPA', true )];
      underTest.campaignStatuses = [new Checkbox( 'RUNNING', true )];
      underTest.selectedPublisherNames = [new Item( 'Publisher1', '1' )];
      underTest.selectedMerchantNames = [new Item( 'Merchant2', '2' )];
      underTest.selectedSiteNames = [new Item( 'SiteName3', '3' )];
      underTest.selectedSiteTypes = [new Item( 'SiteType4', '4' )];
      underTest.selectedSiteCategories = [new Item( 'SiteCategory5', '5' )];
      underTest.selectedCampaignNames = [new Item( 'CampaignName6', '6' )];
      underTest.selectedCampaignCategories = [new Item( 'CampaignCategories7', '7' )];
  }

  function assertSelectedSearchConditions(): void {
      expect( underTest.conditions.selectedPublisherIds ).toBe( '1' );
      expect( underTest.conditions.selectedMerchantIds ).toBe( '2' );
      expect( underTest.conditions.selectedSiteIds ).toBe( '3' );
      expect( underTest.conditions.selectedSiteTypes ).toBe( '4' );
      expect( underTest.conditions.selectedSiteCategories ).toBe( '5' );
      expect( underTest.conditions.selectedCampaignIds ).toBe( '6' );
      expect( underTest.conditions.selectedCampaignCategories ).toBe( '7' );
      expect( underTest.conditions.selectedStatuses.toString() ).toBe( 'APPROVED' );
      expect( underTest.conditions.selectedCampaignTypes.toString() ).toBe( 'CPA' );
      expect( underTest.conditions.selectedCampaignStatuses.toString() ).toBe( 'RUNNING' );
  }

  function verifyMockItemValuesPipeTransform(): void {
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedPublisherNames, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedMerchantNames, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteNames, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteTypes, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteCategories, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignNames, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignCategories, '|' );
  }

  function verifyMockCheckboxFilterPipeTransform(): void {
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.conversionStatuses );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.campaignTypes );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.campaignStatuses );
  }

  function spyItemMockPipe() {
      spyOn( mockItemValuesPipe, 'transform' ).and.callFake( function( args: Item[], saparator: string ) {
          switch ( args[0].name ) {
              case 'Publisher1':
                  return '1';
              case 'Merchant2':
                  return '2';
              case 'SiteName3':
                  return '3';
              case 'SiteType4':
                  return '4';
              case 'SiteCategory5':
                  return '5';
              case 'CampaignName6':
                  return '6';
              case 'CampaignCategories7':
                  return '7';
          }
      })
  }

  function spyCheckBoxMockPipe() {
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callFake( function( args: Checkbox[] ) {
          if ( args[0].value == true ) {
              switch ( args[0].name ) {
                  case 'APPROVED':
                      return 'APPROVED';
                  case 'CPA':
                      return 'CPA';
                  case 'RUNNING':
                      return 'RUNNING';
              }
          }
      })
  }

    function createConversionStatusesContainPendingForMerchantPayment(): Checkbox[] {
        return [new Checkbox(conversionStatus.approved, false), new Checkbox(conversionStatus.pending, false),
        new Checkbox(conversionStatus.rejected, false), new Checkbox(conversionStatus.pendingForMerchantPayment, false)];
    }

    function createConversionStatusesDoNotContainPendingForMerchantPayment(): Checkbox[] {
        return [new Checkbox(conversionStatus.approved, false), new Checkbox(conversionStatus.pending, false),
        new Checkbox(conversionStatus.rejected, false)];
    }
});

import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    CountryService,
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
    notSelectedItem,
    periodBase,
    PublisherAccountService,
    PublisherAgencyService,
    reportHeaderByConfirmationDate,
    reportHeaderByConversionDate,
    ReportService,
    SiteReport,
    SiteReportConditions,
    SiteReportItem,
    SiteService,
    EmailService
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { SiteReportComponent } from "../../../../app/istools/report/site-report/site-report.component";

class MockDateRangePickerService {
}

class MockCategoryService {

}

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
    transform( checkboxes: Checkbox[] ): Checkbox[] { return checkboxes; };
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
    getSiteReport( conditions: SiteReportConditions, zoneId: string ):
        Observable<SiteReport[]> { return of( null ); };
};

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison = false ): GoogleTableOptions {
        return null;
    }
};

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return "";
    }
};

class MockPublisherAgencyService {

};

class MockCountryService {

}

class MockEmailService {

};

describe('SiteReportComponent Test', () => {
  let underTest: SiteReportComponent;
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockLocalizationService = new MockLocalizationService();
  const mockFileService = new MockFileService();
  const mockCheckboxService = new MockCheckboxService();
  const mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
  const mockMerchantAccountService = new MockMerchantAccountService();
  const mockPublisherAccountService = new MockPublisherAccountService();
  const mockCampaignService = new MockCampaignService();
  const mockSiteService = new MockSiteService();
  const mockReportService = new MockReportService();
  const mockCategoryService = new MockCategoryService();
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockItemValuesPipe = new MockItemValuesPipe();
  const mockPublisherAgencyService = new MockPublisherAgencyService();
  const mockCountryService = new MockCountryService();
  const mockEmailService = new MockEmailService();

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
            { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
            { provide: PublisherAgencyService, useValue: mockPublisherAgencyService },
            { provide: CountryService, useValue: mockCountryService },
            { provide: EmailService, useValue: mockEmailService },
            ]
    });
  });

    beforeEach( inject( [ DateRangePickerService, MomentService, LocalizationService,
            FileService, CheckboxFilterPipe,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService, CategoryService, CheckboxService, ItemValuesPipe, CountryService, EmailService ],
        ( dateRangePickerService: DateRangePickerService, momentService: MomentService, localizationService: LocalizationService,
          fileService: FileService, checkboxFilterPipe: CheckboxFilterPipe,
          merchantAccountService: MerchantAccountService, publisherAccountService: PublisherAccountService,
          campaignService: CampaignService, siteService: SiteService, reportService: ReportService,
          googleChartsService: GoogleChartsService, categoryService: CategoryService, checkboxService: CheckboxService,
          itemValuesPipe: ItemValuesPipe, publisherAgencyService: PublisherAgencyService,
          countryService: CountryService,
          emailService: EmailService) => {
          underTest = new SiteReportComponent( dateRangePickerService, momentService, localizationService, fileService, checkboxFilterPipe, merchantAccountService, publisherAccountService, campaignService,
              siteService, reportService, googleChartsService, categoryService, checkboxService, publisherAgencyService, itemValuesPipe, countryService, emailService );
      } ) );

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
      expect( fromDate ).toBe( underTest.conditions.fromDate );
      expect( toDate ).toBe( underTest.conditions.toDate );

      expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
      expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
      expect( mockMomentService.getDateToday ).toHaveBeenCalled();
  });

  it('Method ngOnInit SHOULD set report items WHEN called', () => {
      // given
      const checkboxes = [new Checkbox('a', true)];
      const fromDate = '2018-01-01';
      const toDate = '2018-01-31';
      const days = 365;
      underTest.conditions = new SiteReportConditions( fromDate, toDate );
      spyOn( underTest, 'getCountriesAndSetDefaultSelectedCountryCode' ).and.stub();
      spyOn( underTest, 'initConditions' ).and.stub();
      spyOn( underTest, 'initDateRangePicker' ).and.stub();
      spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( checkboxes );
      spyOn( underTest, 'loadNonEmptySiteTypes' ).and.stub();
      spyOn( underTest, 'loadCategories' ).and.stub();
      spyOn( underTest, 'loadCampaignTypes' ).and.stub();
      spyOn( underTest, 'loadCampaignStatuses' ).and.stub();
      spyOn( underTest, 'loadPublisherAgency' ).and.stub();

      // when
      underTest.ngOnInit();

      // then
      expect( underTest.getCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
      expect( underTest.initConditions ).toHaveBeenCalled();
      expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, days );
      expect( underTest.loadNonEmptySiteTypes ).toHaveBeenCalled();
      expect( underTest.loadCategories ).toHaveBeenCalled();
      expect( underTest.loadCampaignTypes ).toHaveBeenCalled();
      expect( underTest.loadCampaignStatuses ).toHaveBeenCalled();
      expect( mockCheckboxService.initCheckboxes ).toHaveBeenCalledTimes( 1 );
      expect( underTest.conversionStatuses ).toEqual( checkboxes );
      expect( underTest.loadPublisherAgency ).toHaveBeenCalled();
      expect( underTest.selectedPublisherAgency).toEqual( notSelectedItem );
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

  it('Method showReport SHOULD set correct publisher site data WHEN no error occurred and periodBase is conversionDate', () => {
      // given
      const conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      underTest.conditions.selectedStatuses = [new Checkbox( 'APPROVED', true )];
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const siteReport: SiteReport = new SiteReport();
      const reportItems: SiteReportItem[] = [new SiteReportItem(), new SiteReportItem()];
      const summary: SiteReportItem = new SiteReportItem();
      const currencyCode = 'IDR';
      const zoneId = 'Asia/Jakarta';
      spyOn( underTest, 'concatenatePublisherName').and.stub();
      siteReport.reportItems = reportItems;
      siteReport.summary = summary;
      siteReport.currency = currencyCode;
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( of( siteReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      // when
      underTest.showReport();

      // then
      expect( underTest.tableColumnNames ).toEqual( reportHeaderByConversionDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.currencyCode ).toEqual( currencyCode );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.conditions.selectedStatuses );
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.isFailed ).toBe( false );
  });

  it('Method showReport SHOULD set correct publisher site data WHEN no error occured and periodBase is confirmationDate', () => {
      // given
      const conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
      conditions.selectedPeriodBase = periodBase.confirmationDate;
      underTest.conditions = conditions;
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      underTest.conditions.selectedStatuses = [new Checkbox( 'APPROVED', true )];
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const siteReport: SiteReport = new SiteReport();
      const reportItems: SiteReportItem[] = [new SiteReportItem(), new SiteReportItem()];
      const summary: SiteReportItem = new SiteReportItem();
      const currencyCode = 'SGD';
      const zoneId = 'Asia/Singapore';
      spyOn( underTest, 'concatenatePublisherName').and.stub();
      siteReport.reportItems = reportItems;
      siteReport.summary = summary;
      siteReport.currency = currencyCode;
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( of( siteReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      // when
      underTest.showReport();

      // then
      expect( underTest.tableColumnNames ).toEqual( reportHeaderByConfirmationDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.currencyCode ).toEqual( currencyCode );
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.isFailed ).toBe( false );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
      // given
      const conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
      const zoneId = 'Asia/Jakarta';
      underTest.conditions = conditions;
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      conditions.selectedStatuses = [new Checkbox( 'APPROVED', true )];
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const error = new Error();
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( throwError( error ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      
      // when   
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( error );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 404', () => {
      // given
      const conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
      const zoneId = 'Asia/Jakarta';
      underTest.conditions = conditions;
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      conditions.selectedStatuses = [new Checkbox( 'APPROVED', true )];
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const response = new Response( new ResponseOptions() );
      response.status = 404;
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( throwError( response ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 500', () => {
      // given
      const conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
      const zoneId = 'Asia/Jakarta';
      underTest.conditions = conditions;
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      conditions.selectedStatuses = [new Checkbox( 'APPROVED', true )];
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const response = new Response( new ResponseOptions() );
      response.status = 500;
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( throwError( response ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'processError' ).and.callThrough();

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
  });

  it('Method exportReportToCSV SHOULD call exportTableToCSV WHEN called', () => {
      // give
      underTest.conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
      underTest.reportItems = [ new SiteReportItem(), new SiteReportItem() ];
      underTest.summary = new SiteReportItem();
      const siteReportItemsAndSummary: SiteReportItem[] = [ new SiteReportItem(), new SiteReportItem(), underTest.summary ];
      const tableColumnNames = [];
      underTest.tableColumnNames = tableColumnNames;
      spyOn( underTest, 'exportTableToCSV' ).and.stub();
      spyOn( mockLocalizationService, 'localize' ).and.returnValue( 'TOTAL' );

      // when
      underTest.exportReportToCSV();

      // then
      expect( underTest.exportTableToCSV ).toHaveBeenCalledWith( siteReportItemsAndSummary,
              tableColumnNames, underTest.conditions.fromDate, underTest.conditions.toDate,
          exportFileLocalizationNames.siteReport );
      expect( underTest.summary.siteName ).toBe( 'TOTAL:' );
  });

    it('Method concatenatePublisherName SHOULD set the publisher name correctly WHEN called', () => {
        // give
        const reportItem: SiteReportItem = new SiteReportItem();
        reportItem.publisherLastName = "last";
        reportItem.publisherFirstName = "first";
        underTest.reportItems = [ reportItem ];

        // when
        underTest.concatenatePublisherName();

        // then
        expect(reportItem.publisherName).toBe( 'first last');
    });

    it('Method showReport SHOULD call loadReportItems WHEN it called', () => {
     // given
        const conditions = new SiteReportConditions( '2018-01-01', '2018-01-01' );
        conditions.selectedPeriodBase = periodBase.confirmationDate;
        underTest.conditions = conditions;
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        underTest.conditions.selectedStatuses = [new Checkbox( 'APPROVED', true )];
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const siteReport: SiteReport = new SiteReport();
        const reportItems: SiteReportItem[] = [new SiteReportItem(), new SiteReportItem()];
        const summary: SiteReportItem = new SiteReportItem();
        const currencyCode = 'SGD';
        const zoneId = 'Asia/Singapore';
        spyOn( underTest, 'concatenatePublisherName').and.stub();
        siteReport.reportItems = reportItems;
        siteReport.summary = summary;
        siteReport.currency = currencyCode;
        spyOn( mockReportService, 'getSiteReport' ).and.returnValue( of( siteReport ) );
        spyOn( underTest, 'drawTable' ).and.stub();
        spyOn( underTest, 'resetReportData' ).and.stub();
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'loadReportItems' ).and.stub();
        const campaignReportObservable = mockReportService.getSiteReport( conditions, zoneId );

        // when
        underTest.showReport();

        // then
        expect( underTest.loadReportItems ).toHaveBeenCalledWith( campaignReportObservable, underTest.doNext);
    });

    function setSelectedItems(): void {
        underTest.selectedPublisherNames = [new Item( '', '1' )];
        underTest.selectedSiteNames = [new Item( '', '2' )];
        underTest.selectedSiteTypes = [new Item( '', 'PORTAL' )];
        underTest.selectedSiteCategories = [new Item( '', '3' )];
        underTest.selectedMerchantNames = [new Item( '', '4' )];
        underTest.selectedCampaignNames = [new Item( '', '5' )];
        underTest.campaignTypes = [new Checkbox( 'CPA', true )];
        underTest.selectedCampaignCategories = [new Item( '', 7 )];
        underTest.campaignStatuses = [new Checkbox( 'RUNNING', true )];
    }

    function verifyMockItemValuesPipeTransform(): void {
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedPublisherNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteTypes, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteCategories, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedMerchantNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignCategories, '|' );
    }

    function verifyMockCheckboxFilterPipeTransform(): void {
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.campaignTypes );
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.campaignStatuses );
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.conversionStatuses );
    }
});

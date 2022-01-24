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
    EmailService,
    PermissionService,
    conversionStatus
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { SiteReportComponent } from "../../../../app/istools/report/site-report/site-report.component";
import { PendingForMerchantPaymentConfiguration } from 'src/app/shared/models/campaign-closure/pending-for-merchant-payment-configurations.model';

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

    requestSiteReportForAsyncExport( conditions: SiteReportConditions, zoneId: string ):
        Observable<any> { return null };
};

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison = false ): GoogleTableOptions {
        return null;
    }
};

class MockItemValuesPipe {
    transform(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        }).join( separator );
    }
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
  const mockPermissionService = new MockPermissionService();
  const zoneId = 'Asia/Jakarta';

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
            { provide: PermissionService, useValue: mockPermissionService },
            ]
    });
  });

    beforeEach( inject( [ DateRangePickerService, MomentService, LocalizationService,
            FileService, CheckboxFilterPipe,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService, CategoryService, CheckboxService, ItemValuesPipe, PublisherAgencyService, CountryService, EmailService, PermissionService ],
        ( dateRangePickerService: DateRangePickerService, momentService: MomentService, localizationService: LocalizationService,
          fileService: FileService, checkboxFilterPipe: CheckboxFilterPipe,
          merchantAccountService: MerchantAccountService, publisherAccountService: PublisherAccountService,
          campaignService: CampaignService, siteService: SiteService, reportService: ReportService,
          googleChartsService: GoogleChartsService, categoryService: CategoryService, checkboxService: CheckboxService,
          itemValuesPipe: ItemValuesPipe, publisherAgencyService: PublisherAgencyService,
          countryService: CountryService,
          emailService: EmailService, permissionService: PermissionService) => {
          underTest = new SiteReportComponent( dateRangePickerService, momentService, localizationService, fileService, checkboxFilterPipe, merchantAccountService, publisherAccountService, campaignService,
              siteService, reportService, googleChartsService, categoryService, checkboxService, publisherAgencyService, itemValuesPipe, countryService, emailService, permissionService );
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
      spyOn( underTest, 'getActiveCountriesAndSetDefaultSelectedCountryCode' ).and.stub();
      spyOn( underTest, 'initConditions' ).and.stub();
      spyOn( underTest, 'initDateRangePicker' ).and.stub();
      spyOn( underTest, 'loadNonEmptySiteTypes' ).and.stub();
      spyOn( underTest, 'loadCategories' ).and.stub();
      spyOn( underTest, 'loadCampaignTypes' ).and.stub();
      spyOn( underTest, 'loadCampaignStatuses' ).and.stub();
      spyOn( underTest, 'loadPublisherAgency' ).and.stub();
      spyOn( underTest, 'enablePublisherType' ).and.stub();
      spyOn( underTest, 'initConversionStatuses').and.stub();

      // when
      underTest.ngOnInit();

      // then
      expect( underTest.getActiveCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
      expect( underTest.initConditions ).toHaveBeenCalled();
      expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, days );
      expect( underTest.loadNonEmptySiteTypes ).toHaveBeenCalled();
      expect( underTest.loadCategories ).toHaveBeenCalled();
      expect( underTest.loadCampaignTypes ).toHaveBeenCalled();
      expect( underTest.loadCampaignStatuses ).toHaveBeenCalled();
      expect( underTest.loadPublisherAgency ).toHaveBeenCalled();
      expect( underTest.selectedPublisherAgency).toEqual( notSelectedItem );
      expect( underTest.enablePublisherType ).toHaveBeenCalled();
      expect( underTest.initConversionStatuses ).toHaveBeenCalled();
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

  it('Method showReport SHOULD set correct publisher site data WHEN no error occurred', () => {
      // given
      underTest.conditions = createSiteReportConditions();
      const siteReport: SiteReport = new SiteReport();
      const reportItems: SiteReportItem[] = [new SiteReportItem(), new SiteReportItem()];
      const summary: SiteReportItem = new SiteReportItem();
      const currencyCode = 'IDR';

      spyOn( underTest, 'prepareReportConditions').and.stub();
      spyOn( underTest, 'setTableColumnNames').and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'concatenatePublisherName').and.stub();
      siteReport.reportItems = reportItems;
      siteReport.summary = summary;
      siteReport.currency = currencyCode;
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( of( siteReport ) );

      // when
      underTest.showReport();

      // then
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.prepareReportConditions ).toHaveBeenCalled();
      expect( underTest.setTableColumnNames ).toHaveBeenCalled();
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.currencyCode ).toEqual( currencyCode );
      expect( underTest.concatenatePublisherName ).toHaveBeenCalled();
      expect( underTest.drawTable ).toHaveBeenCalled();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
      // given
      underTest.conditions = createSiteReportConditions();
      const error = new Error();

      spyOn( underTest, 'prepareReportConditions').and.stub();
      spyOn( underTest, 'setTableColumnNames').and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'concatenatePublisherName').and.stub();
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( throwError( error ) );

      // when   
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.prepareReportConditions ).toHaveBeenCalled();
      expect( underTest.setTableColumnNames ).toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( error );
      expect( underTest.concatenatePublisherName ).not.toHaveBeenCalled();
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 404', () => {
      // given
      underTest.conditions = createSiteReportConditions();
      const response = new Response( new ResponseOptions() );
      response.status = 404;

      spyOn( underTest, 'prepareReportConditions').and.stub();
      spyOn( underTest, 'setTableColumnNames').and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'concatenatePublisherName').and.stub();
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( throwError( response ) );

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.prepareReportConditions ).toHaveBeenCalled();
      expect( underTest.setTableColumnNames ).toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
      expect( underTest.concatenatePublisherName ).not.toHaveBeenCalled();
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
  });

  it('Method showReport SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 500', () => {
      // given
      underTest.conditions = createSiteReportConditions();
      const response = new Response( new ResponseOptions() );
      response.status = 500;

      spyOn( underTest, 'prepareReportConditions').and.stub();
      spyOn( underTest, 'setTableColumnNames').and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'concatenatePublisherName').and.stub();
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'processError' ).and.callThrough();
      spyOn( mockReportService, 'getSiteReport' ).and.returnValue( throwError( response ) );

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.prepareReportConditions ).toHaveBeenCalled();
      expect( underTest.setTableColumnNames ).toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
      expect( underTest.concatenatePublisherName ).not.toHaveBeenCalled();
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( mockReportService.getSiteReport ).toHaveBeenCalledWith( underTest.conditions, zoneId );
  });

  it( 'Method prepareReportConditions SHOULD call set condition WHEN it called', () => {
      // given
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      underTest.conditions = createSiteReportConditions();
      underTest.selectedCountryCode = 'MY';
      underTest.selectedPublisherNames = [new Item( '', '1' )];
      underTest.selectedSiteNames = [new Item( '', '2' )];
      underTest.selectedSiteTypes = [new Item( '', 'PORTAL' )];
      underTest.selectedSiteCategories = [new Item( '', '3' )];
      underTest.selectedMerchantNames = [new Item( '', '4' )];
      underTest.selectedCampaignNames = [new Item( '', '5' )];
      underTest.campaignTypes = [new Checkbox( 'CPA', true )];
      underTest.selectedCampaignCategories = [new Item( '', 7 )];
      underTest.campaignStatuses = [new Checkbox( 'RUNNING', true )];
      underTest.conversionStatuses = [new Checkbox( 'APPROVED', true )];

      // when
      underTest.prepareReportConditions();

      // then
      expect( underTest.conditions.selectedCountryCode ).toBe( 'MY' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedPublisherNames, '|' );
      expect( underTest.conditions.selectedPublishers ).toBe( '1' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteNames, '|' );
      expect( underTest.conditions.selectedSites ).toBe( '2' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteTypes, '|' );
      expect( underTest.conditions.selectedSiteTypes ).toBe( 'PORTAL' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteCategories, '|' );
      expect( underTest.conditions.selectedSiteCategories ).toBe( '3' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedMerchantNames, '|' );
      expect( underTest.conditions.selectedMerchants ).toBe( '4' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignNames, '|' );
      expect( underTest.conditions.selectedCampaigns ).toBe( '5' );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.campaignTypes );
      expect( underTest.conditions.selectedCampaignTypes ).toBe( underTest.campaignTypes );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignCategories, '|' );
      expect( underTest.conditions.selectedCampaignCategories ).toBe( '7' );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.campaignStatuses );
      expect( underTest.conditions.selectedCampaignStatuses ).toBe( underTest.campaignStatuses );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.conversionStatuses );
      expect( underTest.conditions.selectedStatuses ).toBe( underTest.conversionStatuses );
  });

  it('Method setTableColumnNames SHOULD set correct table column names WHEN selectedPeriodBase is conversion date', () => {
      // given
      underTest.conditions = createSiteReportConditions();
      underTest.conditions.selectedPeriodBase = periodBase.conversionDate;

      // when
      underTest.setTableColumnNames();

      // then
      expect( underTest.tableColumnNames ).toBe( reportHeaderByConversionDate );
  });

  it('Method setTableColumnNames SHOULD set correct table column names WHEN selectedPeriodBase is confirmation date', () => {
      // given
      underTest.conditions = createSiteReportConditions();
      underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;

      // when
      underTest.setTableColumnNames();

      // then
      expect( underTest.tableColumnNames ).toBe( reportHeaderByConfirmationDate );
  });

  it('Method exportReportToCSV SHOULD call exportTableToCSV WHEN called', () => {
      // give
      underTest.conditions = createSiteReportConditions();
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

    it('Method downloadReport SHOULD call prepareReportConditions and showDownloadConfirmationPopup WHEN it called', () => {
        // given
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
        spyOn( underTest, 'showDownloadConfirmationPopup' ).and.stub();

        // when
        underTest.downloadReport();

        // then
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( underTest.showDownloadConfirmationPopup ).toHaveBeenCalledWith( underTest.conditions );
    });

    it( "Method confirmSiteReportDownloadProcess SHOULD set correct site data and correct popup configuration WHEN isConfirmed is true and no error occurred", () => {
        // given
        const isConfirmed = true;
        const conditions = createSiteReportConditions();
        const result = 'OK';

        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( mockReportService, 'requestSiteReportForAsyncExport' ).and.returnValue( of( result ) );
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();

        // when
        underTest.confirmSiteReportDownloadProcess( isConfirmed );

        // then
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopConfiguration ).toHaveBeenCalled();
        expect( underTest.findZoneId ).toHaveBeenCalled();
        expect( mockReportService.requestSiteReportForAsyncExport ).toHaveBeenCalledWith( conditions, zoneId );
    });

    it( "Method confirmSiteReportDownloadProcess SHOULD show download fail configuration popup WHEN isConfirmed is true and an error occurred", () => {
        // given
        const isConfirmed = true;
        const conditions = createSiteReportConditions();
        const error = new Error();

        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( mockReportService, 'requestSiteReportForAsyncExport' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmSiteReportDownloadProcess( isConfirmed );

        // then
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.setDownloadFailPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.findZoneId ).toHaveBeenCalled();
        expect( mockReportService.requestSiteReportForAsyncExport ).toHaveBeenCalledWith( conditions, zoneId );
    });

    it( "Method confirmSiteReportDownloadProcess SHOULD not call site report method and set false to isLoading and isShowDownloadConfirmationPopup WHEN isConfirmed is false", () => {
        // given
        const isConfirmed = false;
        spyOn( mockReportService, 'requestSiteReportForAsyncExport' ).and.stub();

        // when
        underTest.confirmSiteReportDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( mockReportService.requestSiteReportForAsyncExport ).not.toHaveBeenCalled();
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

    function createSiteReportConditions(): SiteReportConditions {
        const conditions = new SiteReportConditions( '2020/01/18', '2020/01/19' );
        underTest.conditions = conditions;
        return conditions;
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

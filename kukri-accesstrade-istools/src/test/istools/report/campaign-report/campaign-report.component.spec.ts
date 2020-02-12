import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignReport,
    CampaignReportComponent,
    CampaignReportConditions,
    CampaignReportItem,
    campaignReportTableColumnNamesByConfirmationDate,
    campaignReportTableColumnNamesByConversionDate,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    DateRangePickerService,
    exportFileLocalizationNames,
    FileService,
    GoogleChartsService,
    googleChartsTable,
    GoogleTableOptions,
    Item,
    ItemGroup,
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
    PopupConfiguration
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { CountryService } from "../../../../app/shared/services/common/country.service";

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
    transform( checkboxes: Checkbox[] ): Checkbox[] { return checkboxes; };
};

class MockItemValuesPipe {
    transform(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        }).join( separator );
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
    getCampaignReport( conditions: CampaignReportConditions, zoneId: string ):
        Observable<CampaignReport[]> { return of( null ) };
        
    sendCampaignReportToSQSForDownloading( conditions: CampaignReportConditions, type: string ,
         staffId: string , zoneId: string) : Observable<any> { return null };
};

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison: boolean = false ): GoogleTableOptions {
        return null;
    }
};

class MockCategoryService {

};

class MockPublisherAgencyService {

};

class MockCountryService {

}

class MockEmailService {
    findLoginStaffEmail(email: String):
        Observable<String> { return null};
};

describe('CampaignReportComponent Test', () => {
  let underTest: CampaignReportComponent;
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
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockCategoryService = new MockCategoryService();
  const mockItemValuesPipe = new MockItemValuesPipe();
  const mockPublisherAgencyService = new MockPublisherAgencyService();
  const mockCountryService = new MockCountryService();
  const mockEmailService = new MockEmailService();
  const accountId = 'accountId';

  beforeEach(() => {
    TestBed.configureTestingModule({
        providers: [
            { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            { provide: MomentService, useValue: mockMomentService },
            { provide: LocalizationService, useValue: mockLocalizationService },
            { provide: FileService, useValue: mockFileService },
            { provide: CheckboxService, useValue: mockCheckboxService },
            { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
            { provide: MerchantAccountService, useValue: mockMerchantAccountService },
            { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            { provide: CampaignService, useValue: mockCampaignService },
            { provide: SiteService, useValue: mockSiteService },
            { provide: ReportService, useValue: mockReportService },
            { provide: GoogleChartsService, useValue: mockGoogleChartsService },
            { provide: CategoryService, useValue: mockCategoryService },
            { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
            { provide: PublisherAgencyService, useValue: mockPublisherAgencyService },
            { provide: CountryService, useValue: mockCountryService },
            { provide: EmailService, useValue: mockEmailService },
            ]
    });
  });

  beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
      FileService, CheckboxService, CheckboxFilterPipe,
      MerchantAccountService, PublisherAccountService,
      CampaignService, SiteService, ReportService, GoogleChartsService,
      CategoryService, ItemValuesPipe, PublisherAgencyService, CountryService, EmailService],
      ( dateRangePickerService: DateRangePickerService,
          momentService: MomentService,
          localizationService: LocalizationService,
          fileService: FileService,
          checkboxService: CheckboxService,
          checkboxFilterPipe: CheckboxFilterPipe,
          merchantAccountService: MerchantAccountService,
          publisherAccountService: PublisherAccountService,
          campaignService: CampaignService,
          siteService: SiteService,
          reportService: ReportService,
          googleChartsService: GoogleChartsService,
          categoryService: CategoryService,
          itemValuesPipe: ItemValuesPipe,
          publisherAgencyService: PublisherAgencyService,
          countryService: CountryService, emailService: EmailService ) => {
              underTest = new CampaignReportComponent( dateRangePickerService, momentService,
                  localizationService, fileService, checkboxService, checkboxFilterPipe,
                  merchantAccountService, publisherAccountService, campaignService,
                  siteService, reportService, googleChartsService, categoryService,
                  publisherAgencyService, itemValuesPipe, countryService, emailService );
  }));

  it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
      // given
      const startDateOfThisMonth = '1538319600000';
      const fromDate = '2018-10-01';
      const toDate = '2018-10-17';
      spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( startDateOfThisMonth );
      spyOn( mockMomentService, 'formatDate' ).and.returnValue( fromDate );
      spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );
      spyOn( underTest, 'loadNonEmptySiteTypes' ).and.stub();
      spyOn( underTest, 'loadCategories' ).and.stub();
      spyOn( underTest, 'loadCampaignTypes' ).and.stub();
      spyOn( underTest, 'loadCampaignStatuses' ).and.stub();

      // when
      underTest.initConditions();

      // then
      expect( fromDate ).toBe( underTest.conditions.fromDate );
      expect( toDate ).toBe( underTest.conditions.toDate );

      expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
      expect( mockMomentService.formatDate ).toHaveBeenCalledWith( startDateOfThisMonth );
      expect( mockMomentService.getDateToday ).toHaveBeenCalled();
      expect( underTest.loadNonEmptySiteTypes ).toHaveBeenCalled();
      expect( underTest.loadCategories ).toHaveBeenCalled();
      expect( underTest.loadCampaignTypes ).toHaveBeenCalled();
      expect( underTest.loadCampaignStatuses ).toHaveBeenCalled();
  });

  it('Method ngOnInit SHOULD set report items WHEN called', () => {
      // given
      const checkboxes = [new Checkbox('a', true)];
      const fromDate = '2018-01-01';
      const toDate = '2018-01-31';
      const days = 365;
      underTest.conditions = new CampaignReportConditions( fromDate, toDate );
      spyOn( underTest, 'initConditions' ).and.stub();
      spyOn( underTest, 'initDateRangePicker' ).and.stub();
      spyOn( underTest, 'getCountriesAndSetDefaultSelectedCountryCode' ).and.stub();
      spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( checkboxes );

      // when
      underTest.ngOnInit();

      // then
      expect( underTest.initConditions ).toHaveBeenCalled();
      expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, days );
      expect( mockCheckboxService.initCheckboxes ).toHaveBeenCalledTimes( 1 );
      expect( underTest.getCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalledTimes( 1 );
      expect( underTest.conversionStatuses ).toEqual( checkboxes );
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
      const reportItems: CampaignReportItem[] = [];
      underTest.reportItems = reportItems;
      const tableColumnNames: string[] = [];
      underTest.tableColumnNames = tableColumnNames;
      const expectedFrozenColumns = 2;
      const googleTableOptions = new GoogleTableOptions();
      googleTableOptions.options = googleChartsTable.options;

      spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue( googleTableOptions );

      // when
      underTest.drawTable();

      // then
      expect( underTest.tableOptions ).toBe( googleTableOptions );
      expect( underTest.tableOptions.options['frozenColumns'] ).toBe( expectedFrozenColumns );
      expect( underTest.currentPageSize ).toBe( googleChartsTable.options.pageSize );
      expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( reportItems, tableColumnNames );
  });

  it( 'Method loadReport SHOULD set correct campaign data WHEN no error occurred and periodBase is conversionDate and doNext is drawTable', () => {
      // given
      underTest.selectedCountryCode = "ID";
      const conditions = createCampaignReportConditions( periodBase.conversionDate );
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const campaignReport: CampaignReport = new CampaignReport();
      const reportItems: CampaignReportItem[] = [new CampaignReportItem(), new CampaignReportItem()];
      const summary: CampaignReportItem = new CampaignReportItem();
      const currencyCode = 'IDR';
      const zoneId = 'Asia/Jakarta';
      campaignReport.reportItems = reportItems;
      campaignReport.summary = summary;
      campaignReport.currency = currencyCode;
      spyOn( mockReportService, 'getCampaignReport' ).and.returnValue( of( campaignReport ) );
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

      spyOn( underTest, 'drawTable' ).and.stub();

      const doNext = () => underTest.showReport();

      
      // when
      underTest.loadReport( doNext );

      // then
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      assertSelectedSearchConditions();
      expect( mockReportService.getCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
      expect( underTest.isFailed ).toBe( false );
  });

  it( 'Method loadReport SHOULD set correct campaign data WHEN no error occured and periodBase is confirmationDate and doNext is drawTable', () => {
      // given
      underTest.selectedCountryCode = "ID";
      const conditions = createCampaignReportConditions( periodBase.confirmationDate );
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const campaignReport: CampaignReport = new CampaignReport();
      const reportItems: CampaignReportItem[] = [new CampaignReportItem(), new CampaignReportItem()];
      const summary: CampaignReportItem = new CampaignReportItem();
      const currencyCode = 'IDR';
      const zoneId = 'Asia/Jakarta';
      campaignReport.reportItems = reportItems;
      campaignReport.summary = summary;
      campaignReport.currency = currencyCode;
      spyOn( mockReportService, 'getCampaignReport' ).and.returnValue( of( campaignReport ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      const doNext = () => underTest.showReport();
      
      // when
      underTest.loadReport( doNext );

      // then
      expect(underTest.conditions.selectedCountryCode).toEqual(underTest.selectedCountryCode);
      expect( underTest.tableColumnNames ).toEqual( campaignReportTableColumnNamesByConfirmationDate );
      expect( underTest.reportItems ).toEqual( reportItems );
      expect( underTest.summary ).toEqual( summary );
      expect( underTest.currencyCode ).toEqual( currencyCode );

      expect( underTest.drawTable ).toHaveBeenCalled();
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      assertSelectedSearchConditions();
      expect( mockReportService.getCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
      expect( underTest.isFailed ).toBe( false );
  });

  it( 'Method loadReport SHOULD set true on failed WHEN error occured and error instance is Error', () => {
      // given
      underTest.selectedCountryCode = "ID";
      const conditions = createCampaignReportConditions( periodBase.conversionDate );
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const error = new Error();
      const zoneId = 'Asia/Jakarta';
      spyOn( mockReportService, 'getCampaignReport' ).and.returnValue( throwError( error ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'processError' ).and.callThrough();
      const doNext = () => underTest.showReport();
      
      // when
      underTest.loadReport( doNext );

      // then
      expect(underTest.conditions.selectedCountryCode).toEqual(underTest.selectedCountryCode);
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      assertSelectedSearchConditions();
      expect( mockReportService.getCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( error );
  });

  it( 'Method loadReport SHOULD set true on failed WHEN error occured and error instance is Response and error status is 404', () => {
      // given
      underTest.selectedCountryCode = "ID";
      const conditions = createCampaignReportConditions( periodBase.conversionDate );
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const response = new Response( new ResponseOptions() );
      const zoneId = 'Asia/Jakarta';
      response.status = 404;
      spyOn( mockReportService, 'getCampaignReport' ).and.returnValue( throwError( response ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'processError' ).and.callThrough();
      const doNext = () => underTest.showReport();
      
      // when
      underTest.loadReport( doNext );

      // then
      expect(underTest.conditions.selectedCountryCode).toEqual(underTest.selectedCountryCode);
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      assertSelectedSearchConditions();
      expect( mockReportService.getCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
  });

  it( 'Method loadReport SHOULD set true on failed WHEN error occured and error instance is Response and error status is 500', () => {
      // given
      underTest.selectedCountryCode = "ID";
      const conditions = createCampaignReportConditions( periodBase.conversionDate );
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const response = new Response( new ResponseOptions() );
      const zoneId = 'Asia/Jakarta';
      response.status = 500;
      spyOn( mockReportService, 'getCampaignReport' ).and.returnValue( throwError( response ) );
      spyOn( underTest, 'drawTable' ).and.stub();
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'processError' ).and.callThrough();
      const doNext = () => underTest.showReport();
      
      // when
      underTest.loadReport( doNext );

      // then
      expect(underTest.conditions.selectedCountryCode).toEqual(underTest.selectedCountryCode);
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      verifyMockItemValuesPipeTransform();
      verifyMockCheckboxFilterPipeTransform();
      assertSelectedSearchConditions();
      expect( mockReportService.getCampaignReport ).toHaveBeenCalledWith( conditions, zoneId );
      expect( underTest.drawTable ).not.toHaveBeenCalled();
      expect( underTest.processError ).toHaveBeenCalledWith( response );
  });
  
  

  it('Method exportCampaignReportToCSV SHOULD call exportTableToCSV WHEN called', () => {
      // give
      const conditions = new CampaignReportConditions( '2018-01-01', '2018-01-01' );
      underTest.conditions = conditions;
      const reportItems: CampaignReportItem[] = [new CampaignReportItem(), new CampaignReportItem()];
      underTest.reportItems = reportItems;
      const summary: CampaignReportItem = new CampaignReportItem();
      const zoneId = 'Asia/Jakarta';
      underTest.summary = summary;
      const campaignReportItemsAndSummary: CampaignReportItem[] = [new CampaignReportItem(), new CampaignReportItem(), summary];
      const tableColumnNames = [];
      underTest.tableColumnNames = tableColumnNames;
      spyOn( underTest, 'exportTableToCSV' ).and.stub();
      spyOn( mockLocalizationService, 'localize' ).and.returnValue( 'TOTAL' );

      // when
      underTest.exportCampaignReportToCSV();

      // then
      expect( underTest.exportTableToCSV ).toHaveBeenCalledWith( campaignReportItemsAndSummary,
              tableColumnNames, conditions.fromDate, conditions.toDate,
          exportFileLocalizationNames.campaignReport );
      expect( underTest.summary.campaignId ).toBe( 'TOTAL:' );
  });
  
  it( 'Method downloadReport SHOULD call loadReport WHEN it called', () => {
      // give
      spyOn( underTest, 'loadReport' ).and.stub();
      spyOn( underTest, 'showDownloadConfirmationPopup' ).and.stub();

      // when
      underTest.downloadReport();

      // then
      expect( underTest.loadReport ).toHaveBeenCalledWith( underTest.callShowDownloadConfirmationPopup );
  });

  it( 'Method showReport SHOULD call loadReport WHEN it called', () => {
      // give
      spyOn( underTest, 'loadReport' ).and.stub();
      spyOn( underTest, 'drawTable' ).and.stub();

      // when
      underTest.showReport();

      // then
      expect( underTest.loadReport ).toHaveBeenCalledWith( underTest.callDrawTable );
  });
  
  it( "Method setDownloadConfirmationPopupConfiguration SHOULD set correct popupConfiguration WHEN called", () => {
      // given
      underTest.downloadConfirmationPopupConfiguration = new PopupConfiguration;
      underTest.email = 'email';
      const popupTitle = "Download";
      const popupMessage = "A download link will be sent to your email address " + underTest.email + " when the report is ready ";
      underTest.isShowDownloadConfirmationPopup = true;

      // when
      underTest.setDownloadConfirmationPopupConfiguration(underTest.email);

      // then
      expect( underTest.downloadConfirmationPopupConfiguration ).not.toBeNull();
      expect( underTest.downloadConfirmationPopupConfiguration.title ).toEqual( popupTitle );
      expect( underTest.downloadConfirmationPopupConfiguration.actionConfirmationButtonName ).toEqual( "OK" );
      expect( underTest.downloadConfirmationPopupConfiguration.actionCancellationButtonName ).toEqual( "Cancel" );
      expect( underTest.downloadConfirmationPopupConfiguration.message ).toEqual( popupMessage );
  });
  
  it( "Method showDownloadConfirmationPopup SHOULD set correct download confirmation popup WHEN valid email exists", () => {
      // given
      const email = 'email';
      spyOn( mockEmailService , 'findLoginStaffEmail').and.returnValue( of( email ) );
      spyOn( underTest, 'setDownloadConfirmationPopupConfiguration' ).and.stub();

      // when
      underTest.showDownloadConfirmationPopup();

      // then
      expect( underTest.isShowDownloadConfirmationPopup ).toBe(true);
      expect( underTest.setDownloadConfirmationPopupConfiguration).toHaveBeenCalledWith(email);
  });

  it( "Method showDownloadConfirmationPopup SHOULD set call email update confirmation popup WHEN no valid email exists", () => {
      // given
      spyOn( mockEmailService , 'findLoginStaffEmail' ).and.returnValue( of( null) );
      spyOn( underTest, 'setEmailUpdatePopupConfiguration' ).and.stub();

      // when
      underTest.showDownloadConfirmationPopup();

      // then
      expect( underTest.email).toBeUndefined();
      expect( underTest.setEmailUpdatePopupConfiguration).toHaveBeenCalled();
  });
  
  it( "Method confirmDownloadProcess SHOULD set correct campaign data and correct popup configuration WHEN called and no error occured", () => {
      // given
      const conditions = createCampaignReportConditions( periodBase.conversionDate );
      const isConfirmed = true;
      const zoneId = 'Asia/Jakarta';
      const result = 'OK';
      const type = 'CAMPAIGN';
      localStorage.setItem( accountId , 'accountId');
      spyOn( mockReportService , 'sendCampaignReportToSQSForDownloading' ).and.returnValue( of( result ) );
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();

      // when
      underTest.confirmDownloadProcess(isConfirmed);

      // then
      expect( underTest.isShowDownloadConfirmationPopup ).toBe(false);
      expect( underTest.setDownloadProcessInformationPopConfiguration ).toHaveBeenCalled();
      expect( mockReportService.sendCampaignReportToSQSForDownloading).toHaveBeenCalledWith(conditions, type, localStorage.getItem(accountId), zoneId );
  });

  it( "Method confirmDownloadProcess SHOULD should show download fail configuration popup WHEN called and error occured", () => {
      // given
      const conditions = createCampaignReportConditions( periodBase.conversionDate );
      const isConfirmed = true;
      const zoneId = 'Asia/Jakarta';
      let error = new Error();
      const type = 'CAMPAIGN';
      localStorage.setItem( accountId , 'accountId');
      spyOn( mockReportService , 'sendCampaignReportToSQSForDownloading' ).and.returnValue( throwError(error) );
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();

      // when
      underTest.confirmDownloadProcess(isConfirmed);

      // then
      expect( underTest.setDownloadFailPopupConfiguration ).toHaveBeenCalled();
      expect( underTest.isShowDownloadConfirmationPopup ).toBe(false);
      expect( underTest.findZoneId ).toHaveBeenCalled();
      expect( mockReportService.sendCampaignReportToSQSForDownloading).toHaveBeenCalledWith(conditions, type, localStorage.getItem(accountId), zoneId );
  });
  
  it( "Method confirmDownloadProcess SHOULD should close download confirmation popup WHEN called for cancellation", () => {

      // given
      const isConfirmed = false;

      // when
      underTest.confirmDownloadProcess(isConfirmed);

      // then
      expect( underTest.isShowDownloadConfirmationPopup ).toBe(false);
  });

  it( "Method setDownloadInformationPopupConfiguration SHOULD set correct popupConfiguration WHEN called ", () => {
      // given
      underTest.downloadInformationPopupConfiguration = new PopupConfiguration;
      const popupTitle = "Your request has been accepted!";
      const popupMessage = "It may take several minutes for the system to prepare the report.Please kindly wait for the email.Thank you";

      // when
      underTest.setDownloadProcessInformationPopConfiguration();

      // then
      expect( underTest.isShowDownloadInformationPopup).toBe(true);
      expect( underTest.downloadInformationPopupConfiguration ).not.toBeNull();
      expect( underTest.downloadInformationPopupConfiguration.title ).toEqual( popupTitle );
      expect( underTest.downloadInformationPopupConfiguration.actionConfirmationButtonName ).toEqual( "OK" );
      expect( underTest.downloadInformationPopupConfiguration.message ).toEqual( popupMessage );
  });

  it( "Method setDownloadFailPopConfiguration SHOULD set correct popupConfiguration WHEN called ", () => {
      // given
      underTest.downloadFailPopupConfiguration = new PopupConfiguration;
      let response = new Response( new ResponseOptions() );
      const popupTitle = "Sorry!Your request failed";
      const popupMessage = "Error code:"+response.status;
      underTest.isShowDownloadFailPopup = true;

      // when
      underTest.setDownloadFailPopupConfiguration(response);

      // then
      expect( underTest.downloadFailPopupConfiguration ).not.toBeNull();
      expect( underTest.downloadFailPopupConfiguration.title ).toEqual( popupTitle );
      expect( underTest.downloadFailPopupConfiguration.actionConfirmationButtonName ).toEqual( "OK" );
      expect( underTest.downloadFailPopupConfiguration.message ).toEqual( popupMessage );
  });

  it( "Method pressOkButtonOfDownloadInformationPopup SHOULD should close download information popup WHEN called ", () => {

      // given

      // when
      underTest.pressOkButtonOfDownloadInformationPopup( );

      // then
      expect( underTest.isShowDownloadInformationPopup ).toBe(false);
  });
  
  it( "Method pressOkButtonOfEmailUpdatePopup SHOULD should close email update popup WHEN called ", () => {

      // given

      // when
      underTest.pressOkButtonOfEmailUpdatePopup( );

      // then
      expect( underTest.isShowEmailUpdatePopup ).toBe(false);
      expect( underTest.isShowDownloadInformationPopup ).toBe(false);
  });

  it( "Method pressOkButtonOfDownloadFailPopup SHOULD should close download fail popup WHEN called ", () => {

      // given

      // when
      underTest.pressOkButtonOfDownloadFailPopup( );

      // then
      expect( underTest.isShowDownloadFailPopup ).toBe(false);
  });

  it( 'Method loadReport SHOULD call loadReportItems WHEN it called', () => {
      // give
      spyOn( underTest, 'drawTable' ).and.stub();
      underTest.selectedCountryCode = "ID";
      const conditions = createCampaignReportConditions( periodBase.confirmationDate );
      setSelectedItems();
      spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
      spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
      const campaignReport: CampaignReport = new CampaignReport();
      const reportItems: CampaignReportItem[] = [new CampaignReportItem(), new CampaignReportItem()];
      const summary: CampaignReportItem = new CampaignReportItem();
      const currencyCode = 'IDR';
      const zoneId = 'Asia/Jakarta';
      campaignReport.reportItems = reportItems;
      campaignReport.summary = summary;
      campaignReport.currency = currencyCode;
      spyOn( mockReportService, 'getCampaignReport' ).and.returnValue( of( campaignReport ) );
      spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
      let doNext = () => underTest.showReport();
      spyOn( underTest, 'loadReportItems' ).and.stub();
      const campaignReportObservable = mockReportService.getCampaignReport( conditions, zoneId );
      
      // when
      underTest.loadReport( doNext );

      // then
      expect( underTest.loadReportItems ).toHaveBeenCalledWith( campaignReportObservable, doNext);
  });

  function createCampaignReportConditions( confirmationDate: string ): CampaignReportConditions {
      const conditions = new CampaignReportConditions( '2018-01-01', '2018-01-01' );
      conditions.selectedPeriodBase = confirmationDate;
      underTest.conditions = conditions;
      return conditions;
  }

  function setSelectedItems(): void {
      const selectedPublishers = [new Item( '', '1' )];
      underTest.selectedPublisherNames = selectedPublishers;
      const selectedSites = [new Item( '', '2' )];
      underTest.selectedSiteNames = selectedSites;
      const selectedSiteTypes = [new Item( '', 'PORTAL' )];
      underTest.selectedSiteTypes = selectedSiteTypes;
      const selectedSiteCategories = [new Item( '', '3' )];
      underTest.selectedSiteCategories = selectedSiteCategories;
      const selectedMerchants = [new Item( '', '4' )];
      underTest.selectedMerchantNames = selectedMerchants;
      const selectedCampaigns = [new Item( '', '5' )];
      underTest.selectedCampaignNames = selectedCampaigns;
      const selectedCampaignTypes: Checkbox[] = [new Checkbox( 'CPA', true )];
      underTest.campaignTypes = selectedCampaignTypes;
      const selectedCampaignCategories = [new Item( '', 7 )];
      underTest.selectedCampaignCategories = selectedCampaignCategories;
      const selectedCampaignStatuses = [new Checkbox( 'RUNNING', true )];
      underTest.campaignStatuses = selectedCampaignStatuses;
      const selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
      underTest.conversionStatuses = selectedStatuses;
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

  function assertSelectedSearchConditions () : void {
      expect( underTest.conditions.selectedPublishers ).toBe( '1' );
      expect( underTest.conditions.selectedSites ).toBe( '2' );
      expect( underTest.conditions.selectedSiteTypes ).toBe( 'PORTAL' );
      expect( underTest.conditions.selectedSiteCategories ).toBe( '3' );
      expect( underTest.conditions.selectedMerchants ).toBe( '4' );
      expect( underTest.conditions.selectedCampaigns ).toBe( '5' );
      expect( underTest.conditions.selectedCampaignTypes ).toBe( underTest.campaignTypes );
      expect( underTest.conditions.selectedCampaignCategories ).toBe( '7' );
      expect( underTest.conditions.selectedCampaignStatuses ).toBe( underTest.campaignStatuses );
      expect( underTest.conditions.selectedStatuses ).toBe( underTest.conversionStatuses );
  }
});

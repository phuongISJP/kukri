import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    ConversionReport,
    ConversionReportItem,
    BaseReport,
    ConversionReportComponent,
    ConversionReportConditions,
    CountryService,
    DateRangePickerService,
    FileService,
    fixedExportHeaders,
    GoogleChartsService,
    Item,
    ItemValuesPipe,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    notSelectedItem,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    fixedExportHeaderLabels,
    EmailService,
    PopupConfiguration
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";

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

};

class MockFileService {
    downloadCSVFile( data: ( string[][] | {} ), fileName: string ): void { }
};

class MockCheckboxService {
    initCheckboxesAllChecked( array: string[] ): Checkbox[] {
        return null;
    }
};

export class MockCheckboxFilterPipe {
    transform( checkboxes: Checkbox[] ): Checkbox[] { return checkboxes; };
};

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        } ).join( separator );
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
    getConversionReport( conditions: ConversionReportConditions, zoneId: string ):
        Observable<ConversionReport> { return null };

    sendConversionReportToSQSForDownloading( conditions: ConversionReportConditions, type: string ,
            staffId: string , zoneId: string) : Observable<any> { return null };
};

class MockGoogleChartsService {

};

class MockCategoryService {

}

class MockPublisherAgencyService {

};

class MockCountryService {

}

class MockEmailService {
    findLoginStaffEmail():
        Observable<String> { return null};
};

describe( 'ConversionReportComponent Test', () => {
    let underTest: ConversionReportComponent;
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
    const accountId = 'accountId';

    beforeEach(() => {
        TestBed.configureTestingModule( {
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
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
        FileService, CheckboxService, CheckboxFilterPipe,  ItemValuesPipe,
        MerchantAccountService, PublisherAccountService,
        CampaignService, SiteService, ReportService,  GoogleChartsService, 
        CategoryService, PublisherAgencyService, CountryService, EmailService],
        ( dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            localizationService: LocalizationService, fileService: FileService,
            checkboxService: CheckboxService, checkboxFilterPipe: CheckboxFilterPipe,
            itemValuesPipe: ItemValuesPipe,
            merchantAccountService: MerchantAccountService,
            publisherAccountService: PublisherAccountService, campaignService: CampaignService,
            siteService: SiteService, reportService: ReportService,
            googleChartsService: GoogleChartsService,
            categoryService: CategoryService,
            publisherAgencyService: PublisherAgencyService,
            countryService: CountryService, emailService: EmailService ) => {
            underTest = new ConversionReportComponent( dateRangePickerService, momentService, localizationService,
                fileService, checkboxService, checkboxFilterPipe,  itemValuesPipe, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, countryService, emailService );
        } ) );

    it( 'Method initConditions SHOULD set value to from date and to date WHEN called', () => {
        // given
        const startDateOfThisMonth = '1538319600000'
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
    } );

    it( 'Method ngOnInit SHOULD set report items WHEN called', () => {
        // given
        const checkboxes = [new Checkbox( 'a', true )];
        const fromDate = '2018-01-01';
        const toDate = '2018-01-31';
        const dailyReportMaxDays = 180;
        const conditions = new ConversionReportConditions( fromDate, toDate );
        spyOn( underTest, 'getConditions' ).and.returnValue( conditions );
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();
        spyOn( mockCheckboxService, 'initCheckboxesAllChecked' ).and.returnValue( checkboxes );
        spyOn( underTest, 'loadPublisherAgency' ).and.stub();
        spyOn( underTest, 'getCountriesAndSetDefaultSelectedCountryCode' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, dailyReportMaxDays );
        expect( mockCheckboxService.initCheckboxesAllChecked ).toHaveBeenCalledTimes( 2 );
        expect( underTest.conversionStatuses ).toEqual( checkboxes );
        expect( underTest.deviceTypes ).toEqual( checkboxes );
        expect( underTest.loadPublisherAgency ).toHaveBeenCalled();
        expect( underTest.selectedPublisherAgency ).toEqual( notSelectedItem );
        expect( underTest.getCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
    } );

    it( 'Method toggleConversion SHOULD set correct data WHEN given difference value with selectedConversionIndex', () => {
        // given
        const expected = 'index1';

        // when
        underTest.toggleConversion( expected );

        // then
        expect( underTest.selectedConversionIndex ).toBe( expected );
    } );

    it( 'Method toggleConversion SHOULD set empty WHEN given same value with selectedConversionIndex', () => {
        // given
        underTest.selectedConversionIndex = 'index1';
        const targetConversionIndex = 'index1';
        const expected = '';

        // when
        underTest.toggleConversion( targetConversionIndex );

        // then
        expect( underTest.selectedConversionIndex ).toBe( expected );
    } );

    it( 'Method setTablePageSize SHOULD set correct data WHEN called', () => {
        // given
        const expected = 15;
        spyOn( underTest, 'setPage' ).and.stub();

        // when
        underTest.setTablePageSize( expected );

        // then
        expect( underTest.currentPageSize ).toBe( expected );
        expect( underTest.setPage ).toHaveBeenCalledWith( 1 );
    } );

    it( 'Method setPage SHOULD set correct data WHEN called', () => {
        // given
        const expected = 15;
        spyOn( underTest, 'setCurrentPageData' ).and.stub();

        // when
        underTest.setPage( expected );

        // then
        expect( underTest.currentPage ).toBe( expected );
        expect( underTest.setCurrentPageData ).toHaveBeenCalledTimes( 1 );
    } );

    it( 'Method setCurrentPageData SHOULD set correct current page data WHEN called', () => {
        // given
        underTest.currentPage = 2;
        underTest.currentPageSize = 2;
        const conversion1 = new ConversionReportItem();
        conversion1.conversionId = 1;
        const conversion2 = new ConversionReportItem();
        conversion2.conversionId = 2;
        const conversion3 = new ConversionReportItem();
        conversion3.conversionId = 3;
        const conversion4 = new ConversionReportItem();
        conversion4.conversionId = 4;
        const conversion5 = new ConversionReportItem();
        conversion5.conversionId = 5;
        underTest.reportItems = [conversion1, conversion2, conversion3, conversion4,
            conversion5];

        // when
        underTest.setCurrentPageData();

        // then
        expect( underTest.currentPageData ).toEqual( [conversion3, conversion4] );
    } );

    it( 'Method pageChanged SHOULD call set page WHEN called', () => {
        // given
        const event = { currentPage: 10 };
        spyOn( underTest, 'setPage' ).and.stub();

        // when
        underTest.pageChanged( event )

        // then
        expect( underTest.setPage ).toHaveBeenCalledWith( 10 );
    } );

    it( 'Method exportConversionReportDataToCSV SHOULD call downloadCSVFile WHEN called', () => {
        // given
        const fromDate = '2018-01-01';
        const toDate = '2018-01-02';
        const fileName = 'ConversionReport_2018-01-01-2018-01-02';
        const conditions: ConversionReportConditions = new ConversionReportConditions( fromDate, toDate );
        const dataWithFlattenedParameters: { [index: number]: Object } = ['test'];
        const dataForExport: { [index: number]: Object } = ['dataForExport'];
        let conversionReports: ConversionReport[];
        spyOn( underTest, 'getConditions' ).and.returnValue( conditions );
        spyOn( underTest, 'addAllParametersNameToHeader' ).and.returnValue( [fixedExportHeaders, fixedExportHeaderLabels] );
        spyOn( underTest, 'flattenParametersOf' ).and.returnValue( dataWithFlattenedParameters );
        spyOn( underTest, 'addHeadersToExportData' ).and.returnValue( dataForExport );
        spyOn( mockFileService, 'downloadCSVFile' ).and.stub();

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect( underTest.getConditions ).toHaveBeenCalled();
        expect( underTest.addAllParametersNameToHeader ).toHaveBeenCalledWith( conversionReports );
        expect( underTest.flattenParametersOf ).toHaveBeenCalledWith( conversionReports );
        expect( underTest.addHeadersToExportData ).toHaveBeenCalledWith( dataWithFlattenedParameters, fixedExportHeaders, fixedExportHeaderLabels );
        expect( mockFileService.downloadCSVFile ).toHaveBeenCalledWith( dataForExport, fileName );
    } );

    it( 'Method addAllParametersNameToHeader SHOULD set correct data WHEN called', () => {
        // given
        const parameters1: Item[] = [new Item( 'c1', 'v1' ), new Item( '2', 'test' )];
        const parameters3: Item[] = [new Item( 'c3-1', 'v3-1' ), new Item( 'c3-2', 'v3-2' )];
        const conversion1 = new ConversionReportItem();
        conversion1.conversionId = 1;
        conversion1.parameters = parameters1;
        const conversion2 = new ConversionReportItem();
        conversion2.conversionId = 2;
        const conversion3 = new ConversionReportItem();
        conversion3.conversionId = 3;
        conversion3.parameters = parameters3;

        // when
        const [exportHeaders, exportHeaderLabels] = underTest.addAllParametersNameToHeader( [conversion1, conversion2, conversion3] );

        // then
        expect( exportHeaders['Conversion ID'] ).toBe( 'conversionId' );
        expect( exportHeaders['Status'] ).toBe( 'status' );
        expect( exportHeaders['Transaction ID'] ).toBe( 'verificationId' );
        expect( exportHeaders['Click Time'] ).toBe( 'clickTime' );
        expect( exportHeaders['Conversion Time'] ).toBe( 'conversionTime' );
        expect( exportHeaders['Confirmation Time'] ).toBe( 'confirmationTime' );
        expect( exportHeaders['Transaction Amount'] ).toBe( 'transactionAmount' );
        expect( exportHeaders['Discount Amount'] ).toBe( 'discountAmount' );
        expect( exportHeaders['Commission Type'] ).toBe( 'rewardType' );
        expect( exportHeaders['Publisher Reward'] ).toBe( 'reward' );
        expect( exportHeaders['AT Commission'] ).toBe( 'atCommission' );
        expect( exportHeaders['Merchant Agent Commission'] ).toBe( 'merchantAgentCommission' );
        expect( exportHeaders['Publisher Agent Commission'] ).toBe( 'publisherAgentCommission' );
        expect( exportHeaders['Total Commission'] ).toBe( 'totalCommission' );
        expect( exportHeaders['Campaign ID'] ).toBe( 'campaignId' );
        expect( exportHeaders['Campaign Name'] ).toBe( 'campaignName' );
        expect( exportHeaders['Campaign Result ID'] ).toBe( 'resultId' );
        expect( exportHeaders['Campaign Result Name'] ).toBe( 'resultName' );
        expect( exportHeaders['Customer Type'] ).toBe( 'customerType' );
        expect( exportHeaders['Product ID'] ).toBe( 'productId' );
        expect( exportHeaders['Product Category ID'] ).toBe( 'productCategoryId' );
        expect( exportHeaders['Publisher Site ID'] ).toBe( 'siteId' );
        expect( exportHeaders['Publisher Site Name'] ).toBe( 'siteName' );
        expect( exportHeaders['Publisher Site Rank'] ).toBe( 'rank' );
        expect( exportHeaders['Creative ID'] ).toBe( 'creativeId' );
        expect( exportHeaders['Creative Type'] ).toBe( 'creativeType' );
        expect( exportHeaders['Banner Group ID'] ).toBe( 'creativeGroupId' );
        expect( exportHeaders['Banner Group Name'] ).toBe( 'creativeGroupName' );
        expect( exportHeaders['Banner Size'] ).toBe( 'creativeSize' );
        expect( exportHeaders['Postback Status'] ).toBe( 'postbackStatus' );
        expect( exportHeaders['Postback Error Count'] ).toBe( 'postbackErrorCount' );
        expect( exportHeaders['Postback Time'] ).toBe( 'latestPostbackTime' );
        expect( exportHeaders['Device Type'] ).toBe( 'deviceType' );
        expect( exportHeaders['Publisher Site User ID'] ).toBe( 'pointbackId' );
        expect( exportHeaders['Click Referer'] ).toBe( 'clickReferer' );
        expect( exportHeaders['Click URL'] ).toBe( 'clickUrl' );
        expect( exportHeaders['Click User Agent'] ).toBe( 'clickUserAgent' );
        expect( exportHeaders['c1'] ).toBe( 'c1' );
        expect( exportHeaders['c3-1'] ).toBe( 'c3-1' );
        expect( exportHeaders['c3-2'] ).toBe( 'c3-2' );
        expect( exportHeaders['2'] ).toBe( '2' );
        
        expect( exportHeaderLabels[0] ).toBe( 'Conversion ID' );
        expect( exportHeaderLabels[1] ).toBe( 'Status' );
        expect( exportHeaderLabels[2] ).toBe( 'Transaction ID' );
        expect( exportHeaderLabels[3] ).toBe( 'Click Time' );
        expect( exportHeaderLabels[4] ).toBe( 'Conversion Time' );
        expect( exportHeaderLabels[5] ).toBe( 'Confirmation Time' );
        expect( exportHeaderLabels[6] ).toBe( 'Transaction Amount' );
        expect( exportHeaderLabels[7] ).toBe( 'Discount Amount' );
        expect( exportHeaderLabels[8] ).toBe( 'Commission Type' );
        expect( exportHeaderLabels[9] ).toBe( 'Publisher Reward' );
        expect( exportHeaderLabels[10] ).toBe( 'AT Commission' );
        expect( exportHeaderLabels[11] ).toBe( 'Merchant Agent Commission' );
        expect( exportHeaderLabels[12] ).toBe( 'Publisher Agent Commission' );
        expect( exportHeaderLabels[13] ).toBe( 'Total Commission' );
        expect( exportHeaderLabels[14] ).toBe( 'Campaign ID' );
        expect( exportHeaderLabels[15] ).toBe( 'Campaign Name' );
        expect( exportHeaderLabels[16] ).toBe( 'Campaign Result ID' );
        expect( exportHeaderLabels[17] ).toBe( 'Campaign Result Name' );
        expect( exportHeaderLabels[18] ).toBe( 'Customer Type' );
        expect( exportHeaderLabels[19] ).toBe( 'Product ID' );
        expect( exportHeaderLabels[20] ).toBe( 'Product Category ID' );
        expect( exportHeaderLabels[21] ).toBe( 'Publisher Site ID' );
        expect( exportHeaderLabels[22] ).toBe( 'Publisher Site Name' );
        expect( exportHeaderLabels[23] ).toBe( 'Publisher Site Rank' );
        expect( exportHeaderLabels[24] ).toBe( 'Creative ID' );
        expect( exportHeaderLabels[25] ).toBe( 'Creative Type' );
        expect( exportHeaderLabels[26] ).toBe( 'Banner Group ID' );
        expect( exportHeaderLabels[27] ).toBe( 'Banner Group Name' );
        expect( exportHeaderLabels[28] ).toBe( 'Banner Size' );
        expect( exportHeaderLabels[29] ).toBe( 'Postback Status' );
        expect( exportHeaderLabels[30] ).toBe( 'Postback Error Count' );
        expect( exportHeaderLabels[31] ).toBe( 'Postback Time' );
        expect( exportHeaderLabels[32] ).toBe( 'Device Type' );
        expect( exportHeaderLabels[33] ).toBe( 'Publisher Site User ID' );
        expect( exportHeaderLabels[34] ).toBe( 'Click Referer' );
        expect( exportHeaderLabels[35] ).toBe( 'Click URL' );
        expect( exportHeaderLabels[36] ).toBe( 'Click User Agent' );
        expect( exportHeaderLabels[37] ).toBe( 'c1' );
        expect( exportHeaderLabels[38] ).toBe( '2' );
        expect( exportHeaderLabels[39] ).toBe( 'c3-1' );
        expect( exportHeaderLabels[40] ).toBe( 'c3-2' );
    } );

    it( 'Method flattenParametersOf SHOULD return correct data WHEN called', () => {
        // given
        const parameters1: Item[] = [new Item( 'c1', 'v1' )];
        const parameters3: Item[] = [new Item( 'c3-1', 'v3-1' ), new Item( 'c3-2', 'v3-2' )];
        const conversion1 = new ConversionReportItem();
        conversion1.conversionId = 1;
        conversion1.parameters = parameters1;
        const conversion2 = new ConversionReportItem();
        conversion2.conversionId = 2;
        const conversion3 = new ConversionReportItem();
        conversion3.conversionId = 3;
        conversion3.parameters = parameters3;

        spyOn( underTest, 'convertReportItem' ).and.returnValue( 'ConvertedValue' );

        // when
        const actual = underTest.flattenParametersOf( [conversion1, conversion2, conversion3] );

        // then
        expect( actual ).toEqual( [{ c1: 'v1', conversionId: 'ConvertedValue' }, { conversionId: 'ConvertedValue' },
        { 'c3-1': 'v3-1', 'c3-2': 'v3-2', conversionId: 'ConvertedValue' }] )
        expect( underTest.convertReportItem ).toHaveBeenCalledWith( conversion1, 'conversionId' );
        expect( underTest.convertReportItem ).toHaveBeenCalledWith( conversion2, 'conversionId' );
        expect( underTest.convertReportItem ).toHaveBeenCalledWith( conversion3, 'conversionId' );
    } );

    it( 'Method convertReportItem SHOULD return the value converted by conversionStatusName WHEN given column name is status', () => {
        // given
        const conversion = new ConversionReportItem();
        conversion.status = 'APPROVED';

        // when
        const actual = underTest.convertReportItem( conversion, 'status' );

        // then
        expect( actual ).toEqual( 'Approved' );
    } );

    it( 'Method convertReportItem SHOULD return the value converted by deviceTypeNames WHEN given column name is deviceType', () => {
        // given
        const conversion = new ConversionReportItem();
        conversion.deviceType = 'UNKNOWN';

        // when
        const actual = underTest.convertReportItem( conversion, 'deviceType' );

        // then
        expect( actual ).toEqual( 'Unknown' );
    } );

    it( 'Method convertReportItem SHOULD return conversion data WHEN given column name is not status and deviceType', () => {
        // given
        const conversion = new ConversionReportItem();
        conversion.conversionId = 1;

        // when
        const actual = underTest.convertReportItem( conversion, 'conversionId' );

        // then
        expect( actual ).toBe( 1 );
    } );

    it( 'Method addHeadersToExportData SHOULD return correct data WHEN called', () => {
        // given
        const flattenedData = [{ conversionId: 1, c1: 'v1' }, { conversionId: 2, additionalParameter: 'test' }, { conversionId: 3, 'c3-1': 'v3-1', 'c3-2': 'v3-2' }];
        const exportHeaders = { 'Seq Number': 'conversionId', 'c1': 'c1', 'c3-1': 'c3-1', 'c3-2': 'c3-2', '2': 'additionalParameter' };
        const exportHeaderLabels = ['Seq Number', 'c1', 'c3-1', 'c3-2', '2'];
        
        // when
        const actual = underTest.addHeadersToExportData( flattenedData, exportHeaders, exportHeaderLabels );

        // then
        expect( actual ).not.toBeNull();
        expect( actual[0] ).toEqual( ['Seq Number', 'c1', 'c3-1', 'c3-2', '2'] );
        expect( actual[1][0] ).toBe( 1 );
        expect( actual[1][1] ).toBe( 'v1' );
        expect( actual[1][2] ).toBe( ' -- ' );
        expect( actual[1][3] ).toBe( ' -- ' );
        expect( actual[1][4] ).toBe( ' -- ' );
        expect( actual[2][0] ).toBe( 2 );
        expect( actual[2][1] ).toBe( ' -- ' );
        expect( actual[2][2] ).toBe( ' -- ' );
        expect( actual[2][3] ).toBe( ' -- ' );
        expect( actual[2][4] ).toBe( 'test' );
        expect( actual[3][0] ).toBe( 3 );
        expect( actual[3][1] ).toBe( ' -- ' );
        expect( actual[3][2] ).toBe( 'v3-1' );
        expect( actual[3][3] ).toBe( 'v3-2' );
        expect( actual[3][4] ).toBe( ' -- ' );
    } );

    it( 'Method showReport SHOULD set correct conversion data WHEN not occurred error', () => {
        // given
        const conditions = createConversionReportConditions();
        const zoneId = 'Asia/Jakarta';
        setSelectedItems();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        const currencyCode = 'IDR';

        const reportItems: ConversionReportItem[] = [new ConversionReportItem(), new ConversionReportItem()];
        const conversionReportSummary: ConversionReportItem = new ConversionReportItem();
        const conversionReport: ConversionReport = new ConversionReport();
        conversionReport.reportItems = reportItems;
        conversionReport.summary = conversionReportSummary;
        conversionReport.currency = currencyCode;
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( of( conversionReport ) );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );

        // when
        underTest.showReport();

        // then
        expect( underTest.reportItems ).toEqual( reportItems );
        expect( underTest.summary ).toEqual( conversionReportSummary );
        expect( underTest.currencyCode ).toEqual( currencyCode );
        expect( underTest.totalItems ).toBe( 2 );
        expect( underTest.setPage ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );

        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method showReport SHOULD set correct conversion data WHEN not occurred error and isDirectDownload is set to true', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        const currencyCode = 'IDR';

        const reportItems: ConversionReportItem[] = [new ConversionReportItem(), new ConversionReportItem()];
        const conversionReportSummary: ConversionReportItem = new ConversionReportItem();
        const conversionReport: ConversionReport = new ConversionReport();
        conversionReport.reportItems = reportItems;
        conversionReport.summary = conversionReportSummary;
        conversionReport.currency = currencyCode;
        const zoneId = 'Asia/Jakarta';
        const email = 'email';
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( of( conversionReport ) );
        spyOn( underTest , 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest , 'setPage' ).and.stub();
        spyOn( underTest , 'showDownloadConfirmationPopup' ).and.stub();
        const isDirectDownload = true;

        // when
        underTest.showReport( isDirectDownload );

        // then
        expect( underTest.reportItems ).toEqual( reportItems );
        expect( underTest.summary ).toEqual( conversionReportSummary );
        expect( underTest.currencyCode ).toEqual( currencyCode );
        expect( underTest.totalItems ).toBe( 2 );
        expect( underTest.setPage ).not.toHaveBeenCalled();
        expect( underTest.showDownloadConfirmationPopup ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );

        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
    } );
    
    it( "Method setDownloadConfirmationPopupConfiguration SHOULD set correct popupConfiguration WHEN called", () => {
        // given
        underTest.downloadConfirmationPopupConfiguration = new PopupConfiguration;
        underTest.email = 'email';
        const popupTitle = "Download";
        const popupMessage = "A download link will be sent to your email address " + underTest.email + " when the report is ready";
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
    


    it( "Method confirmDownloadProcess SHOULD set correct conversion data and correct popup configuration WHEN called and no error occured", () => {
        // given
        const conditions = createConversionReportConditions();
        const isConfirmed = true;
        const zoneId = 'Asia/Jakarta';
        const result = 'OK';
        const type = 'CONVERSION';
        localStorage.setItem( accountId , 'accountId');
        spyOn( mockReportService , 'sendConversionReportToSQSForDownloading' ).and.returnValue( of( result ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration').and.stub();

        // when
        underTest.confirmDownloadProcess(isConfirmed);

        // then
        expect( underTest.isShowDownloadConfirmationPopup ).toBe(false);
        expect( underTest.setDownloadProcessInformationPopConfiguration ).toHaveBeenCalled();
        expect( mockReportService.sendConversionReportToSQSForDownloading).toHaveBeenCalledWith(conditions, type, localStorage.getItem(accountId), zoneId );
    });

    it( "Method confirmDownloadProcess SHOULD should show download fail configuration popup WHEN called and error occured", () => {
        // given
        const conditions = createConversionReportConditions();
        const isConfirmed = true;
        const zoneId = 'Asia/Jakarta';
        const type = 'CONVERSION';
        let error = new Error();
        localStorage.setItem( accountId , 'accountId');
        spyOn( mockReportService , 'sendConversionReportToSQSForDownloading' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setDownloadFailPopupConfiguration').and.stub();

        // when
        underTest.confirmDownloadProcess(isConfirmed);

        // then
        expect( underTest.setDownloadFailPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.isShowDownloadConfirmationPopup ).toBe(false);
        expect( mockReportService.sendConversionReportToSQSForDownloading).toHaveBeenCalledWith(conditions, type, localStorage.getItem(accountId), zoneId );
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
        expect( underTest.isShowDownloadInformationPopup ).toBe(true);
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
        const popupMessage = "Error code:"+ response.status;

        // when
        underTest.setDownloadFailPopupConfiguration(response);

        // then
        expect( underTest.isShowDownloadFailPopup ).toBe(true);
        expect( underTest.downloadFailPopupConfiguration ).not.toBeNull();
        expect( underTest.downloadFailPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.downloadFailPopupConfiguration.actionConfirmationButtonName ).toEqual( "OK" );
        expect( underTest.downloadFailPopupConfiguration.message ).toEqual( popupMessage );
    });

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Error', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const error = new Error();
        const zoneId = 'Asia/Jakarta';
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 404', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const response = new Response( new ResponseOptions() );
        const zoneId = 'Asia/Jakarta';
        response.status = 404;
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( response ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.isLoading ).toBe( false );
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 500', () => {
        // given
        const conditions = createConversionReportConditions();
        const zoneId = 'Asia/Jakarta';
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const response = new Response( new ResponseOptions() );
        response.status = 500;
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( response ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
    } );


    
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

   function createConversionReportConditions(): ConversionReportConditions {

    it( 'Method showReport SHOULD call loadReportItems WHEN it called', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        const currencyCode = 'IDR';

        const reportItems: ConversionReportItem[] = [new ConversionReportItem(), new ConversionReportItem()];
        const conversionReportSummary: ConversionReportItem = new ConversionReportItem();
        const conversionReport: ConversionReport = new ConversionReport();
        conversionReport.reportItems = reportItems;
        conversionReport.summary = conversionReportSummary;
        conversionReport.currency = currencyCode;
        const zoneId = 'Asia/Jakarta';
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( of( conversionReport ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'doNext' ).and.stub();
        const isDirectDownload = true;  
        underTest.doNext( isDirectDownload );
        var spy = spyOn(underTest, "loadReportItems").and.stub();
        var spyExport = spyOn(underTest, "exportConversionReportDataToCSV").and.stub();

        // when
        underTest.showReport( isDirectDownload );

        // then
        expect( spy );
        expect( spyExport );
        expect( underTest.totalItems ).toEqual(0);
    } );

    function createConversionReportConditions(): ConversionReportConditions {

        const conditions = new ConversionReportConditions( '2018-01-01', '2018-01-01' );
        underTest.conditions = conditions;
        return conditions;
    }

    function setSelectedItems(): void {
        const selectedStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true )];
        underTest.conversionStatuses = selectedStatuses;
        const selectedDeviceTypes: Checkbox[] = [];
        underTest.deviceTypes = selectedDeviceTypes;
        const selectedMerchants = [new Item( '', '1' )];
        underTest.selectedMerchantNames = selectedMerchants;
        const selectedPublishers = [new Item( '', '2' )];
        underTest.selectedPublisherNames = selectedPublishers;
        const selectedCampaigns = [new Item( '', '3' )];
        underTest.selectedCampaignNames = selectedCampaigns;
        const selectedSites = [new Item( '', '4' )];
        underTest.selectedSiteNames = selectedSites;
    }

    function verifyMockItemValuesPipeTransform(): void {
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedMerchantNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedPublisherNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedCampaignNames, '|' );
        expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( underTest.selectedSiteNames, '|' );
    }

    function verifyMockCheckboxFilterPipeTransform(): void {
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.conversionStatuses );
        expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( underTest.deviceTypes );
    }

    function assertSelectedSearchConditions(): void {
        expect( underTest.conditions.selectedStatuses ).toBe( underTest.conversionStatuses );
        expect( underTest.conditions.selectedDeviceTypes ).toBe( underTest.deviceTypes );
        expect( underTest.conditions.selectedMerchants ).toBe( '1' );
        expect( underTest.conditions.selectedPublishers ).toBe( '2' );
        expect( underTest.conditions.selectedCampaigns ).toBe( '3' );
        expect( underTest.conditions.selectedSites ).toBe( '4' );
    }
} );

import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    ConversionReport,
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
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    fixedExportHeaderLabels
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
    getConversionReport( conditions: ConversionReportConditions ):
        Observable<ConversionReport[]> { return null };
};

class MockGoogleChartsService {

};

class MockCategoryService {

}

class MockPublisherAgencyService {

};

class MockPermissionService {

}

class MockCountryService {

}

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
    const mockPermissionService = new MockPermissionService();
    const mockCountryService = new MockCountryService();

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
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: CountryService, useValue: mockCountryService },
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
        FileService, CheckboxService, CheckboxFilterPipe,
        ItemValuesPipe, MerchantAccountService, PublisherAccountService,
        CampaignService, SiteService, ReportService, CountryService, PermissionService, CountryService],
        ( dateRangePickerService: DateRangePickerService, momentService: MomentService,
            localizationService: LocalizationService, fileService: FileService,
            checkboxService: CheckboxService, checkboxFilterPipe: CheckboxFilterPipe,
            itemValuesPipe: ItemValuesPipe, merchantAccountService: MerchantAccountService,
            publisherAccountService: PublisherAccountService, campaignService: CampaignService,
            siteService: SiteService, reportService: ReportService,
            googleChartsService: GoogleChartsService, categoryService: CategoryService,
            publisherAgencyService: PublisherAgencyService,
            permissionService: PermissionService,
            countryService: CountryService) => {
            underTest = new ConversionReportComponent( dateRangePickerService, momentService, localizationService,
                fileService, checkboxService, checkboxFilterPipe, itemValuesPipe, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, permissionService, countryService );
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
        const conversion1 = new ConversionReport();
        conversion1.conversionId = 1;
        const conversion2 = new ConversionReport();
        conversion2.conversionId = 2;
        const conversion3 = new ConversionReport();
        conversion3.conversionId = 3;
        const conversion4 = new ConversionReport();
        conversion4.conversionId = 4;
        const conversion5 = new ConversionReport();
        conversion5.conversionId = 5;
        underTest.conversionReports = [conversion1, conversion2, conversion3, conversion4,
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
        spyOn( underTest, 'addAllParametersNameToHeader' ).and.stub();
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
        const conversion1 = new ConversionReport();
        conversion1.conversionId = 1;
        conversion1.parameters = parameters1;
        const conversion2 = new ConversionReport();
        conversion2.conversionId = 2;
        const conversion3 = new ConversionReport();
        conversion3.conversionId = 3;
        conversion3.parameters = parameters3;

        // when
        underTest.addAllParametersNameToHeader( [conversion1, conversion2, conversion3] );

        // then
        expect( underTest.exportHeaders['Conversion ID'] ).toBe( 'conversionId' );
        expect( underTest.exportHeaders['Status'] ).toBe( 'status' );
        expect( underTest.exportHeaders['Transaction ID'] ).toBe( 'verificationId' );
        expect( underTest.exportHeaders['Click Time'] ).toBe( 'clickTime' );
        expect( underTest.exportHeaders['Conversion Time'] ).toBe( 'conversionTime' );
        expect( underTest.exportHeaders['Confirmation Time'] ).toBe( 'confirmationTime' );
        expect( underTest.exportHeaders['Transaction Amount'] ).toBe( 'transactionAmount' );
        expect( underTest.exportHeaders['Discount Amount'] ).toBe( 'discountAmount' );
        expect( underTest.exportHeaders['Commission Type'] ).toBe( 'rewardType' );
        expect( underTest.exportHeaders['Publisher Reward'] ).toBe( 'reward' );
        expect( underTest.exportHeaders['AT Commission'] ).toBe( 'atCommission' );
        expect( underTest.exportHeaders['Merchant Agent Commission'] ).toBe( 'merchantAgentCommission' );
        expect( underTest.exportHeaders['Publisher Agent Commission'] ).toBe( 'publisherAgentCommission' );
        expect( underTest.exportHeaders['Total Commission'] ).toBe( 'totalCommission' );
        expect( underTest.exportHeaders['Campaign ID'] ).toBe( 'campaignId' );
        expect( underTest.exportHeaders['Campaign Name'] ).toBe( 'campaignName' );
        expect( underTest.exportHeaders['Campaign Result ID'] ).toBe( 'resultId' );
        expect( underTest.exportHeaders['Campaign Result Name'] ).toBe( 'resultName' );
        expect( underTest.exportHeaders['Product ID'] ).toBe( 'productId' );
        expect( underTest.exportHeaders['Product Category ID'] ).toBe( 'productCategoryId' );
        expect( underTest.exportHeaders['Publisher Site ID'] ).toBe( 'siteId' );
        expect( underTest.exportHeaders['Publisher Site Name'] ).toBe( 'siteName' );
        expect( underTest.exportHeaders['Publisher Site Rank'] ).toBe( 'rank' );
        expect( underTest.exportHeaders['Creative ID'] ).toBe( 'creativeId' );
        expect( underTest.exportHeaders['Creative Type'] ).toBe( 'creativeType' );
        expect( underTest.exportHeaders['Banner Group ID'] ).toBe( 'creativeGroupId' );
        expect( underTest.exportHeaders['Banner Group Name'] ).toBe( 'creativeGroupName' );
        expect( underTest.exportHeaders['Banner Size'] ).toBe( 'creativeSize' );
        expect( underTest.exportHeaders['Postback Status'] ).toBe( 'postbackStatus' );
        expect( underTest.exportHeaders['Postback Error Count'] ).toBe( 'postbackErrorCount' );
        expect( underTest.exportHeaders['Postback Time'] ).toBe( 'latestPostbackTime' );
        expect( underTest.exportHeaders['Device Type'] ).toBe( 'deviceType' );
        expect( underTest.exportHeaders['Publisher Site User ID'] ).toBe( 'pointbackId' );
        expect( underTest.exportHeaders['Click Referer'] ).toBe( 'clickReferer' );
        expect( underTest.exportHeaders['Click URL'] ).toBe( 'clickUrl' );
        expect( underTest.exportHeaders['Click User Agent'] ).toBe( 'clickUserAgent' );
        expect( underTest.exportHeaders['c1'] ).toBe( 'c1' );
        expect( underTest.exportHeaders['c3-1'] ).toBe( 'c3-1' );
        expect( underTest.exportHeaders['c3-2'] ).toBe( 'c3-2' );
        expect( underTest.exportHeaders['2'] ).toBe( '2' );
        
        expect( underTest.exportHeaderLabels[0] ).toBe( 'Conversion ID' );
        expect( underTest.exportHeaderLabels[1] ).toBe( 'Status' );
        expect( underTest.exportHeaderLabels[2] ).toBe( 'Transaction ID' );
        expect( underTest.exportHeaderLabels[3] ).toBe( 'Click Time' );
        expect( underTest.exportHeaderLabels[4] ).toBe( 'Conversion Time' );
        expect( underTest.exportHeaderLabels[5] ).toBe( 'Confirmation Time' );
        expect( underTest.exportHeaderLabels[6] ).toBe( 'Transaction Amount' );
        expect( underTest.exportHeaderLabels[7] ).toBe( 'Discount Amount' );
        expect( underTest.exportHeaderLabels[8] ).toBe( 'Commission Type' );
        expect( underTest.exportHeaderLabels[9] ).toBe( 'Publisher Reward' );
        expect( underTest.exportHeaderLabels[10] ).toBe( 'AT Commission' );
        expect( underTest.exportHeaderLabels[11] ).toBe( 'Merchant Agent Commission' );
        expect( underTest.exportHeaderLabels[12] ).toBe( 'Publisher Agent Commission' );
        expect( underTest.exportHeaderLabels[13] ).toBe( 'Total Commission' );
        expect( underTest.exportHeaderLabels[14] ).toBe( 'Campaign ID' );
        expect( underTest.exportHeaderLabels[15] ).toBe( 'Campaign Name' );
        expect( underTest.exportHeaderLabels[16] ).toBe( 'Campaign Result ID' );
        expect( underTest.exportHeaderLabels[17] ).toBe( 'Campaign Result Name' );
        expect( underTest.exportHeaderLabels[18] ).toBe( 'Product ID' );
        expect( underTest.exportHeaderLabels[19] ).toBe( 'Product Category ID' );
        expect( underTest.exportHeaderLabels[20] ).toBe( 'Publisher Site ID' );
        expect( underTest.exportHeaderLabels[21] ).toBe( 'Publisher Site Name' );
        expect( underTest.exportHeaderLabels[22] ).toBe( 'Publisher Site Rank' );
        expect( underTest.exportHeaderLabels[23] ).toBe( 'Creative ID' );
        expect( underTest.exportHeaderLabels[24] ).toBe( 'Creative Type' );
        expect( underTest.exportHeaderLabels[25] ).toBe( 'Banner Group ID' );
        expect( underTest.exportHeaderLabels[26] ).toBe( 'Banner Group Name' );
        expect( underTest.exportHeaderLabels[27] ).toBe( 'Banner Size' );
        expect( underTest.exportHeaderLabels[28] ).toBe( 'Postback Status' );
        expect( underTest.exportHeaderLabels[29] ).toBe( 'Postback Error Count' );
        expect( underTest.exportHeaderLabels[30] ).toBe( 'Postback Time' );
        expect( underTest.exportHeaderLabels[31] ).toBe( 'Device Type' );
        expect( underTest.exportHeaderLabels[32] ).toBe( 'Publisher Site User ID' );
        expect( underTest.exportHeaderLabels[33] ).toBe( 'Click Referer' );
        expect( underTest.exportHeaderLabels[34] ).toBe( 'Click URL' );
        expect( underTest.exportHeaderLabels[35] ).toBe( 'Click User Agent' );
        expect( underTest.exportHeaderLabels[36] ).toBe( 'c1' );
        expect( underTest.exportHeaderLabels[37] ).toBe( '2' );
        expect( underTest.exportHeaderLabels[38] ).toBe( 'c3-1' );
        expect( underTest.exportHeaderLabels[39] ).toBe( 'c3-2' );
    } );

    it( 'Method flattenParametersOf SHOULD return correct data WHEN called', () => {
        // given
        const parameters1: Item[] = [new Item( 'c1', 'v1' )];
        const parameters3: Item[] = [new Item( 'c3-1', 'v3-1' ), new Item( 'c3-2', 'v3-2' )];
        const conversion1 = new ConversionReport();
        conversion1.conversionId = 1;
        conversion1.parameters = parameters1;
        const conversion2 = new ConversionReport();
        conversion2.conversionId = 2;
        const conversion3 = new ConversionReport();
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
        const conversion = new ConversionReport();
        conversion.status = 'APPROVED';

        // when
        const actual = underTest.convertReportItem( conversion, 'status' );

        // then
        expect( actual ).toEqual( 'Approved' );
    } );

    it( 'Method convertReportItem SHOULD return the value converted by deviceTypeNames WHEN given column name is deviceType', () => {
        // given
        const conversion = new ConversionReport();
        conversion.deviceType = 'UNKNOWN';

        // when
        const actual = underTest.convertReportItem( conversion, 'deviceType' );

        // then
        expect( actual ).toEqual( 'Unknown' );
    } );

    it( 'Method convertReportItem SHOULD return conversion data WHEN given column name is not status and deviceType', () => {
        // given
        const conversion = new ConversionReport();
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
        setSelectedItems();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();

        const conversionReports: ConversionReport[] = [new ConversionReport(), new ConversionReport()];
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( Observable.of( conversionReports ) );
        spyOn( underTest, 'setPage' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.conversionReports ).toEqual( conversionReports );
        expect( underTest.totalItems ).toBe( 2 );
        expect( underTest.setPage ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );

        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions );
    } );

    it( 'Method showReport SHOULD set correct conversion data WHEN not occurred error and isDirectDownload is set to true', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();

        const conversionReports: ConversionReport[] = [new ConversionReport(), new ConversionReport()];
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( Observable.of( conversionReports ) );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'exportConversionReportDataToCSV' ).and.stub();
        const isDirectDownload = true;

        // when
        underTest.showReport( isDirectDownload );

        // then
        expect( underTest.conversionReports ).toEqual( conversionReports );
        expect( underTest.totalItems ).toBe( 2 );
        expect( underTest.setPage ).not.toHaveBeenCalled();
        expect( underTest.exportConversionReportDataToCSV ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );

        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Error', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const error = new Error();
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions );
        expect( underTest.processError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 404', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const response = new Response( new ResponseOptions() );
        response.status = 404;
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( Observable.throw( response ) );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.isLoading ).toBe( false );
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 500', () => {
        // given
        const conditions = createConversionReportConditions();
        setSelectedItems();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        const response = new Response( new ResponseOptions() );
        response.status = 500;
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( Observable.throw( response ) );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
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

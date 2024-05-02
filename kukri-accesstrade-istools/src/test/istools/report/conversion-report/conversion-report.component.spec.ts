import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, Subject, throwError } from 'rxjs';
import {
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    ConversionReport,
    ConversionReportItem,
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
    PermissionService,
    conversionStatus
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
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
};

class MockGoogleChartsService {

};

class MockCategoryService {

};

class MockPublisherAgencyService {

};

class MockCountryService {
    getPendingForMerchantPayment(): Observable<PendingForMerchantPaymentConfiguration[]>{
        return null;
    }
};

class MockEmailService {

};

class MockPermissionService {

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
    const mockPermissionService = new MockPermissionService();
    const mockPublisherKeyword$: Subject<string> = new Subject();
    const mockSiteKeyword$: Subject<string> = new Subject();
    const mockMerchantKeyword$: Subject<string> = new Subject();
    const mockCampaignKeyword$: Subject<string> = new Subject();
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
                { provide: PermissionService, useValue: mockPermissionService },
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
        FileService, CheckboxService, CheckboxFilterPipe,  ItemValuesPipe,
        MerchantAccountService, PublisherAccountService,
        CampaignService, SiteService, ReportService,  GoogleChartsService, 
        CategoryService, PublisherAgencyService, CountryService, EmailService, PermissionService],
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
            countryService: CountryService, emailService: EmailService,
            permissionService: PermissionService) => {
            underTest = new ConversionReportComponent( dateRangePickerService, momentService, localizationService,
                fileService, checkboxService, checkboxFilterPipe,  itemValuesPipe, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, countryService, emailService,
                permissionService);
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
        spyOn( underTest, 'getActiveCountriesAndSetDefaultSelectedCountryCode' ).and.stub();
        spyOn( underTest, 'enablePublisherType' ).and.stub();
        spyOn( underTest, 'initConversionStatuses').and.stub();
        spyOn( underTest.publisherKeyword$, 'subscribe' ).and.callFake( () => {
            return mockPublisherKeyword$.asObservable();
        } );
        spyOn( underTest.siteKeyword$, 'subscribe' ).and.callFake( () => {
            return mockSiteKeyword$.asObservable();
        } );
        spyOn( underTest.merchantKeyword$, 'subscribe' ).and.callFake( () => {
            return mockMerchantKeyword$.asObservable();
        } );
        spyOn( underTest.campaignKeyword$, 'subscribe' ).and.callFake( () => {
            return mockCampaignKeyword$.asObservable();
        } );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, dailyReportMaxDays );
        expect( underTest.deviceTypes ).toEqual( checkboxes );
        expect( underTest.loadPublisherAgency ).toHaveBeenCalled();
        expect( underTest.selectedPublisherAgency ).toEqual( notSelectedItem );
        expect( underTest.getActiveCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
        expect( underTest.enablePublisherType ).toHaveBeenCalled();
        expect( underTest.initConversionStatuses ).toHaveBeenCalled();
        expect( underTest.publisherKeyword$.subscribe ).toHaveBeenCalled();
        expect( underTest.siteKeyword$.subscribe ).toHaveBeenCalled();
        expect( underTest.merchantKeyword$.subscribe ).toHaveBeenCalled();
        expect( underTest.campaignKeyword$.subscribe ).toHaveBeenCalled();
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
        expect( exportHeaders['AT Bonus'] ).toBe( 'atBonus' );
        expect( exportHeaders['Publisher Bonus'] ).toBe( 'publisherBonus' );
        expect( exportHeaders['Merchant Agent Bonus'] ).toBe( 'merchantAgentBonus' );
        expect( exportHeaders['Publisher Agent Bonus'] ).toBe( 'publisherAgentBonus' );
        expect( exportHeaders['Bonus Setting ID'] ).toBe( 'bonusSettingId' );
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
        expect( exportHeaders['Postback Url'] ).toBe( 'postbackUrl' );
        expect( exportHeaders['Device Type'] ).toBe( 'deviceType' );
        expect( exportHeaders['Publisher Site User ID'] ).toBe( 'pointbackId' );
        expect( exportHeaders['AT Bonus'] ).toBe( 'atBonus' );
        expect( exportHeaders['Publisher Bonus'] ).toBe( 'publisherBonus' );
        expect( exportHeaders['Publisher Agent Bonus'] ).toBe( 'publisherAgentBonus' );
        expect( exportHeaders['Merchant Agent Bonus'] ).toBe( 'merchantAgentBonus' );
        expect( exportHeaders['Bonus Setting ID'] ).toBe( 'bonusSettingId' );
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
        expect( exportHeaderLabels[9] ).toBe( 'AT Bonus' );
        expect( exportHeaderLabels[10] ).toBe( 'Publisher Bonus' );
        expect( exportHeaderLabels[11] ).toBe( 'Merchant Agent Bonus' );
        expect( exportHeaderLabels[12] ).toBe( 'Publisher Agent Bonus' );
        expect( exportHeaderLabels[13] ).toBe( 'Bonus Setting ID' );
        expect( exportHeaderLabels[14] ).toBe( 'Publisher Reward' );
        expect( exportHeaderLabels[15] ).toBe( 'AT Commission' );
        expect( exportHeaderLabels[16] ).toBe( 'Merchant Agent Commission' );
        expect( exportHeaderLabels[17] ).toBe( 'Publisher Agent Commission' );
        expect( exportHeaderLabels[18] ).toBe( 'Total Commission' );
        expect( exportHeaderLabels[19] ).toBe( 'Campaign ID' );
        expect( exportHeaderLabels[20] ).toBe( 'Campaign Name' );
        expect( exportHeaderLabels[21] ).toBe( 'Campaign Result ID' );
        expect( exportHeaderLabels[22] ).toBe( 'Campaign Result Name' );
        expect( exportHeaderLabels[23] ).toBe( 'Customer Type' );
        expect( exportHeaderLabels[24] ).toBe( 'Product ID' );
        expect( exportHeaderLabels[25] ).toBe( 'Product Category ID' );
        expect( exportHeaderLabels[26] ).toBe( 'Publisher Site ID' );
        expect( exportHeaderLabels[27] ).toBe( 'Publisher Site Name' );
        expect( exportHeaderLabels[28] ).toBe( 'Publisher Site Rank' );
        expect( exportHeaderLabels[29] ).toBe( 'Creative ID' );
        expect( exportHeaderLabels[30] ).toBe( 'Creative Type' );
        expect( exportHeaderLabels[31] ).toBe( 'Banner Group ID' );
        expect( exportHeaderLabels[32] ).toBe( 'Banner Group Name' );
        expect( exportHeaderLabels[33] ).toBe( 'Banner Size' );
        expect( exportHeaderLabels[34] ).toBe( 'Postback Status' );
        expect( exportHeaderLabels[35] ).toBe( 'Postback Error Count' );
        expect( exportHeaderLabels[36] ).toBe( 'Postback Time' );
        expect( exportHeaderLabels[37] ).toBe( 'Postback Url' );
        expect( exportHeaderLabels[38] ).toBe( 'Device Type' );
        expect( exportHeaderLabels[39] ).toBe( 'Publisher Site User ID' );
        expect( exportHeaderLabels[40] ).toBe( 'c1' );
        expect( exportHeaderLabels[41] ).toBe( '2' );
        expect( exportHeaderLabels[42] ).toBe( 'c3-1' );
        expect( exportHeaderLabels[43] ).toBe( 'c3-2' );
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
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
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

        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Error', () => {
        // given
        const conditions = createConversionReportConditions();
        const error = new Error();
        const zoneId = 'Asia/Jakarta';
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 404', () => {
        // given
        const conditions = createConversionReportConditions();
        const response = new Response( new ResponseOptions() );
        const zoneId = 'Asia/Jakarta';
        response.status = 404;
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( response ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 500', () => {
        // given
        const conditions = createConversionReportConditions();
        const zoneId = 'Asia/Jakarta';
        const response = new Response( new ResponseOptions() );
        response.status = 500;
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( response ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
    } );

    it( 'Method showReport SHOULD call loadReportItems WHEN it called', () => {
        // given
        const conditions = createConversionReportConditions();
        const currencyCode = 'IDR';

        const reportItems: ConversionReportItem[] = [new ConversionReportItem(), new ConversionReportItem()];
        const conversionReportSummary: ConversionReportItem = new ConversionReportItem();
        const conversionReport: ConversionReport = new ConversionReport();
        conversionReport.reportItems = reportItems;
        conversionReport.summary = conversionReportSummary;
        conversionReport.currency = currencyCode;
        const zoneId = 'Asia/Jakarta';
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( of( conversionReport ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'doNext' ).and.stub();
        var spy = spyOn(underTest, "loadReportItems").and.stub();
        var spyExport = spyOn(underTest, "exportConversionReportDataToCSV").and.stub();

        // when
        underTest.showReport();

        // then
        expect( spy );
        expect( spyExport );
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
    } );

    it( 'Method downloadReport SHOULD call showDownloadConfirmationPopup WHEN it called', () => {
        // give
        spyOn( underTest, 'showDownloadConfirmationPopup' ).and.stub();
        spyOn( underTest, 'prepareReportConditions' ).and.stub();

        // when
        underTest.downloadReport();

        // then
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( underTest.showDownloadConfirmationPopup ).toHaveBeenCalledWith( underTest.getConditions() );
    });

    it( 'Method prepareReportConditions SHOULD call setSelectedItem correctly WHEN it called', () => {
        // give
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockCheckboxFilterPipe, 'transform' ).and.callThrough();
        setSelectedItems( );

        // when
        underTest.prepareReportConditions();

        // then
        verifyMockItemValuesPipeTransform();
        verifyMockCheckboxFilterPipeTransform();
        assertSelectedSearchConditions;
    });

    it('Method setConversionStatuses SHOULD return correct data WHEN the country has pending for merchant payment', () => {
        // given
        const pendingForMerchantConfigurations = [new PendingForMerchantPaymentConfiguration('ID', false),
        new PendingForMerchantPaymentConfiguration('MY', true),
        new PendingForMerchantPaymentConfiguration('SG', true)
        ]
        underTest.countriesHasPendingForMerchantPayment = pendingForMerchantConfigurations;
        underTest.selectedCountryCode = 'SG';
        const expected = createConversionStatusesContainPendingForMerchantPayment();
        spyOn(mockCheckboxService, 'initCheckboxesAllChecked').and.returnValue(expected);

        // when
        underTest.setConversionStatuses();

        // then
        expect(underTest.conversionStatuses).toEqual(expected);
    });

    it('Method setConversionStatuses SHOULD return correct data WHEN the country does not have pending for merchant payment', () => {
        // given
        const pendingForMerchantConfigurations = [new PendingForMerchantPaymentConfiguration('ID', false),
        new PendingForMerchantPaymentConfiguration('MY', false),
        new PendingForMerchantPaymentConfiguration('SG', false)
        ]
        underTest.countriesHasPendingForMerchantPayment = pendingForMerchantConfigurations;
        underTest.selectedCountryCode = 'SG';
        const expected = createConversionStatusesDoNotContainPendingForMerchantPayment();
        spyOn(mockCheckboxService, 'initCheckboxesAllChecked').and.returnValue(expected);

        // when
        underTest.setConversionStatuses();

        // then
        expect(underTest.conversionStatuses).toEqual(expected);
    });

    function createConversionReportConditions(): ConversionReportConditions {

        const conditions = new ConversionReportConditions( '2018-01-01', '2018-01-01' );
        underTest.conditions = conditions;
        return conditions;
    }

    function setSelectedItems(): void {
        underTest.conditions = createConversionReportConditions();
        underTest.conditions.selectedCountryCode = "ID";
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
        expect( underTest.conditions.selectedCountryCode ).toBe( 'ID' );
        expect( underTest.conditions.selectedStatuses ).toBe( underTest.conversionStatuses );
        expect( underTest.conditions.selectedDeviceTypes ).toBe( underTest.deviceTypes );
        expect( underTest.conditions.selectedMerchants ).toBe( '1' );
        expect( underTest.conditions.selectedPublishers ).toBe( '2' );
        expect( underTest.conditions.selectedCampaigns ).toBe( '3' );
        expect( underTest.conditions.selectedSites ).toBe( '4' );
    }

    function createConversionStatusesContainPendingForMerchantPayment(): Checkbox[] {
        return [new Checkbox(conversionStatus.approved, true), new Checkbox(conversionStatus.pending, true),
        new Checkbox(conversionStatus.rejected, true), new Checkbox(conversionStatus.pendingForMerchantPayment, true)];
    }

    function createConversionStatusesDoNotContainPendingForMerchantPayment(): Checkbox[] {
        return [new Checkbox(conversionStatus.approved, true), new Checkbox(conversionStatus.pending, true),
        new Checkbox(conversionStatus.rejected, true)];
    }
} );

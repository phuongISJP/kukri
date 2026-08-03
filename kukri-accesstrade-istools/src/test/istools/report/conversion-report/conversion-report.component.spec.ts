import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, Subject, throwError } from 'rxjs';
import {
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    ConversionReport,
    ConversionReportComponent,
    ConversionReportConditions,
    ConversionReportItem, conversionReportMaxDays,
    conversionStatus,
    CountryService,
    DateRangePickerService,
    EmailService,
    FileService,
    FieldMappingService,
    CampaignConversionFieldMappings,
    CampaignConversionFieldMappingItem,
    fixedExportHeaderLabels,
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
    SiteService
} from '../../../../app';
import {
    PendingForMerchantPaymentConfiguration
} from 'src/app/shared/models/campaign-closure/pending-for-merchant-payment-configurations.model';
import {
    MerchantPaymentApprovedEnableConfiguration
} from 'src/app/shared/models/campaign-closure/merchant-payment-approved-ennable-configurations.model';

class MockDateRangePickerService {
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
}

class MockLocalizationService {

}

class MockFileService {
    downloadCSVFile( data: ( string[][] | {} ), fileName: string ): void { }
}

class MockCheckboxService {
    initCheckboxesAllChecked( array: string[] ): Checkbox[] {
        return null;
    }
}

export class MockCheckboxFilterPipe {
    transform( checkboxes: Checkbox[] ): Checkbox[] { return checkboxes; }
}

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        } ).join( separator );
    }
}

class MockMerchantAccountService {

}

class MockPublisherAccountService {

}

class MockCampaignService {

}

class MockSiteService {

}

class MockReportService {
    getConversionReport( conditions: ConversionReportConditions, zoneId: string ):
        Observable<any> { return null; }
    getAllConversion( conditions: ConversionReportConditions, zoneId: string ):
        Observable<any> { return null; }
}

class MockGoogleChartsService {

}

class MockCategoryService {

}

class MockPublisherAgencyService {

}

class MockCountryService {
    getPendingForMerchantPayment(): Observable<PendingForMerchantPaymentConfiguration[]>{
        return null;
    }
    getMerchantPaymentApprovedEnableConfiguration(): Observable<MerchantPaymentApprovedEnableConfiguration[]>{
        return null;
    }
}

class MockEmailService {

}

class MockPermissionService {

}

class MockFieldMappingService {
    getFieldMappings( campaignId: number ): Observable<CampaignConversionFieldMappings> {
        return of( new CampaignConversionFieldMappings() );
    }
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
    const mockCountryService = new MockCountryService();
    const mockEmailService = new MockEmailService();
    const mockPermissionService = new MockPermissionService();
    const mockFieldMappingService = new MockFieldMappingService();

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
                { provide: FieldMappingService, useValue: mockFieldMappingService },
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
        FileService, CheckboxService, CheckboxFilterPipe,  ItemValuesPipe,
        MerchantAccountService, PublisherAccountService,
        CampaignService, SiteService, ReportService,  GoogleChartsService,
        CategoryService, PublisherAgencyService, CountryService, EmailService,
        PermissionService, FieldMappingService],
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
          permissionService: PermissionService,
          fieldMappingService: FieldMappingService) => {
            underTest = new ConversionReportComponent( dateRangePickerService, momentService, localizationService,
                fileService, checkboxService, checkboxFilterPipe,  itemValuesPipe, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, countryService, emailService,
                permissionService, fieldMappingService);
        } ) );

    it( 'Method initConditions SHOULD set value to from date and to date WHEN called', () => {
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
    } );

    it( 'Method ngOnInit SHOULD set report items WHEN called', () => {
        // given
        const checkboxes = [new Checkbox( 'a', true )];
        const fromDate = '2018-01-01';
        const toDate = '2018-01-31';
        const conversionReportMaxDays = 31;
        const conditions = new ConversionReportConditions( fromDate, toDate );
        spyOn( underTest, 'getConditions' ).and.returnValue( conditions );
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();
        spyOn( mockCheckboxService, 'initCheckboxesAllChecked' ).and.returnValue( checkboxes );
        spyOn( underTest, 'loadPublisherAgency' ).and.stub();
        spyOn( underTest, 'getActiveCountriesAndSetDefaultSelectedCountryCode' ).and.stub();
        spyOn( underTest, 'enablePublisherType' ).and.stub();
        spyOn( underTest, 'initConversionStatuses').and.stub();


        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, conversionReportMaxDays );
        expect( underTest.deviceTypes ).toEqual( checkboxes );
        expect( underTest.loadPublisherAgency ).toHaveBeenCalled();
        expect( underTest.selectedPublisherAgency ).toEqual( notSelectedItem );
        expect( underTest.getActiveCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
        expect( underTest.enablePublisherType ).toHaveBeenCalled();
        expect( underTest.initConversionStatuses ).toHaveBeenCalled();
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
        underTest.conditions = new ConversionReportConditions( '', '' );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'getPageReportData').and.stub();

        // when
        underTest.setTablePageSize( expected );

        // then
        expect( underTest.currentPageSize ).toBe( expected );
        expect( underTest.setPage ).toHaveBeenCalledWith( 1 );
        expect( underTest.getPageReportData ).toHaveBeenCalled();
    } );

    it( 'Method pageChanged SHOULD call set page WHEN called', () => {
        // given
        const event = 10;
        underTest.conditions = new ConversionReportConditions( '', '' );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'getPageReportData').and.stub();

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.setPage ).toHaveBeenCalledWith( 10 );
        expect( underTest.getPageReportData ).toHaveBeenCalled();
    } );

    it( 'Method exportConversionReportDataToCSV SHOULD call downloadCSVFile WHEN total conversions less than 100000', () => {
        // given
        const fromDate = '2018-01-01';
        const toDate = '2018-01-02';
        const fileName = 'ConversionReport_2018-01-01-2018-01-02';
        const conditions: ConversionReportConditions = new ConversionReportConditions( fromDate, toDate );
        const dataWithFlattenedParameters: any = 'dataWithFlattenedParameters';
        const dataForExport: any = ['dataForExport'];
        const reportItems: ConversionReportItem[] = [new ConversionReportItem(), new ConversionReportItem()];
        const conversionReportItem: ConversionReportItem = new ConversionReportItem();
        conversionReportItem.conversions = 99;
        underTest.summary = conversionReportItem;
        const zoneId = 'Asia/Jakarta';
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( mockReportService, 'getAllConversion' ).and.returnValue( of( reportItems ) );
        spyOn( underTest, 'getConditions' ).and.returnValue( conditions );
        spyOn( underTest, 'addAllParametersNameToHeader' ).and.returnValue( [fixedExportHeaders, fixedExportHeaderLabels] );
        spyOn( underTest, 'flattenParametersOf' ).and.returnValue( dataWithFlattenedParameters );
        spyOn( underTest, 'addHeadersToExportData' ).and.returnValue( dataForExport );
        spyOn( underTest, 'resolveBranchCodeColumnVisibilityForExport' ).and.callFake( (
            conversionItems: ConversionReportItem[], doNext: ( showBranchCodeColumn: boolean ) => void ) => doNext( true ) );
        spyOn( mockFileService, 'downloadCSVFile' ).and.stub();
        spyOn( underTest, 'setDownloadExceedsPopupConfiguration' ).and.stub();

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect( underTest.getConditions ).toHaveBeenCalled();
        expect( underTest.resolveBranchCodeColumnVisibilityForExport ).toHaveBeenCalledWith( reportItems, jasmine.any( Function ) );
        expect( underTest.addAllParametersNameToHeader ).toHaveBeenCalledWith( reportItems, true );
        expect( underTest.flattenParametersOf ).toHaveBeenCalledWith( reportItems );
        expect( underTest.addHeadersToExportData )
            .toHaveBeenCalledWith( dataWithFlattenedParameters, fixedExportHeaders, fixedExportHeaderLabels );
        expect( mockFileService.downloadCSVFile ).toHaveBeenCalledWith( dataForExport, fileName );
        expect( underTest.setDownloadExceedsPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.isShowDownloadExceedPopup ).toBe(false);
    } );

    it( 'Method exportConversionReportDataToCSV SHOULD use resolved branch code visibility WHEN shared state is stale', () => {
        // given
        const fromDate = '2018-01-01';
        const toDate = '2018-01-02';
        const conditions: ConversionReportConditions = new ConversionReportConditions( fromDate, toDate );
        const reportItems: ConversionReportItem[] = [new ConversionReportItem()];
        const conversionReportItem: ConversionReportItem = new ConversionReportItem();
        conversionReportItem.conversions = 99;
        underTest.summary = conversionReportItem;
        underTest.showBranchCodeColumn = false;
        spyOn( underTest, 'findZoneId' ).and.returnValue( 'Asia/Jakarta' );
        spyOn( mockReportService, 'getAllConversion' ).and.returnValue( of( reportItems ) );
        spyOn( underTest, 'getConditions' ).and.returnValue( conditions );
        spyOn( underTest, 'resolveBranchCodeColumnVisibilityForExport' ).and.callFake( (
            conversionItems: ConversionReportItem[], doNext: ( showBranchCodeColumn: boolean ) => void ) => doNext( true ) );
        spyOn( underTest, 'flattenParametersOf' ).and.returnValue( [] );
        spyOn( underTest, 'addHeadersToExportData' ).and.returnValue( [] );
        spyOn( mockFileService, 'downloadCSVFile' ).and.stub();

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect( underTest.addHeadersToExportData ).toHaveBeenCalledWith(
            [], jasmine.objectContaining( { 'Branch Code': 'branchCode' } ),
            jasmine.arrayContaining( ['Branch Code'] ) );
    } );

    it( 'Method exportConversionReportDataToCSV SHOULD display alert WHEN total conversions larger than 100000', () => {
        // given
        const conversionReportItem: ConversionReportItem = new ConversionReportItem();
        conversionReportItem.conversions = 100001;
        underTest.summary = conversionReportItem;
        spyOn( underTest, 'setDownloadExceedsPopupConfiguration' ).and.stub();
        spyOn( mockReportService, 'getAllConversion' ).and.stub();

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect( underTest.setDownloadExceedsPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.isShowDownloadExceedPopup ).toBe( true );
        expect( mockReportService.getAllConversion ).not.toHaveBeenCalled();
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
        expect( exportHeaders.Status ).toBe( 'status' );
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
        expect( exportHeaders['Quantity'] ).toBe( 'transactionItems' );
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
        expect( exportHeaders.c1 ).toBe( 'c1' );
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
        expect( exportHeaderLabels[24] ).toBe( 'Quantity' );
        expect( exportHeaderLabels[25] ).toBe( 'Product ID' );
        expect( exportHeaderLabels[26] ).toBe( 'Product Category ID' );
        expect( exportHeaderLabels[27] ).toBe( 'Publisher Site ID' );
        expect( exportHeaderLabels[28] ).toBe( 'Publisher Site Name' );
        expect( exportHeaderLabels[29] ).toBe( 'Publisher Site Rank' );
        expect( exportHeaderLabels[30] ).toBe( 'Creative ID' );
        expect( exportHeaderLabels[31] ).toBe( 'Creative Type' );
        expect( exportHeaderLabels[32] ).toBe( 'Banner Group ID' );
        expect( exportHeaderLabels[33] ).toBe( 'Banner Group Name' );
        expect( exportHeaderLabels[34] ).toBe( 'Banner Size' );
        expect( exportHeaderLabels[35] ).toBe( 'Postback Status' );
        expect( exportHeaderLabels[36] ).toBe( 'Postback Error Count' );
        expect( exportHeaderLabels[37] ).toBe( 'Postback Time' );
        expect( exportHeaderLabels[38] ).toBe( 'Postback Url' );
        expect( exportHeaderLabels[39] ).toBe( 'Device Type' );
        expect( exportHeaderLabels[40] ).toBe( 'Publisher Site User ID' );
        expect( exportHeaderLabels[41] ).toBe( 'c1' );
        expect( exportHeaderLabels[42] ).toBe( '2' );
        expect( exportHeaderLabels[43] ).toBe( 'c3-1' );
        expect( exportHeaderLabels[44] ).toBe( 'c3-2' );
    } );

    it( 'Method addAllParametersNameToHeader SHOULD include Branch Code WHEN branch code column is shown', () => {
        // given
        underTest.showBranchCodeColumn = true;

        // when
        const [exportHeaders, exportHeaderLabels] = underTest.addAllParametersNameToHeader( [] );

        // then
        expect( exportHeaders['Branch Code'] ).toBe( 'branchCode' );
        expect( exportHeaderLabels[3] ).toBe( 'Branch Code' );
    } );

    it( 'Method collectCampaignIdsForBranchCodeColumn SHOULD collect ids from text and selected campaigns first', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100\n101';
        underTest.selectedCampaignNames = [new Item( '', '102' )];
        const reportItem = new ConversionReportItem();
        reportItem.campaignId = 103;

        // when
        const actual = underTest.collectCampaignIdsForBranchCodeColumn( [reportItem] );

        // then
        expect( actual ).toEqual( [100, 101, 102] );
    } );

    it( 'Method collectCampaignIdsForBranchCodeColumn SHOULD collect ids from report items WHEN no campaign condition is specified', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.selectedCampaignNames = [];
        const reportItem = new ConversionReportItem();
        reportItem.campaignId = 103;

        // when
        const actual = underTest.collectCampaignIdsForBranchCodeColumn( [reportItem] );

        // then
        expect( actual ).toEqual( [103] );
    } );

    it( 'Method resolveBranchCodeColumnVisibility SHOULD show Branch Code WHEN at least one campaign has branch mapping', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100';
        const mappings = new CampaignConversionFieldMappings();
        mappings.branchCode = new CampaignConversionFieldMappingItem( 'af_branch' );
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.returnValue( of( mappings ) );

        // when
        underTest.resolveBranchCodeColumnVisibility( [] );

        // then
        expect( underTest.showBranchCodeColumn ).toBe( true );
    } );

    it( 'Method resolveBranchCodeColumnVisibility SHOULD hide Branch Code WHEN no campaign has branch mapping', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100';
        spyOn( mockFieldMappingService, 'getFieldMappings' )
            .and.returnValue( of( new CampaignConversionFieldMappings() ) );

        // when
        underTest.resolveBranchCodeColumnVisibility( [] );

        // then
        expect( underTest.showBranchCodeColumn ).toBe( false );
    } );

    it( 'Method resolveBranchCodeColumnVisibilityForExport SHOULD not update table state WHEN branch mapping exists', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100';
        underTest.showBranchCodeColumn = false;
        const mappings = new CampaignConversionFieldMappings();
        mappings.branchCode = new CampaignConversionFieldMappingItem( 'branch_code' );
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.returnValue( of( mappings ) );
        const callback = jasmine.createSpy( 'callback' );

        // when
        underTest.resolveBranchCodeColumnVisibilityForExport( [], callback );

        // then
        expect( callback ).toHaveBeenCalledWith( true );
        expect( underTest.showBranchCodeColumn ).toBe( false );
    } );

    it( 'Method resolveBranchCodeColumnVisibility SHOULD not update state WHEN newer visibility check starts before old one completes', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100';
        underTest.showBranchCodeColumn = false;
        const firstRequest = new Subject<CampaignConversionFieldMappings>();
        const secondRequest = new Subject<CampaignConversionFieldMappings>();
        const mappingsWithBranchCode = new CampaignConversionFieldMappings();
        mappingsWithBranchCode.branchCode = new CampaignConversionFieldMappingItem( 'branch_code' );
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.callFake( ( campaignId: number ) => {
            return campaignId == 100 ? firstRequest.asObservable() : secondRequest.asObservable();
        });
        // when
        underTest.resolveBranchCodeColumnVisibility( [] );
        underTest.conditions.campaignIds = '200';
        underTest.resolveBranchCodeColumnVisibility( [] );
        firstRequest.next( mappingsWithBranchCode );
        firstRequest.complete();

        // then
        expect( underTest.showBranchCodeColumn ).toBe( false );

        // cleanup
        secondRequest.next( new CampaignConversionFieldMappings() );
        secondRequest.complete();
        expect( underTest.showBranchCodeColumn ).toBe( false );
    } );

    it( 'Method resolveBranchCodeColumnVisibility SHOULD stop requesting more campaigns WHEN branch mapping is found', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100\n101\n102\n103';
        const firstRequest = new Subject<CampaignConversionFieldMappings>();
        const secondRequest = new Subject<CampaignConversionFieldMappings>();
        const thirdRequest = new Subject<CampaignConversionFieldMappings>();
        const mappingsWithBranchCode = new CampaignConversionFieldMappings();
        mappingsWithBranchCode.branchCode = new CampaignConversionFieldMappingItem( 'branch_code' );
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.callFake( ( campaignId: number ) => {
            if ( campaignId == 100 ) {
                return firstRequest.asObservable();
            }
            if ( campaignId == 101 ) {
                return secondRequest.asObservable();
            }
            return thirdRequest.asObservable();
        });
        // when
        underTest.resolveBranchCodeColumnVisibility( [] );
        secondRequest.next( mappingsWithBranchCode );
        secondRequest.complete();

        // then
        expect( underTest.showBranchCodeColumn ).toBe( true );
        expect( mockFieldMappingService.getFieldMappings ).not.toHaveBeenCalledWith( 103 );
    } );

    it( 'Method resolveBranchCodeColumnVisibility SHOULD continue resolving WHEN one field mapping request fails', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.campaignIds = '100\n101';
        const mappingsWithBranchCode = new CampaignConversionFieldMappings();
        mappingsWithBranchCode.branchCode = new CampaignConversionFieldMappingItem( 'branch_code' );
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.callFake( ( campaignId: number ) => {
            return campaignId == 100 ? throwError( 'error' ) : of( mappingsWithBranchCode );
        });
        // when
        underTest.resolveBranchCodeColumnVisibility( [] );

        // then
        expect( underTest.showBranchCodeColumn ).toBe( true );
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
        { 'c3-1': 'v3-1', 'c3-2': 'v3-2', conversionId: 'ConvertedValue' }] );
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
        const exportHeaders = { 'Seq Number': 'conversionId', c1: 'c1', 'c3-1': 'c3-1', 'c3-2': 'c3-2', 2: 'additionalParameter' };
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
        conversionReportSummary.rows = 2;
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
        const response = { status: 404 };
        const zoneId = 'Asia/Jakarta';
        spyOn( underTest, 'prepareReportConditions' ).and.stub();
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( throwError( response ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'processError' ).and.callThrough();

        // when
        underTest.showReport();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.prepareReportConditions ).toHaveBeenCalled();
        expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions, zoneId );
        expect( underTest.processError ).toHaveBeenCalledWith( response );
    } );

    it( 'Method showReport SHOULD set true on failed WHEN occurred error and error instance is Response and error status is 500', () => {
        // given
        const conditions = createConversionReportConditions();
        const zoneId = 'Asia/Jakarta';
        const response = { status: 500 };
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
        const spy = spyOn(underTest, 'loadReportItems').and.stub();
        const spyExport = spyOn(underTest, 'exportConversionReportDataToCSV').and.stub();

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
        ];
        underTest.countriesHasPendingForMerchantPayment = pendingForMerchantConfigurations;
        underTest.merchantPaymentApprovedEnableConfiguration = [];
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
        ];
        underTest.countriesHasPendingForMerchantPayment = pendingForMerchantConfigurations;
        underTest.merchantPaymentApprovedEnableConfiguration = [];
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
        underTest.conditions.selectedCountryCode = 'ID';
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

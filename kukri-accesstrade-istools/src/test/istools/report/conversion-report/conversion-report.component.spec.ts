import { TestBed, inject, ComponentFixture } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { ConversionReportComponent, DateRangePickerService, MomentService,
    LocalizationService, FileService, CheckboxService, CheckboxFilterPipe,
    ItemValuesPipe, MerchantAccountService, PublisherAccountService,
    CampaignService, SiteService, ReportService, Checkbox,
    ConversionReportConditions, ConversionReport, Item,
    fixedExportHeaders, GoogleChartsService, CategoryService} from '../../../../app';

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
    initCheckboxesAllChecked( array: string[] ): Checkbox[] {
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

};

export class MockReportService {
    getConversionReport( conditions: ConversionReportConditions,  selectedStatuses: Checkbox[],
            selectedMerchants: string, selectedPublishers: string, selectedCampaigns: string,
            selectedSites: string, selectedDeviceTypes: Checkbox[]):
                Observable<ConversionReport[]> { return Observable.of(null) };
};

export class MockGoogleChartsService {

};

describe('ConversionReportComponent Test', () => {
  let underTest: ConversionReportComponent;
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
            { provide: GoogleChartsService, useValue: mockGoogleChartsService }
            ]
    });
  });

  beforeEach(inject([DateRangePickerService, MomentService, LocalizationService,
                 FileService, CheckboxService, CheckboxFilterPipe,
                 ItemValuesPipe, MerchantAccountService, PublisherAccountService,
                 CampaignService, SiteService, ReportService],
                 (dps: DateRangePickerService, ms: MomentService, ls: LocalizationService,
                     fs: FileService, cs: CheckboxService, cfp: CheckboxFilterPipe,
                     ivp: ItemValuesPipe, mas: MerchantAccountService,
                     pas: PublisherAccountService, mcs: CampaignService,
                     pss: SiteService, rs: ReportService, gcs: GoogleChartsService,
                     ctgrys: CategoryService) => {
      underTest = new ConversionReportComponent(dps, ms, ls, fs, cs, cfp, ivp, mas, pas, mcs,
              pss, rs, gcs, ctgrys);
  }));

  it('Method initConditions SHOULD set value to from date and to date WHEN called', () => {
      // given
      let startDateOfThisMonth = '1538319600000'
      let fromDate = '2018-10-01';
      let toDate = '2018-10-17';
      spyOn(mockMomentService, 'getMomentStartDateOfThisMonth').and.returnValue(startDateOfThisMonth);
      spyOn(mockMomentService, 'formatDate').and.returnValue(fromDate);
      spyOn(mockMomentService, 'getDateToday').and.returnValue(toDate);

      // when
      underTest.initConditions();

      // then
      expect(fromDate).toBe(underTest.conditions.fromDate);
      expect(toDate).toBe(underTest.conditions.toDate);

      expect(mockMomentService.getMomentStartDateOfThisMonth).toHaveBeenCalled();
      expect(mockMomentService.formatDate).toHaveBeenCalledWith(startDateOfThisMonth);
      expect(mockMomentService.getDateToday).toHaveBeenCalled();
  });

  it('Method ngOnInit SHOULD set report items WHEN called', () => {
      // given
      let checkboxes = [new Checkbox('a', true)];
      let fromDate = '2018-01-01';
      let toDate = '2018-01-31';
      let dailyReportMaxDays = 180;
      let conditions = new ConversionReportConditions(fromDate, toDate);
      spyOn(underTest, 'getConditions').and.returnValue(conditions);
      spyOn(underTest, 'initConditions').and.stub();
      spyOn(underTest, 'initDateRangePicker').and.stub();
      spyOn(mockCheckboxService, 'initCheckboxesAllChecked').and.returnValue(checkboxes);

      // when
      underTest.ngOnInit();

      // then
      expect(underTest.initConditions).toHaveBeenCalled();
      expect(underTest.initDateRangePicker).toHaveBeenCalledWith(fromDate, toDate, dailyReportMaxDays);
      expect(mockCheckboxService.initCheckboxesAllChecked).toHaveBeenCalledTimes(2);
      expect(underTest.conversionStatuses).toEqual(checkboxes);
      expect(underTest.deviceTypes).toEqual(checkboxes);
  });

  it('Method toggleConversion SHOULD set correct data WHEN given difference value with selectedConversionIndex', () => {
      // given
      let expected = 'index1';

      // when
      underTest.toggleConversion(expected);

      // then
      expect(underTest.selectedConversionIndex).toBe(expected);
  });

  it('Method toggleConversion SHOULD set empty WHEN given same value with selectedConversionIndex', () => {
      // given
      underTest.selectedConversionIndex = 'index1';
      let targetConversionIndex = 'index1';
      let expected = '';

      // when
      underTest.toggleConversion(targetConversionIndex);

      // then
      expect(underTest.selectedConversionIndex).toBe(expected);
  });

  it('Method setTablePageSize SHOULD set correct data WHEN called', () => {
      // given
      let expected = 15;
      spyOn(underTest, 'setPage').and.stub();

      // when
      underTest.setTablePageSize(expected);

      // then
      expect(underTest.currentPageSize).toBe(expected);
      expect(underTest.setPage).toHaveBeenCalledWith(1);
  });

  it('Method setPage SHOULD set correct data WHEN called', () => {
      // given
      let expected = 15;
      spyOn(underTest, 'setCurrentPageData').and.stub();

      // when
      underTest.setPage(expected);

      // then
      expect(underTest.currentPage).toBe(expected);
      expect(underTest.setCurrentPageData).toHaveBeenCalledTimes(1);
  });

  it('Method setCurrentPageData SHOULD set correct current page data WHEN called', () => {
      // given
      underTest.currentPage = 2;
      underTest.currentPageSize = 2;
      let conversion1 = new ConversionReport();
      conversion1.conversionId = 1;
      let conversion2 = new ConversionReport();
      conversion2.conversionId = 2;
      let conversion3 = new ConversionReport();
      conversion3.conversionId = 3;
      let conversion4 = new ConversionReport();
      conversion4.conversionId = 4;
      let conversion5 = new ConversionReport();
      conversion5.conversionId = 5;
      underTest.conversionReports = [conversion1, conversion2, conversion3, conversion4,
                                     conversion5];

      // when
      underTest.setCurrentPageData();

      // then
      expect(underTest.currentPageData).toEqual([conversion3, conversion4]);
  });

  it('Method pageChanged SHOULD call set page WHEN called', () => {
      // given
      let event = { currentPage: 10 };
      spyOn(underTest, 'setPage').and.stub();

      // when
      underTest.pageChanged(event)

      // then
      expect(underTest.setPage).toHaveBeenCalledWith(10);
  });

  it('Method exportConversionReportDataToCSV SHOULD call downloadCSVFile WHEN called', () => {
      // given
      let fromDate = '2018-01-01';
      let toDate = '2018-01-02';
      let fileName = 'ConversionReport_2018-01-01-2018-01-02';
      let conditions: ConversionReportConditions = new ConversionReportConditions(fromDate, toDate);
      let dataWithFlattenedParameters: { [index: number]: Object } = ['test'];
      let dataForExport: { [index: number]: Object } = ['dataForExport'];
      let conversionReports: ConversionReport[];
      spyOn(underTest, 'getConditions').and.returnValue(conditions);
      spyOn(underTest, 'addAllParametersNameToHeader').and.stub();
      spyOn(underTest, 'flattenParametersOf').and.returnValue(dataWithFlattenedParameters);
      spyOn(underTest, 'addHeadersToExportData').and.returnValue(dataForExport);
      spyOn(mockFileService, 'downloadCSVFile').and.stub();

      // when
      underTest.exportConversionReportDataToCSV();

      // then
      expect(underTest.getConditions).toHaveBeenCalled();
      expect(underTest.addAllParametersNameToHeader).toHaveBeenCalledWith(conversionReports);
      expect(underTest.flattenParametersOf).toHaveBeenCalledWith(conversionReports);
      expect(underTest.addHeadersToExportData).toHaveBeenCalledWith(dataWithFlattenedParameters, fixedExportHeaders);
      expect(mockFileService.downloadCSVFile).toHaveBeenCalledWith(dataForExport, fileName);
  });

  it('Method addAllParametersNameToHeader SHOULD set correct data WHEN called', () => {
      // given
      let parameters1: Item[] = [new Item('c1', 'v1')];
      let parameters3: Item[] = [new Item('c3-1', 'v3-1'), new Item('c3-2', 'v3-2')];
      let conversion1 = new ConversionReport();
      conversion1.conversionId = 1;
      conversion1.parameters = parameters1;
      let conversion2 = new ConversionReport();
      conversion2.conversionId = 2;
      let conversion3 = new ConversionReport();
      conversion3.conversionId = 3;
      conversion3.parameters = parameters3;

      // when
      underTest.addAllParametersNameToHeader([conversion1, conversion2, conversion3]);

      // then
      expect(underTest.exportHeaders['conversionId']).toBe('Conversion ID');
      expect(underTest.exportHeaders['status']).toBe('Status');
      expect(underTest.exportHeaders['transactionId']).toBe('Transaction ID');
      expect(underTest.exportHeaders['clickTime']).toBe('Click Time');
      expect(underTest.exportHeaders['conversionTime']).toBe('Conversion Time');
      expect(underTest.exportHeaders['confirmationTime']).toBe('Confirmation Time');
      expect(underTest.exportHeaders['transactionAmount']).toBe('Transaction Amount');
      expect(underTest.exportHeaders['discountAmount']).toBe('Discount Amount');
      expect(underTest.exportHeaders['rewardType']).toBe('Commission Type');
      expect(underTest.exportHeaders['reward']).toBe('Publisher Reward');
      expect(underTest.exportHeaders['atCommission']).toBe('AT Commission');
      expect(underTest.exportHeaders['merchantAgentCommission']).toBe('Merchant Agent Commission');
      expect(underTest.exportHeaders['publisherAgentCommission']).toBe('Publisher Agent Commission');
      expect(underTest.exportHeaders['totalCommission']).toBe('Total Commission');
      expect(underTest.exportHeaders['campaignId']).toBe('Campaign ID');
      expect(underTest.exportHeaders['campaignName']).toBe('Campaign Name');
      expect(underTest.exportHeaders['resultId']).toBe('Campaign Result ID');
      expect(underTest.exportHeaders['resultName']).toBe('Campaign Result Name');
      expect(underTest.exportHeaders['productId']).toBe('Product ID');
      expect(underTest.exportHeaders['productCategoryId']).toBe('Product Category ID');
      expect(underTest.exportHeaders['siteId']).toBe('Publisher Site ID');
      expect(underTest.exportHeaders['siteName']).toBe('Publisher Site Name');
      expect(underTest.exportHeaders['rank']).toBe('Publisher Site Rank');
      expect(underTest.exportHeaders['creativeId']).toBe('Creative ID');
      expect(underTest.exportHeaders['creativeType']).toBe('Creative Type');
      expect(underTest.exportHeaders['creativeGroupId']).toBe('Banner Group ID');
      expect(underTest.exportHeaders['creativeGroupName']).toBe('Banner Group Name');
      expect(underTest.exportHeaders['creativeSize']).toBe('Banner Size');
      expect(underTest.exportHeaders['postbackStatus']).toBe('Postback Status');
      expect(underTest.exportHeaders['postbackErrorCount']).toBe('Postback Error Count');
      expect(underTest.exportHeaders['latestPostbackTime']).toBe('Postback Time');
      expect(underTest.exportHeaders['deviceType']).toBe('Device Type');
      expect(underTest.exportHeaders['pointbackId']).toBe('Publisher Site User ID');
      expect(underTest.exportHeaders['clickReferer']).toBe('Click Referer');
      expect(underTest.exportHeaders['clickUrl']).toBe('Click URL');
      expect(underTest.exportHeaders['clickUserAgent']).toBe('Click User Agent');
      expect(underTest.exportHeaders['c1']).toBe('c1');
      expect(underTest.exportHeaders['c3-1']).toBe('c3-1');
      expect(underTest.exportHeaders['c3-2']).toBe('c3-2');
  });

  it('Method flattenParametersOf SHOULD return correct data WHEN called', () => {
      // given
      let parameters1: Item[] = [new Item('c1', 'v1')];
      let parameters3: Item[] = [new Item('c3-1', 'v3-1'), new Item('c3-2', 'v3-2')];
      let conversion1 = new ConversionReport();
      conversion1.conversionId = 1;
      conversion1.parameters = parameters1;
      let conversion2 = new ConversionReport();
      conversion2.conversionId = 2;
      let conversion3 = new ConversionReport();
      conversion3.conversionId = 3;
      conversion3.parameters = parameters3;

      spyOn(underTest, 'convertReportItem').and.returnValue('ConvertedValue');

      // when
      let actual = underTest.flattenParametersOf([conversion1, conversion2, conversion3]);

      // then
      expect(actual).toEqual([{c1:'v1', conversionId:'ConvertedValue'}, {conversionId:'ConvertedValue'},
                           {'c3-1':'v3-1', 'c3-2':'v3-2', conversionId:'ConvertedValue'}])
      expect(underTest.convertReportItem).toHaveBeenCalledWith(conversion1, 'conversionId');
      expect(underTest.convertReportItem).toHaveBeenCalledWith(conversion2, 'conversionId');
      expect(underTest.convertReportItem).toHaveBeenCalledWith(conversion3, 'conversionId');
  });

  it('Method convertReportItem SHOULD return the value converted by conversionStatusName WHEN given column name is status', () => {
      // given
      let conversion = new ConversionReport();
      conversion.status='APPROVED';

      // when
      let actual = underTest.convertReportItem(conversion, 'status');

      // then
      expect(actual).toEqual('Approved');
  });

  it('Method convertReportItem SHOULD return the value converted by deviceTypeNames WHEN given column name is deviceType', () => {
      // given
      let conversion = new ConversionReport();
      conversion.deviceType='UNKNOWN';

      // when
      let actual = underTest.convertReportItem(conversion, 'deviceType');

      // then
      expect(actual).toEqual('Unknown');
  });

  it('Method convertReportItem SHOULD return conversion data WHEN given column name is not status and deviceType', () => {
      // given
      let conversion = new ConversionReport();
      conversion.conversionId=1;

      // when
      let actual = underTest.convertReportItem(conversion, 'conversionId');

      // then
      expect(actual).toBe(1);
  });

  it('Method addHeadersToExportData SHOULD return correct data WHEN called', () => {
      // given
      let parameters1: Item[] = [new Item('c1', 'v1')];
      let parameters3: Item[] = [new Item('c3-1', 'v3-1'), new Item('c3-2', 'v3-2')];
      let conversion1 = new ConversionReport();
      conversion1.conversionId = 1;
      conversion1.parameters = parameters1;
      let conversion2 = new ConversionReport();
      conversion2.conversionId = 2;
      let conversion3 = new ConversionReport();
      conversion3.conversionId = 3;
      conversion3.parameters = parameters3;

      // when
      let actual = underTest.addHeadersToExportData([{conversionId:1, c1:'v1'}, {conversionId:2},
              {conversionId:3, 'c3-1':'v3-1', 'c3-2':'v3-2'}],
              {conversionId:'Seq Number', c1:'c1', 'c3-1': 'c3-1', 'c3-2':'c3-2'});

      // then
      expect(actual).not.toBeNull();
      expect(actual[0]).toEqual({conversionId:'Seq Number', c1:'c1', 'c3-1': 'c3-1', 'c3-2':'c3-2'});
      expect(actual[1]['conversionId']).toBe(1);
      expect(actual[1]['c1']).toBe('v1');
      expect(actual[1]['c3-1']).toBe(' -- ');
      expect(actual[1]['c3-2']).toBe(' -- ');
      expect(actual[2]['conversionId']).toBe(2);
      expect(actual[2]['c1']).toBe(' -- ');
      expect(actual[2]['c3-1']).toBe(' -- ');
      expect(actual[2]['c3-2']).toBe(' -- ');
      expect(actual[3]['conversionId']).toBe(3);
      expect(actual[3]['c1']).toBe(' -- ');
      expect(actual[3]['c3-1']).toBe('v3-1');
      expect(actual[3]['c3-2']).toBe('v3-2');
  });

  it('Method showReport SHOULD set correct conversion data WHEN not occurred error', () => {
      // given
      let selectedStatuses: Checkbox[] = [new Checkbox('APPROVED', true)];
      underTest.conversionStatuses = selectedStatuses;
      let selectedDeviceTypes: Checkbox[] = [];
      underTest.deviceTypes = selectedDeviceTypes;
      spyOn(mockCheckboxFilterPipe, 'transform').and.callThrough();
      let selectedMerchants = [new Item('', '1')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedPublishers = [new Item('', '2')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedCampaigns = [new Item('', '3')];
      underTest.selectedCampaignNames = selectedCampaigns;
      let selectedSites = [new Item('', '4')];
      underTest.selectedSiteNames = selectedSites;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let conditions = new ConversionReportConditions('2018-01-01', '2018-01-01');
      underTest.conditions = conditions;
      let conversionReports: ConversionReport[] = [new ConversionReport(), new ConversionReport()];
      spyOn(mockReportService, 'getConversionReport').and.returnValue(Observable.of(conversionReports));
      spyOn(underTest, 'setPage').and.stub();

      // when
      underTest.showReport();

      // then
      expect(underTest.conversionReports).toEqual(conversionReports);
      expect(underTest.totalItems).toBe(2);
      expect(underTest.setPage).toHaveBeenCalled();
      expect(underTest.isLoading).toBe(false);
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedDeviceTypes );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions,
          selectedStatuses, '1', '2', '3', '4', selectedDeviceTypes );
  });

  it('Method showReport SHOULD set true on failed WHEN occurred error', () => {
      // given
      let selectedStatuses: Checkbox[] = [new Checkbox('APPROVED', true)];
      underTest.conversionStatuses = selectedStatuses;
      let selectedDeviceTypes: Checkbox[] = [];
      underTest.deviceTypes = selectedDeviceTypes;
      spyOn(mockCheckboxFilterPipe, 'transform').and.callThrough();
      let selectedMerchants = [new Item('', '1')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedPublishers = [new Item('', '2')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedCampaigns = [new Item('', '3')];
      underTest.selectedCampaignNames = selectedCampaigns;
      let selectedSites = [new Item('', '4')];
      underTest.selectedSiteNames = selectedSites;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let conditions = new ConversionReportConditions('2018-01-01', '2018-01-01');
      underTest.conditions = conditions;
      let error = new Error();
      spyOn(mockReportService, 'getConversionReport').and.returnValue(Observable.throw(error));
      spyOn(underTest, 'processError').and.callThrough();

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isLoading ).toBe( false );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedDeviceTypes );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions,
          selectedStatuses, '1', '2', '3', '4', selectedDeviceTypes );
      expect( underTest.processError ).toHaveBeenCalledWith( error );
  });

  /*it('Method showReport SHOULD set false on failed WHEN occurred error and message is campaignsNotFoundErrorMessage', () => {
      // given
      let selectedStatuses: Checkbox[] = [new Checkbox('APPROVED', true)];
      underTest.conversionStatuses = selectedStatuses;
      let selectedDeviceTypes: Checkbox[] = [];
      underTest.deviceTypes = selectedDeviceTypes;
      spyOn(mockCheckboxFilterPipe, 'transform').and.callThrough();
      let selectedMerchants = [new Item('', '1')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedPublishers = [new Item('', '2')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedCampaigns = [new Item('', '3')];
      underTest.selectedCampaignNames = selectedCampaigns;
      let selectedSites = [new Item('', '4')];
      underTest.selectedSiteNames = selectedSites;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let conditions = new ConversionReportConditions('2018-01-01', '2018-01-01');
      underTest.conditions = conditions;
      let response = new Response(new ResponseOptions());
      let expectedJson = { errorMessage: campaignsNotFoundErrorMessage };
      response['json'] = () => expectedJson;
      spyOn(mockReportService, 'getConversionReport').and.returnValue(Observable.throw(response));

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.isLoading ).toBe( false );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedDeviceTypes );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions,
          selectedStatuses, '1', '2', '3', '4', selectedDeviceTypes );
  });

  it('Method showReport SHOULD set false on failed WHEN occurred error and message is sitesNotFoundErrorMessage', () => {
      // given
      let selectedStatuses: Checkbox[] = [new Checkbox('APPROVED', true)];
      underTest.conversionStatuses = selectedStatuses;
      let selectedDeviceTypes: Checkbox[] = [];
      underTest.deviceTypes = selectedDeviceTypes;
      spyOn(mockCheckboxFilterPipe, 'transform').and.callThrough();
      let selectedMerchants = [new Item('', '1')];
      underTest.selectedMerchantNames = selectedMerchants;
      let selectedPublishers = [new Item('', '2')];
      underTest.selectedPublisherNames = selectedPublishers;
      let selectedCampaigns = [new Item('', '3')];
      underTest.selectedCampaignNames = selectedCampaigns;
      let selectedSites = [new Item('', '4')];
      underTest.selectedSiteNames = selectedSites;
      spyOn(mockItemValuesPipe, 'transform').and.callThrough();
      let conditions = new ConversionReportConditions('2018-01-01', '2018-01-01');
      underTest.conditions = conditions;
      let response = new Response(new ResponseOptions());
      let expectedJson = { errorMessage: sitesNotFoundErrorMessage };
      response['json'] = () => expectedJson;
      spyOn(mockReportService, 'getConversionReport').and.returnValue(Observable.throw(response));

      // when
      underTest.showReport();

      // then
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.isLoading ).toBe( false );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedStatuses );
      expect( mockCheckboxFilterPipe.transform ).toHaveBeenCalledWith( selectedDeviceTypes );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedMerchants, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedPublishers, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedCampaigns, '|' );
      expect( mockItemValuesPipe.transform ).toHaveBeenCalledWith( selectedSites, '|' );
      expect( mockReportService.getConversionReport ).toHaveBeenCalledWith( conditions,
          selectedStatuses, '1', '2', '3', '4', selectedDeviceTypes );
  });*/
});

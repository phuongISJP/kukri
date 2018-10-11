import { TestBed, inject } from '@angular/core/testing';
import { ReportService, ApiService, LocalizationService, CheckboxNamesPipe,
    ConversionReportConditions, Checkbox } from '../../../../app';
import { Observable } from "rxjs/Observable";
import { Assert } from '../../../assert';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

export class MockLocalizationService {
    
}

describe('ReportService Test', () => {
    let underTest: ReportService;
    let mockApiService = new MockApiService();
    let mockLocalizationService = new MockLocalizationService();
    let checkboxNamesPipe: CheckboxNamesPipe;
    let timeZone = 'Asia/Ho_Chi_Minh'
    
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [ReportService, CheckboxNamesPipe,
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService}]
        });
    });
    
    beforeEach(inject([ReportService, CheckboxNamesPipe], (
            reportService: ReportService, checkboxNamesPipeInjection: CheckboxNamesPipe) => {
        underTest = reportService;
        checkboxNamesPipe = checkboxNamesPipeInjection;

        spyOn(underTest, 'getTimeZone').and.returnValue(timeZone);
    }));

  it('Method getZonedDateTime SHOULD return correct time WHEN called', () => {
      // given
      let date = '2018-08-01';
      let expected = '2018-08-01T00:00:00+07:00';

      // when
      let actual = underTest.getZonedDateTime('2018-08-01');

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method encodeURIComponent SHOULD return encoded string WHEN called', () => {
      // given
      let str = '2018-08-01T00:00:00+07:00';
      let expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';

      // when
      let actual = underTest.encodeURIComponent(str);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method createDateParameter SHOULD return correct data WHEN called', () => {
      // given
      let date = '2018-08-01';
      let expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';

      // when
      let actual = underTest.createDateParameter('2018-08-01');

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given date condition only', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given date condition only', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given conversion IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.conversionIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&conversionIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given conversion statuses', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [new Checkbox('Pending', true), new Checkbox('Approved', true), 
                              new Checkbox('Rejected', false)];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&conversionStatuses=Pending|Approved|';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given merchant account IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.merchantAccountIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&merchantAccountIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given merchant selected merchants', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedMerchants = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&merchantAccountIds=10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, selectedMerchants,
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given merchant account IDs and selected merchants', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.merchantAccountIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedMerchants = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&merchantAccountIds=1|2|3|10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, selectedMerchants,
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given publisher account IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.publisherAccountIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&publisherAccountIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given selected publishers', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedPublishers = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&publisherAccountIds=10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              selectedPublishers, '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given publisher account IDs and selected publishers', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.publisherAccountIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedPublishers = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&publisherAccountIds=1|2|3|10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              selectedPublishers, '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });
  
  it('Method getConversionReport SHOULD return correct uri WHEN given campaign IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.campaignIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&campaignIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given selected campaigns', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedCampaigns = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&campaignIds=10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', selectedCampaigns, '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given campaign IDs and selected campaigns', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.campaignIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedCampaigns = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&campaignIds=1|2|3|10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', selectedCampaigns, '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given site IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.siteIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&siteIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given selected sites', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedSites = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&siteIds=10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', selectedSites, selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given site IDs and selected sites', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.siteIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let selectedSites = '10|15';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&siteIds=1|2|3|10|15';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', selectedSites, selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given transaction IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.transactionIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&transactionIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given product IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.productIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&productIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given creative IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.creativeIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&creativeIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given result IDs', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.resultIds = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&resultIds=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given ranks', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.ranks = '1\n2\n3';
      let selectedStatuses = [];
      let selectedDeviceTypes = [];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&ranks=1|2|3';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given selected device types', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      let selectedStatuses = [];
      let selectedDeviceTypes = [new Checkbox('Android', true), new Checkbox('PC', false),
                                 new Checkbox('Ios', true)];
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&deviceTypes=Android||Ios';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, '',
              '', '', '', selectedDeviceTypes);

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given all conditions', () => {
      // given
      let conditions: ConversionReportConditions =
          new ConversionReportConditions('2018-07-01', '2018-07-31');
      conditions.conversionIds = '1\n2';
      conditions.merchantAccountIds = '3\n4\n5';
      conditions.publisherAccountIds = '6';
      conditions.campaignIds = '7\n8';
      conditions.siteIds = '9';
      conditions.transactionIds = 'tId1\ntId2\ntId3';
      conditions.productIds = '10\n11\n12';
      conditions.creativeIds = '13';
      conditions.ranks = '14\n15';
      
      let selectedStatuses = [new Checkbox('Pending', true), new Checkbox('Approved', true), 
                              new Checkbox('Rejected', false)];
      let selectedDeviceTypes = [new Checkbox('Android', true), new Checkbox('PC', false),
                                 new Checkbox('Ios', true)];
      let selectedMerchantAccountIds = '100|101';
      let selectedPublisherAccountIds = '102';
      let selectedCampaignIds = '103|104|105';
      let selectedSiteIds = '106';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE'
          + '&conversionIds=1|2&conversionStatuses=Pending|Approved|&merchantAccountIds=3|4|5|100|101'
          + '&publisherAccountIds=6|102&campaignIds=7|8|103|104|105&siteIds=9|106'
          + '&transactionIds=tId1|tId2|tId3&productIds=10|11|12&creativeIds=13&ranks=14|15'
          + '&deviceTypes=Android||Ios';

      // when
      let actual = underTest.getConversionReport(conditions, selectedStatuses, 
          selectedMerchantAccountIds, selectedPublisherAccountIds, selectedCampaignIds,
          selectedSiteIds, selectedDeviceTypes );

      // then
      actual.subscribe(value => {
          Assert.assertSame(expected, value);
      });
  });
});

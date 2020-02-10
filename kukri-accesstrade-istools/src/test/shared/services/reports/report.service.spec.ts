import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    CampaignReportConditions,
    Checkbox,
    CheckboxNamesPipe,
    ConversionReportConditions,
    DailyReportConditions,
    LocalizationService,
    MomentService,
    ReportService,
    SiteReportConditions,
    PublisherOnboardingEmailReportConditions
} from '../../../../app';
import * as momentTz from 'moment-timezone';
import { Observable, of } from 'rxjs';
import { Assert } from '../../../assert';
import * as moment from 'moment';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

export class MockLocalizationService {
    localizeMultiple( messages: string[] ): void {
    }
}

export class MockMomentService {
    addDays( date: string , zoneId: string , duration: number ): string {
        return null;
    }
    getMomentDate( date: string ): any {
        return null;
    }
}

describe('ReportService Test', () => {
    let underTest: ReportService;
    let mockApiService = new MockApiService();
    let mockLocalizationService = new MockLocalizationService();
    let mockMomentService = new MockMomentService();
    let checkboxNamesPipe: CheckboxNamesPipe;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [ReportService, CheckboxNamesPipe,
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MomentService, useValue: mockMomentService } ]
        });
    });

    beforeEach(inject([ReportService, CheckboxNamesPipe], (
            reportService: ReportService, checkboxNamesPipeInjection: CheckboxNamesPipe,
            momentService: MomentService) => {
        underTest = reportService;
        checkboxNamesPipe = checkboxNamesPipeInjection;
    }));

  it('Method encodeURIComponent SHOULD return encoded string WHEN called', () => {
      // given
      let zonedDateTime = '2018-08-01T00:00:00+07:00';
      let expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';

      // when
      let actual = underTest.encodeURIComponent( zonedDateTime );

      // then
      Assert.assertSame( expected, actual );
  });

  it('Method createDateParameter SHOULD return correct data WHEN numberOfDays is set', () => {
      // given
      let date = '2018-08-01';
      let numberOfDays = 1;
      let addedDays = momentTz.parseZone( '2018-08-02T00:00:00+07:00' );
      let expected = '2018%2d08%2d02T00%3A00%3A00%2B07%3A00';
      const zoneId = "Asia/Jakarta";

      spyOn( mockMomentService, 'addDays' ).and.returnValue( addedDays );
      spyOn( underTest, 'encodeURIComponent' ).and.returnValue( expected );

      // when
      let actual = underTest.createDateParameter( date, zoneId, numberOfDays );

      // then
      Assert.assertSame( expected, actual );
      expect( mockMomentService.addDays ).toHaveBeenCalledWith( date, zoneId, numberOfDays);
      expect( underTest.encodeURIComponent ).toHaveBeenCalledWith( addedDays.format() );
  });

  it('Method createDateParameter SHOULD return correct data WHEN numberOfDays is not set', () => {
      // given
      let date = '2018-08-01';
      let addedDays = momentTz.parseZone( '2018-08-01T00:00:00+07:00' );
      let expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      const numberOfDays: number = 0;
      const zoneId = "Asia/Jakarta";

      spyOn( mockMomentService, 'addDays' ).and.returnValue( addedDays );
      spyOn( underTest, 'encodeURIComponent' ).and.returnValue( expected );

      // when
      let actual = underTest.createDateParameter( date, zoneId, numberOfDays );

      // then
      Assert.assertSame( expected, actual );
  });

  it('Method createConversionIdsParameter SHOULD create correct parameters WHEN given conversion IDs', () => {
      // given
      let conversionIds = '1\n2\n3';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'conversionIds=1|2|3' ];

      // when
      underTest.createConversionIdsParameter( conversionIds, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createConversionIdsParameter SHOULD create empty parameters WHEN given empty conversion IDs', () => {
      // given
      let conversionIds = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createConversionIdsParameter( conversionIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedStatusesParameter SHOULD create correct parameters WHEN given selected conversion statuses', () => {
      // given
      let selectedStatuses: Checkbox[] = [ new Checkbox( 'Pending', true ),
                                           new Checkbox( 'Approved', true ),
                                           new Checkbox( 'Rejected', false ) ];
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'conversionStatuses=Pending|Approved|' ];

      // when
      underTest.createSelectedStatusesParameter( selectedStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedStatusesParameter SHOULD create empty parameters WHEN given empty selected conversion statuses', () => {
      // given
      let selectedStatuses: Checkbox[] = [];
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSelectedStatusesParameter( selectedStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createMerchantIdsParameter SHOULD create correct parameters WHEN given merchant IDs and selected merchants', () => {
      // given
      let merchantIds = '1\n2\n3';
      let selectedMerchants = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'merchantIds=1|2|3|10|15' ];

      // when
      underTest.createMerchantIdsParameter( merchantIds, selectedMerchants, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createMerchantIdsParameter SHOULD create correct parameters WHEN given merchant IDs and empty selected merchants', () => {
      // given
      let merchantIds = '1\n2\n3';
      let selectedMerchants = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'merchantIds=1|2|3' ];

      // when
      underTest.createMerchantIdsParameter( merchantIds, selectedMerchants, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createMerchantIdsParameter SHOULD create correct parameters WHEN given empty merchant IDs and selected merchants', () => {
      // given
      let merchantIds = '';
      let selectedMerchants = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'merchantIds=10|15' ];

      // when
      underTest.createMerchantIdsParameter( merchantIds, selectedMerchants, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createMerchantIdsParameter SHOULD create empty parameters WHEN given empty merchant IDs and empty selected merchants', () => {
      // given
      let merchantIds = '';
      let selectedMerchants = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createMerchantIdsParameter( merchantIds, selectedMerchants, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given publisher IDs and selected publishers', () => {
      // given
      let publisherIds = '1\n2\n3';
      let selectedPublishers = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'publisherIds=1|2|3|10|15' ];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given publisher IDs and empty selected publishers', () => {
      // given
      let publisherIds = '1\n2\n3';
      let selectedPublishers = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'publisherIds=1|2|3' ];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given empty publisher IDs and selected publishers', () => {
      // given
      let publisherIds = '';
      let selectedPublishers = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'publisherIds=10|15' ];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create empty parameters WHEN given empty publisher IDs and empty selected publishers',
          () => {
      // given
      let publisherIds = '';
      let selectedPublishers = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given campaign IDs and selected campaigns', () => {
      // given
      let campaignIds = '1\n2\n3';
      let selectedCampaigns = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'campaignIds=1|2|3|10|15' ];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given campaign IDs and empty selected campaigns', () => {
      // given
      let campaignIds = '1\n2\n3';
      let selectedCampaigns = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'campaignIds=1|2|3' ];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given empty campaign IDs and selected campaigns', () => {
      // given
      let campaignIds = '';
      let selectedCampaigns = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'campaignIds=10|15' ];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create empty parameters WHEN given empty campaign IDs and empty selected campaigns', () => {
      // given
      let campaignIds = '';
      let selectedCampaigns = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create correct parameters WHEN given site IDs and selected sites', () => {
      // given
      let siteIds = '1\n2\n3';
      let selectedSites = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'siteIds=1|2|3|10|15' ];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create correct parameters WHEN given site IDs and empty selected sites', () => {
      // given
      let siteIds = '1\n2\n3';
      let selectedSites = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'siteIds=1|2|3' ];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create correct parameters WHEN given empty site IDs and selected sites', () => {
      // given
      let siteIds = '';
      let selectedSites = '10|15';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'siteIds=10|15' ];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create empty parameters WHEN given empty site IDs and empty selected sites', () => {
      // given
      let siteIds = '';
      let selectedSites = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      //
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createVerificationIdsParameter SHOULD create correct parameters WHEN given verification IDs', () => {
      // given
      let verificationIds = '1\n2\n3';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'verificationIds=1|2|3' ];

      // when
      underTest.createVerificationIdsParameter( verificationIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createVerificationIdsParameter SHOULD create empty parameters WHEN given empty verification IDs', () => {
      // given
      let verificationIds = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createVerificationIdsParameter( verificationIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createProductIdsParameter SHOULD create correct parameters WHEN given product IDs', () => {
      // given
      let productIds = '1\n2\n3';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'productIds=1|2|3' ];

      // when
      underTest.createProductIdsParameter( productIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createProductIdsParameter SHOULD create empty parameters WHEN given empty product IDs', () => {
      // given
      let productIds = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createProductIdsParameter( productIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCreativeIdsParameter SHOULD create correct parameters WHEN given creative IDs', () => {
      // given
      let creativeIds = '1\n2\n3';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'creativeIds=1|2|3' ];

      // when
      underTest.createCreativeIdsParameter( creativeIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCreativeIdsParameter SHOULD create empty parameters WHEN given empty creative IDs', () => {
      // given
      let creativeIds = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createCreativeIdsParameter( creativeIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createResultIdsParameter SHOULD create correct paramters WHEN given result IDs', () => {
      // given
      let resultIds = '1\n2\n3';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'resultIds=1|2|3' ];

      // when
      underTest.createResultIdsParameter( resultIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createResultIdsParameter SHOULD create empty paramters WHEN given empty result IDs', () => {
      // given
      let resultIds = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createResultIdsParameter( resultIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createRanksParameter SHOULD create correct parameters WHEN given ranks', () => {
      // given
      let ranks = '1\n2\n3';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'ranks=1|2|3' ];

      // when
      underTest.createRanksParameter( ranks, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createRanksParameter SHOULD create empty parameters WHEN given empty ranks', () => {
      // given
      let ranks = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createRanksParameter( ranks, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createDeviceTypesParameter SHOULD create correct parameters WHEN given selected device types', () => {
      // given
      let selectedDeviceTypes: Checkbox[] = [ new Checkbox( 'Android', true ),
                                              new Checkbox( 'PC', false ),
                                              new Checkbox( 'Ios', true )];
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'deviceTypes=Android||Ios' ];

      // when
      underTest.createDeviceTypesParameter( selectedDeviceTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteTypesParameter SHOULD create correct paramters WHEN given selected site types', () => {
      // given
      let selectedSiteTypes: string = 'PORTAL';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'siteTypes=PORTAL' ];

      // when
      underTest.createSiteTypesParameter( selectedSiteTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteTypesParameter SHOULD create correct paramters WHEN given empty site types', () => {
      // given
      let selectedSiteTypes: string = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSiteTypesParameter(selectedSiteTypes, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteCategoriesParameter SHOULD create correct paramters WHEN given selected site categories', () => {
      // given
      let selectedSiteCategories: string = '0|1';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'siteCategories=0|1' ];

      // when
      underTest.createSiteCategoriesParameter(selectedSiteCategories, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteCategoriesParameter SHOULD create correct paramters WHEN given empty site categories', () => {
      // given
      let selectedSiteCategories: string = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSiteCategoriesParameter(selectedSiteCategories, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignTypesParameter SHOULD create correct parameters WHEN given selected campaign types', () => {
      // given
      let selectedCampaignTypes: Checkbox[] = [ new Checkbox( 'CPA', true ),
                                                new Checkbox( 'CPC', true ),
                                                new Checkbox( 'CPL', false ) ];
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'campaignTypes=CPA|CPC|' ];

      // when
      underTest.createSelectedCampaignTypesParameter( selectedCampaignTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignTypesParameter SHOULD create correct parameters WHEN given empty campaign types', () => {
      // given
      let selectedCampaignTypes: Checkbox[] = [];
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSelectedCampaignTypesParameter( selectedCampaignTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignCategoriesParameter SHOULD create correct parameters WHEN given selected campaign categories', () => {
      // given
      let selectedCampaignCategories: string = '6|7|8';
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'campaignCategories=6|7|8' ];

      // when
      underTest.createCampaignCategoriesParameter( selectedCampaignCategories, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignCategoriesParameter SHOULD create correct parameters WHEN given empty campaign categories', () => {
      // given
      let selectedCampaignCategories: string = '';
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createCampaignCategoriesParameter( selectedCampaignCategories, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignStatusesParameter SHOULD create correct parameters WHEN given selected campaign statuses', () => {
      // given
      let selectedCampaignStatuses: Checkbox[] = [ new Checkbox( 'RUNNING', true ),
                                                new Checkbox( 'PAUSED', true ),
                                                new Checkbox( 'TERMINATED', false ) ];
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'campaignStatuses=RUNNING|PAUSED|' ];

      // when
      underTest.createSelectedCampaignStatusesParameter( selectedCampaignStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignStatusesParameter SHOULD create correct parameters WHEN given empty campaign statuses', () => {
      // given
      let selectedCampaignStatuses: Checkbox[] = [];
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSelectedCampaignStatusesParameter( selectedCampaignStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createCountryCodeParameter SHOULD create correct parameters WHEN given selected country code is valid', () => {
      // given
      let countryCode: string = "SG";
      let expected: string[] = ['countryCode=SG'];
      let parameters: string[] = [];

      // when
      underTest.createCountryCodeParameter( countryCode, parameters );

       // then
      expect( expected ).toEqual( parameters );
    } );

    it( 'Method createCountryCodeParameter SHOULD create correct parameters WHEN given selected country code is empty', () => {
        // given
        let countryCode: string = "";
        let expected: string[] = [];
        let parameters: string[] = [];

        // when
        underTest.createCountryCodeParameter( countryCode, parameters );

        // then
        expect( expected ).toEqual( parameters );
    } );

    it('Method createSelectedPublisherAgencyIdParameter SHOULD create correct parameters WHEN publisher agency ID is greater than zero', () => {
      // given
      let selectedPublisherAgencyID: number = 1;
      let parameters: string[] = [];
      let expectedParameters: string[] = [ 'publisherAgencyId=1' ];

      // when
      underTest.createSelectedPublisherAgencyIdParameter( selectedPublisherAgencyID, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedPublisherAgencyIdParameter SHOULD create correct parameters WHEN publisher agency ID is less than one', () => {
      // given
      let selectedPublisherAgencyID: number = 0;
      let parameters: string[] = [];
      let expectedParameters: string[] = [];

      // when
      underTest.createSelectedPublisherAgencyIdParameter( selectedPublisherAgencyID, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
      // given
      let fromDate = '2018-07-01';
      let toDate = '2018-07-31';
      let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      let toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
      let conditions: ConversionReportConditions =
          new ConversionReportConditions( fromDate, toDate );
      let selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      let selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      let selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      let selectedSites = '';
      conditions.selectedSites = selectedSites;
      let selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      let selectedDeviceTypes = [];
      conditions.selectedDeviceTypes = selectedDeviceTypes;
      conditions.selectedCountryCode = 'SG';
      const zoneId = "Asia/Singapore";
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
      let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONVERSION_DATE'];

      spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
          if ( arg === fromDate ) {
              return fromDateParameter;
          } else if ( arg === toDate ) {
              return toDateParameter;
          }
      });
      spyOn( underTest, 'createConversionIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createVerificationIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createProductIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCreativeIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createResultIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createRanksParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createDeviceTypesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedPublisherAgencyIdParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCountryCodeParameter' ).and.returnValue( parameters );

      // when
      let actual = underTest.getConversionReport( conditions, zoneId );

      // then
      actual.subscribe( value => {
          Assert.assertSame( expected, value );
      });

      expect( underTest.createDateParameter ).toHaveBeenCalledTimes( 2 );
      expect( underTest.createConversionIdsParameter ).toHaveBeenCalledWith( conditions.conversionIds, parameters );
      expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
      expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
      expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
      expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
      expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
      expect( underTest.createVerificationIdsParameter ).toHaveBeenCalledWith( conditions.verificationIds, parameters );
      expect( underTest.createProductIdsParameter ).toHaveBeenCalledWith( conditions.productIds, parameters );
      expect( underTest.createCreativeIdsParameter ).toHaveBeenCalledWith( conditions.creativeIds, parameters );
      expect( underTest.createResultIdsParameter ).toHaveBeenCalledWith( conditions.resultIds, parameters );
      expect( underTest.createRanksParameter ).toHaveBeenCalledWith( conditions.ranks, parameters );
      expect( underTest.createDeviceTypesParameter ).toHaveBeenCalledWith( selectedDeviceTypes, parameters );
      expect( underTest.createSelectedPublisherAgencyIdParameter ).toHaveBeenCalledWith( conditions.publisherAgencyId, parameters );
      expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
      // given
      let fromDate = '2018-07-01';
      let toDate = '2018-07-31';
      let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      let toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
      let conditions: ConversionReportConditions =
          new ConversionReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
      let selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      let selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      let selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      let selectedSites = '';
      conditions.selectedSites = selectedSites;
      let selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      let selectedDeviceTypes = [];
      conditions.selectedDeviceTypes = selectedDeviceTypes;
      conditions.selectedCountryCode = 'SG';
      const zoneId = 'Asia/Singapore';
      let expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
      let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONFIRMATION_DATE'];

      spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
          if ( arg === fromDate ) {
              return fromDateParameter;
          } else if ( arg === toDate ) {
              return toDateParameter;
          }
      });
      spyOn( underTest, 'createConversionIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createVerificationIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createProductIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCreativeIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createResultIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createRanksParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createDeviceTypesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedPublisherAgencyIdParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCountryCodeParameter' ).and.returnValue( parameters );

      // when
      let actual = underTest.getConversionReport( conditions, zoneId );

      // then
      actual.subscribe( value => {
          Assert.assertSame( expected, value );
      });

      expect( underTest.createConversionIdsParameter ).toHaveBeenCalledWith( conditions.conversionIds, parameters );
      expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
      expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
      expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
      expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
      expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
      expect( underTest.createVerificationIdsParameter ).toHaveBeenCalledWith( conditions.verificationIds, parameters );
      expect( underTest.createProductIdsParameter ).toHaveBeenCalledWith( conditions.productIds, parameters );
      expect( underTest.createCreativeIdsParameter ).toHaveBeenCalledWith( conditions.creativeIds, parameters );
      expect( underTest.createResultIdsParameter ).toHaveBeenCalledWith( conditions.resultIds, parameters );
      expect( underTest.createRanksParameter ).toHaveBeenCalledWith( conditions.ranks, parameters );
      expect( underTest.createDeviceTypesParameter ).toHaveBeenCalledWith( selectedDeviceTypes, parameters );
      expect( underTest.createSelectedPublisherAgencyIdParameter ).toHaveBeenCalledWith( conditions.publisherAgencyId, parameters );
      expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
  });

  it('Method getCampaignReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
      // given
      let fromDate = '2018-07-01';
      let toDate = '2018-07-31';
      let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      let conditions: CampaignReportConditions =
          new CampaignReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONVERSION_DATE';
      let selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      let selectedSites = '';
      conditions.selectedSites = selectedSites;
      let selectedSiteTypes = '';
      conditions.selectedSiteTypes = selectedSiteTypes;
      let selectedSiteCategories = '';
      conditions.selectedSiteCategories = selectedSiteCategories;
      let selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      let selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      let selectedCampaignTypes = [];
      conditions.selectedCampaignTypes = selectedCampaignTypes;
      let selectedCampaignCategories = '';
      conditions.selectedCampaignCategories = selectedCampaignCategories;
      let selectedCampaignStatuses = [];
      conditions.selectedCampaignStatuses = selectedCampaignStatuses;
      let selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      let expected = '/v1/staff/reports/campaign?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
      let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONVERSION_DATE'];
      const zoneId = 'Asia/Singapore';

      spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
          if ( arg === fromDate ) {
              return fromDateParameter;
          } else if ( arg === toDate ) {
              return toDateParameter;
          }
      });
      spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteTypesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteCategoriesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCampaignCategoriesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );

      // when
      let actual = underTest.getCampaignReport( conditions, zoneId );

      // then
      actual.subscribe( value => {
          Assert.assertSame( expected, value );
      });

      expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
      expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
      expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( selectedSiteTypes, parameters );
      expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( selectedSiteCategories, parameters );
      expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
      expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
      expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( selectedCampaignTypes, parameters );
      expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( selectedCampaignCategories, parameters );
      expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( selectedCampaignStatuses, parameters );
      expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
  });

  it('Method getCampaignReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
      // given
      let fromDate = '2018-07-01';
      let toDate = '2018-07-31';
      let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      let conditions: CampaignReportConditions =
          new CampaignReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
      let selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      let selectedSites = '';
      conditions.selectedSites = selectedSites;
      let selectedSiteTypes = '';
      conditions.selectedSiteTypes = selectedSiteTypes;
      let selectedSiteCategories = '';
      conditions.selectedSiteCategories = selectedSiteCategories;
      let selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      let selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      let selectedCampaignTypes = [];
      conditions.selectedCampaignTypes = selectedCampaignTypes;
      let selectedCampaignCategories = '';
      conditions.selectedCampaignCategories = selectedCampaignCategories;
      let selectedCampaignStatuses = [];
      conditions.selectedCampaignStatuses = selectedCampaignStatuses;
      let selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      let expected = '/v1/staff/reports/campaign?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
      let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONFIRMATION_DATE'];
      const zoneId = 'Asia/Singapore';

      spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
          if ( arg === fromDate ) {
              return fromDateParameter;
          } else if ( arg === toDate ) {
              return toDateParameter;
          }
      });
      spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteTypesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSiteCategoriesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createCampaignCategoriesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.returnValue( parameters );
      spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );

      // when
      let actual = underTest.getCampaignReport( conditions, zoneId );

      // then
      actual.subscribe( value => {
          Assert.assertSame( expected, value );
      });

      expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
      expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
      expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( selectedSiteTypes, parameters );
      expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( selectedSiteCategories, parameters );
      expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
      expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
      expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( selectedCampaignTypes, parameters );
      expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( selectedCampaignCategories, parameters );
      expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( selectedCampaignStatuses, parameters );
      expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
  });

  it('Method getDailyReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
      // given
      let fromDate = '2018-07-01';
      let toDate = '2018-07-31';
      let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      let conditions: DailyReportConditions =
          new DailyReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONVERSION_DATE';
      conditions.selectedStatuses = [];
      conditions.selectedPublisherIds = '';
      conditions.selectedMerchantIds = '';
      conditions.selectedSiteIds = '';
      conditions.selectedCampaignIds = '';
      conditions.selectedCampaignTypes = [];
      conditions.selectedCampaignCategories = '';
      conditions.selectedCampaignStatuses = [];
      let expected = '/v1/staff/reports/daily?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
      let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONVERSION_DATE'];
      let zoneId = 'Asia/Singapore';

      spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
          if ( arg === fromDate ) {
              return fromDateParameter;
          } else if ( arg === toDate ) {
              return toDateParameter;
          }
      });
      spyOn( underTest, 'createSelectedStatusesParameter' ).and.stub();
      spyOn( underTest, 'createPublisherIdsParameter' ).and.stub();
      spyOn( underTest, 'createMerchantIdsParameter' ).and.stub();
      spyOn( underTest, 'createSiteIdsParameter' ).and.stub();
      spyOn( underTest, 'createSiteTypesParameter' ).and.stub();
      spyOn( underTest, 'createSiteCategoriesParameter' ).and.stub();
      spyOn( underTest, 'createCampaignIdsParameter' ).and.stub();
      spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.stub();
      spyOn( underTest, 'createCampaignCategoriesParameter' ).and.stub();
      spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.stub();
      spyOn( underTest, 'createCountryCodeParameter' ).and.stub();

      // when
      let actual = underTest.getDailyReport( conditions, zoneId );

      // then
      actual.subscribe( value => {
          Assert.assertSame( expected, value );
      });

      expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( conditions.selectedStatuses, parameters );
      expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, conditions.selectedPublisherIds, parameters );
      expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, conditions.selectedMerchantIds, parameters );
      expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, conditions.selectedSiteIds, parameters );
      expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( conditions.selectedSiteTypes, parameters );
      expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedSiteCategories, parameters );
      expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, conditions.selectedCampaignIds, parameters );
      expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignTypes, parameters );
      expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignCategories, parameters );
      expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignStatuses, parameters );
      expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
  });

  it('Method getDailyReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
      // given
      let fromDate = '2018-07-01';
      let toDate = '2018-07-31';
      let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      let conditions: DailyReportConditions =
          new DailyReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
      conditions.selectedStatuses = [];
      conditions.selectedPublisherIds = '';
      conditions.selectedMerchantIds = '';
      conditions.selectedSiteIds = '';
      conditions.selectedCampaignIds = '';
      conditions.selectedCampaignTypes = [];
      conditions.selectedCampaignCategories = '';
      conditions.selectedCampaignStatuses = [];
      let expected = '/v1/staff/reports/daily?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
      let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONFIRMATION_DATE'];
      const zoneId = 'Asia/Singapore';

      spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
          if ( arg === fromDate ) {
              return fromDateParameter;
          } else if ( arg === toDate ) {
              return toDateParameter;
          }
      });
      spyOn( underTest, 'createSelectedStatusesParameter' ).and.stub();
      spyOn( underTest, 'createPublisherIdsParameter' ).and.stub();
      spyOn( underTest, 'createMerchantIdsParameter' ).and.stub();
      spyOn( underTest, 'createSiteIdsParameter' ).and.stub();
      spyOn( underTest, 'createSiteTypesParameter' ).and.stub();
      spyOn( underTest, 'createSiteCategoriesParameter' ).and.stub();
      spyOn( underTest, 'createCampaignIdsParameter' ).and.stub();
      spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.stub();
      spyOn( underTest, 'createCampaignCategoriesParameter' ).and.stub();
      spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.stub();
      spyOn( underTest, 'createCountryCodeParameter' ).and.stub();

      // when
      let actual = underTest.getDailyReport( conditions, zoneId );

      // then
      actual.subscribe( value => {
          Assert.assertSame( expected, value );
      });

      expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( conditions.selectedStatuses, parameters );
      expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, conditions.selectedPublisherIds, parameters );
      expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, conditions.selectedMerchantIds, parameters );
      expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, conditions.selectedSiteIds, parameters );
      expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( conditions.selectedSiteTypes, parameters );
      expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedSiteCategories, parameters );
      expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, conditions.selectedCampaignIds, parameters );
      expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignTypes, parameters );
      expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignCategories, parameters );
      expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignStatuses, parameters );
      expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
  });

    it( 'Method getSiteReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        let conditions: SiteReportConditions =
            new SiteReportConditions( fromDate, toDate );

        conditions.selectedPeriodBase = 'CONVERSION_DATE';
        conditions.selectedSiteTypes = 'SiteType';
        conditions.selectedSiteCategories = 'SiteCategory';
        conditions.selectedCampaignTypes = [new Checkbox('CampaignType', true)];
        conditions.selectedCampaignCategories = 'CampaignCategory';
        conditions.selectedCampaignStatuses = [new Checkbox('CampaignStatus', true)];
        conditions.selectedStatuses = [new Checkbox('ConversionStatus', true)];
        conditions.selectedCountryCode = "SG";
        let expected = '/v1/staff/reports/site?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
        let parameters: string[] = [ 'fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
            'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
            'periodBase=CONVERSION_DATE' ];
        const zoneId = 'Asia/Singapore';

        spyOn( underTest, 'createSelectedStatusesParameter' ).and.stub();
        spyOn( underTest, 'createSiteTypesParameter' ).and.stub();
        spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.stub();
        spyOn( underTest, 'createCampaignCategoriesParameter' ).and.stub();
        spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.stub();
        spyOn( underTest, 'createSiteCategoriesParameter' ).and.stub();
        spyOn( underTest, 'createSelectedPublisherAgencyIdParameter' ).and.stub();
        spyOn( underTest, 'createCountryCodeParameter').and.stub();

        spyOn( underTest, 'createDateParameter' ).and.callFake( function ( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        } );

        // when
        let actual = underTest.getSiteReport( conditions, zoneId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );

        expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( conditions.selectedSiteTypes, parameters );
        expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedSiteCategories, parameters );
        expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignTypes, parameters );
        expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignCategories, parameters );
        expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignStatuses, parameters );
        expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( conditions.selectedStatuses, parameters );
        expect( underTest.createSelectedPublisherAgencyIdParameter ).toHaveBeenCalledWith( conditions.publisherAgencyId, parameters );
        expect( underTest.createCountryCodeParameter).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
    } );

    it( 'Method getSiteReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        let conditions: SiteReportConditions =
            new SiteReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
        conditions.selectedSiteTypes = 'SiteType';
        conditions.selectedSiteCategories = 'SiteCategory';
        conditions.selectedCampaignTypes = [new Checkbox('CampaignType', true)];
        conditions.selectedCampaignCategories = 'CampaignCategory';
        conditions.selectedCampaignStatuses = [new Checkbox('CampaignStatus', true)];
        conditions.selectedStatuses = [new Checkbox('ConversionStatus', true)];
        conditions.selectedCountryCode = "SG";
        let expected = '/v1/staff/reports/site?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
        let parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
            'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
            'periodBase=CONFIRMATION_DATE'];
        const zoneId = 'Asia/Singapore';
        
        spyOn( underTest, 'createSelectedStatusesParameter' ).and.stub();
        spyOn( underTest, 'createSiteTypesParameter' ).and.stub();
        spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.stub();
        spyOn( underTest, 'createCampaignCategoriesParameter' ).and.stub();
        spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.stub();
        spyOn( underTest, 'createSiteCategoriesParameter' ).and.stub();
        spyOn( underTest, 'createSelectedPublisherAgencyIdParameter' ).and.stub();
        spyOn( underTest, 'createCountryCodeParameter').and.stub();

        spyOn( underTest, 'createDateParameter' ).and.callFake( function ( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        } );

        // when
        let actual = underTest.getSiteReport( conditions, zoneId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
        expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( conditions.selectedSiteTypes, parameters );
        expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedSiteCategories, parameters );
        expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignTypes, parameters );
        expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignCategories, parameters );
        expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( conditions.selectedCampaignStatuses, parameters );
        expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( conditions.selectedStatuses, parameters );
        expect( underTest.createSelectedPublisherAgencyIdParameter ).toHaveBeenCalledWith( conditions.publisherAgencyId, parameters );
        expect( underTest.createCountryCodeParameter).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
    } );

    it( 'Method roundNumericReportData SHOULD return correct rounded number WHEN called', () => {
        // given
        let report: { [index: number]: Object } = {
            0: {
                conversionId: 123456, id: 'someProductId',
                rate: 15.12345, productConversionId: 123456
            }
        };
        let fractionalDigitCountInExportedReport: number = 4;

        // when
        underTest.roundNumericReportData( report, fractionalDigitCountInExportedReport );

        // then
        expect( report[0]['id'] ).toBe( 'someProductId' );
        expect( report[0]['rate'] ).toBe( '15.1235' );
        expect( report[0]['productConversionId'] ).toBe( 123456 );
        expect( report[0]['conversionId'] ).toBe( 123456 );
    });

    it( 'Method getPublisherOnboardingEmailReport SHOULD return correct uri number WHEN called', () => {
        // given
        const fromDate = '2018-07-01';
        const toDate = '2018-07-31';
        const fromDateParameter = '2018%2d07%2d01';
        const toDateParameter = '2018%2d08%2d01';
        const toMomentDate = moment( toDate );
        const conditions: PublisherOnboardingEmailReportConditions =
            new PublisherOnboardingEmailReportConditions( fromDate, toDate );
        conditions.publisherAgencyId = 1;
        conditions.countryCode = 'SG';
        const expected = '/v1/staff/reports/email?'
            + 'fromDate=2018%2d07%2d01&toDate=2018%2d08%2d01&emailTypes=PUBLISHER_ONBOARDING_WELCOME,'
            + 'PUBLISHER_ONBOARDING_DAY1,PUBLISHER_ONBOARDING_DAY2,PUBLISHER_ONBOARDING_DAY3,'
            + 'PUBLISHER_ONBOARDING_DAY4,PUBLISHER_ONBOARDING_DAY5,PUBLISHER_ONBOARDING_DAY6,'
            + 'PUBLISHER_ONBOARDING_DAY7&publisherAgencyId=1&countryCode=SG';
        spyOn(mockMomentService, 'getMomentDate').and.returnValue( toMomentDate );

        // when
        const actual = underTest.getPublisherOnboardingEmailReport(conditions);

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    });
    
    it('Method sendConversionReportToSQSForDownloading SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        let toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
        let conditions: ConversionReportConditions =
            new ConversionReportConditions( fromDate, toDate );
        let selectedMerchants = '';
        conditions.selectedMerchants = selectedMerchants;
        let selectedPublishers = '';
        conditions.selectedPublishers = selectedPublishers;
        let selectedCampaigns = '';
        conditions.selectedCampaigns = selectedCampaigns;
        let selectedSites = '';
        conditions.selectedSites = selectedSites;
        let selectedStatuses = [];
        conditions.selectedStatuses = selectedStatuses;
        let selectedDeviceTypes = [];
        conditions.selectedDeviceTypes = selectedDeviceTypes;
        conditions.selectedCountryCode = 'SG';
        let staffId = '100';
        let type = 'CONVERSION';
        const zoneId = "Asia/Singapore";
        let expected = '/v1/staff/reports/send-conversion-report-to-sqs?type=CONVERSION&fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&staffId=100&periodBase=CONVERSION_DATE';
        let parameters: string[] = ['type=CONVERSION',
                                    'fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                    'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
                                    'staffId=100',
                                    'periodBase=CONVERSION_DATE'];

        spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createConversionIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createVerificationIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createProductIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCreativeIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createResultIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createRanksParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createDeviceTypesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedPublisherAgencyIdParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCountryCodeParameter' ).and.returnValue( parameters );

        // when
        let actual = underTest.sendConversionReportToSQSForDownloading(conditions, type, staffId, zoneId);

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });

        expect( underTest.createDateParameter ).toHaveBeenCalledTimes( 2 );
        expect( underTest.createConversionIdsParameter ).toHaveBeenCalledWith( conditions.conversionIds, parameters );
        expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
        expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
        expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
        expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
        expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
        expect( underTest.createVerificationIdsParameter ).toHaveBeenCalledWith( conditions.verificationIds, parameters );
        expect( underTest.createProductIdsParameter ).toHaveBeenCalledWith( conditions.productIds, parameters );
        expect( underTest.createCreativeIdsParameter ).toHaveBeenCalledWith( conditions.creativeIds, parameters );
        expect( underTest.createResultIdsParameter ).toHaveBeenCalledWith( conditions.resultIds, parameters );
        expect( underTest.createRanksParameter ).toHaveBeenCalledWith( conditions.ranks, parameters );
        expect( underTest.createDeviceTypesParameter ).toHaveBeenCalledWith( selectedDeviceTypes, parameters );
        expect( underTest.createSelectedPublisherAgencyIdParameter ).toHaveBeenCalledWith( conditions.publisherAgencyId, parameters );
        expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
    });
    
    it('Method sendConversionReportToSQSForDownloading SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        let toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
        let conditions: ConversionReportConditions =
            new ConversionReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
        let selectedMerchants = '';
        conditions.selectedMerchants = selectedMerchants;
        let selectedPublishers = '';
        conditions.selectedPublishers = selectedPublishers;
        let selectedCampaigns = '';
        conditions.selectedCampaigns = selectedCampaigns;
        let selectedSites = '';
        conditions.selectedSites = selectedSites;
        let selectedStatuses = [];
        conditions.selectedStatuses = selectedStatuses;
        let selectedDeviceTypes = [];
        conditions.selectedDeviceTypes = selectedDeviceTypes;
        conditions.selectedCountryCode = 'SG';
        const zoneId = 'Asia/Singapore';
        let staffId = '100';
        let type = 'CONVERSION';
        let expected = '/v1/staff/reports/send-conversion-report-to-sqs?type=CONVERSION&fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&staffId=100&periodBase=CONFIRMATION_DATE';
        let parameters: string[] = ['type=CONVERSION',
                                    'fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                    'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
                                    'staffId=100',
                                    'periodBase=CONFIRMATION_DATE'];

        spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createConversionIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createVerificationIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createProductIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCreativeIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createResultIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createRanksParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createDeviceTypesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedPublisherAgencyIdParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCountryCodeParameter' ).and.returnValue( parameters );
        
        // when
        let actual = underTest.sendConversionReportToSQSForDownloading( conditions, type, staffId, zoneId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });

        expect( underTest.createConversionIdsParameter ).toHaveBeenCalledWith( conditions.conversionIds, parameters );
        expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
        expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
        expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
        expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
        expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
        expect( underTest.createVerificationIdsParameter ).toHaveBeenCalledWith( conditions.verificationIds, parameters );
        expect( underTest.createProductIdsParameter ).toHaveBeenCalledWith( conditions.productIds, parameters );
        expect( underTest.createCreativeIdsParameter ).toHaveBeenCalledWith( conditions.creativeIds, parameters );
        expect( underTest.createResultIdsParameter ).toHaveBeenCalledWith( conditions.resultIds, parameters );
        expect( underTest.createRanksParameter ).toHaveBeenCalledWith( conditions.ranks, parameters );
        expect( underTest.createDeviceTypesParameter ).toHaveBeenCalledWith( selectedDeviceTypes, parameters );
        expect( underTest.createSelectedPublisherAgencyIdParameter ).toHaveBeenCalledWith( conditions.publisherAgencyId, parameters );
        expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
    });
    
    it('Method sendCampaignReportToSQSForDownloading SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        let conditions: CampaignReportConditions =
            new CampaignReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CONVERSION_DATE';
        let selectedPublishers = '';
        conditions.selectedPublishers = selectedPublishers;
        let selectedSites = '';
        conditions.selectedSites = selectedSites;
        let selectedSiteTypes = '';
        conditions.selectedSiteTypes = selectedSiteTypes;
        let selectedSiteCategories = '';
        conditions.selectedSiteCategories = selectedSiteCategories;
        let selectedMerchants = '';
        conditions.selectedMerchants = selectedMerchants;
        let selectedCampaigns = '';
        conditions.selectedCampaigns = selectedCampaigns;
        let selectedCampaignTypes = [];
        conditions.selectedCampaignTypes = selectedCampaignTypes;
        let selectedCampaignCategories = '';
        conditions.selectedCampaignCategories = selectedCampaignCategories;
        let selectedCampaignStatuses = [];
        conditions.selectedCampaignStatuses = selectedCampaignStatuses;
        let selectedStatuses = [];
        conditions.selectedStatuses = selectedStatuses;
        let expected = '/v1/staff/reports/send-campaign-report-to-sqs?type=CAMPAIGN&fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&staffId=100&periodBase=CONVERSION_DATE';
        let parameters: string[] = ['type=CAMPAIGN',
                                    'fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                    'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
                                    'staffId=100',
                                    'periodBase=CONVERSION_DATE'];
        const zoneId = 'Asia/Singapore';
        let staffId = '100';
        let type = 'CAMPAIGN';

        spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteTypesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteCategoriesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCampaignCategoriesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );

        // when
        let actual = underTest.sendCampaignReportToSQSForDownloading( conditions, type, staffId, zoneId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });

        expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
        expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
        expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( selectedSiteTypes, parameters );
        expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( selectedSiteCategories, parameters );
        expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
        expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
        expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( selectedCampaignTypes, parameters );
        expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( selectedCampaignCategories, parameters );
        expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( selectedCampaignStatuses, parameters );
        expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
    });
    
    it('Method sendCampaignReportToSQSForDownloading SHOULD return correct uri WHEN given date condition only and period base is CAMPAIGN_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        let toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        let conditions: CampaignReportConditions =
            new CampaignReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CAMPAIGN_DATE';
        let selectedPublishers = '';
        conditions.selectedPublishers = selectedPublishers;
        let selectedSites = '';
        conditions.selectedSites = selectedSites;
        let selectedSiteTypes = '';
        conditions.selectedSiteTypes = selectedSiteTypes;
        let selectedSiteCategories = '';
        conditions.selectedSiteCategories = selectedSiteCategories;
        let selectedMerchants = '';
        conditions.selectedMerchants = selectedMerchants;
        let selectedCampaigns = '';
        conditions.selectedCampaigns = selectedCampaigns;
        let selectedCampaignTypes = [];
        conditions.selectedCampaignTypes = selectedCampaignTypes;
        let selectedCampaignCategories = '';
        conditions.selectedCampaignCategories = selectedCampaignCategories;
        let selectedCampaignStatuses = [];
        conditions.selectedCampaignStatuses = selectedCampaignStatuses;
        let selectedStatuses = [];
        conditions.selectedStatuses = selectedStatuses;
        let expected = '/v1/staff/reports/send-campaign-report-to-sqs?type=CAMPAIGN&fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&staffId=100&periodBase=CAMPAIGN_DATE';
        let parameters: string[] = ['type=CAMPAIGN',
                                    'fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                    'toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00',
                                    'staffId=100',
                                    'periodBase=CAMPAIGN_DATE'];
        const zoneId = 'Asia/Singapore';
        let staffId = '100';
        let type = 'CAMPAIGN';

        spyOn( underTest, 'createDateParameter' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createPublisherIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteTypesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSiteCategoriesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createMerchantIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCampaignIdsParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedCampaignTypesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createCampaignCategoriesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedCampaignStatusesParameter' ).and.returnValue( parameters );
        spyOn( underTest, 'createSelectedStatusesParameter' ).and.returnValue( parameters );

        // when
        let actual = underTest.sendCampaignReportToSQSForDownloading( conditions, type, staffId, zoneId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        });

        expect( underTest.createPublisherIdsParameter ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers, parameters );
        expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, selectedSites, parameters );
        expect( underTest.createSiteTypesParameter ).toHaveBeenCalledWith( selectedSiteTypes, parameters );
        expect( underTest.createSiteCategoriesParameter ).toHaveBeenCalledWith( selectedSiteCategories, parameters );
        expect( underTest.createMerchantIdsParameter ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants, parameters );
        expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns, parameters );
        expect( underTest.createSelectedCampaignTypesParameter ).toHaveBeenCalledWith( selectedCampaignTypes, parameters );
        expect( underTest.createCampaignCategoriesParameter ).toHaveBeenCalledWith( selectedCampaignCategories, parameters );
        expect( underTest.createSelectedCampaignStatusesParameter ).toHaveBeenCalledWith( selectedCampaignStatuses, parameters );
        expect( underTest.createSelectedStatusesParameter ).toHaveBeenCalledWith( selectedStatuses, parameters );
    });
});

import { inject, TestBed } from "@angular/core/testing";
import { Response, ResponseOptions } from "@angular/http";
import * as moment from "moment";
import * as momentTz from "moment-timezone";
import { Observable, of } from "rxjs";
import {
    ApiService,
    BonusReportConditions,
    BonusReportConditionsForDownload,
    CampaignReportConditions,
    CampaignReportConditionsForDownload,
    Checkbox,
    CheckboxNamesPipe,
    ConversionReportConditions,
    ConversionReportConditionsForDownload,
    DailyReportConditions,
    LocalizationService,
    MomentService,
    OnboardingEmailReportConditions,
    ReportService,
    SiteReportConditions,
    SiteReportConditionsForDownload
} from "../../../../app";
import { Assert } from "../../../assert";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
    putDataAndExtractResult( path: string, data: any ) { }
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
    changeDateFormatFor( date: string ): any {
        return null;
    }
}

describe('ReportService Test', () => {
    let underTest: ReportService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MockMomentService();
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
      const zonedDateTime = '2018-08-01T00:00:00+07:00';
      const expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';

      // when
      const actual = underTest.encodeURIComponent( zonedDateTime );

      // then
      Assert.assertSame( expected, actual );
  });

  it('Method createDateParameter SHOULD return correct data WHEN numberOfDays is set', () => {
      // given
      const date = '2018-08-01';
      const numberOfDays = 1;
      const addedDays = momentTz.parseZone( '2018-08-02T00:00:00+07:00' );
      const expected = '2018%2d08%2d02T00%3A00%3A00%2B07%3A00';
      const zoneId = "Asia/Jakarta";

      spyOn( mockMomentService, 'addDays' ).and.returnValue( addedDays );
      spyOn( underTest, 'encodeURIComponent' ).and.returnValue( expected );

      // when
      const actual = underTest.createDateParameter( date, zoneId, numberOfDays );

      // then
      Assert.assertSame( expected, actual );
      expect( mockMomentService.addDays ).toHaveBeenCalledWith( date, zoneId, numberOfDays);
      expect( underTest.encodeURIComponent ).toHaveBeenCalledWith( addedDays.format() );
  });

  it('Method createDateParameter SHOULD return correct data WHEN numberOfDays is not set', () => {
      // given
      const date = '2018-08-01';
      const addedDays = momentTz.parseZone( '2018-08-01T00:00:00+07:00' );
      const expected = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      const numberOfDays: number = 0;
      const zoneId = "Asia/Jakarta";

      spyOn( mockMomentService, 'addDays' ).and.returnValue( addedDays );
      spyOn( underTest, 'encodeURIComponent' ).and.returnValue( expected );

      // when
      const actual = underTest.createDateParameter( date, zoneId, numberOfDays );

      // then
      Assert.assertSame( expected, actual );
  });

  it( 'Method changeDateFormatFor SHOULD return correct data WHEN numberOfDays is set', () => {
      // given
      const date = '2018-08-01';
      const numberOfDays = 1;
      const addedDays = momentTz.parseZone( '2018-08-02T00:00:00+07:00' );
      const formattedDate = addedDays.format();
      const expected = '2018-08-02T00:00:00+0700';
      const zoneId = "Asia/Jakarta";

      spyOn( mockMomentService, 'addDays' ).and.returnValue( addedDays );
      spyOn( mockMomentService, 'changeDateFormatFor' ).and.returnValue( expected );

      // when
      const actual = underTest.changeDateFormatFor( date, zoneId, numberOfDays );

      // then
      Assert.assertSame( expected, actual );
      expect( mockMomentService.addDays ).toHaveBeenCalledWith( date, zoneId, numberOfDays );
      expect( mockMomentService.changeDateFormatFor ).toHaveBeenCalledWith( formattedDate, zoneId );
  });

  it('Method createConversionIdsParameter SHOULD create correct parameters WHEN given conversion IDs', () => {
      // given
      const conversionIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'conversionIds=1|2|3' ];

      // when
      underTest.createConversionIdsParameter( conversionIds, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createConversionIdsParameter SHOULD create empty parameters WHEN given empty conversion IDs', () => {
      // given
      const conversionIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createConversionIdsParameter( conversionIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createConversionIds SHOULD create correct parameters WHEN given conversion IDs', () => {
      // given
      const conversionIds = '1\n2\n3';
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createConversionIds( conversionIds );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createConversionIds SHOULD create empty parameters WHEN given empty conversion IDs', () => {
      // given
      const conversionIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createConversionIds( conversionIds );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedStatusesParameter SHOULD create correct parameters WHEN given selected conversion statuses do not contain pending for merchant payment', () => {
      // given
      const selectedStatuses: Checkbox[] = [ new Checkbox( 'Pending', true ),
                                           new Checkbox( 'Approved', true ),
                                           new Checkbox( 'Rejected', false ) ];
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'conversionStatuses=Pending|Approved|' ];

      // when
      underTest.createSelectedStatusesParameter( selectedStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedStatusesParameter SHOULD create empty parameters WHEN given empty selected conversion statuses', () => {
      // given
      const selectedStatuses: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedStatusesParameter( selectedStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedStatusesParameter SHOULD create correct parameters WHEN given selected conversion statuses contain pending for merchant payment', () => {
    // given
    const selectedStatuses: Checkbox[] = [ new Checkbox( 'Pending', true ),
                                         new Checkbox( 'Approved', true ),
                                         new Checkbox( 'Rejected', false ),
                                         new Checkbox( 'PENDING_FOR_MERCHANT_PAYMENT', true ),
                                         new Checkbox( 'MERCHANTS_PAYMENT_APPROVED', true )];
    const parameters: string[] = [];
    const expectedParameters: string[] = [ 'conversionStatuses=Pending|Approved|', 'isPendingForMerchantPayment=true', 'isMerchantPaymentApproved=true' ];

    // when
    underTest.createSelectedStatusesParameter( selectedStatuses, parameters );

    // then
    expect( parameters ).toEqual( expectedParameters );
});

  it( 'Method createSelectedStatuses SHOULD create correct parameters WHEN given selected conversion statuses', () => {
      // given
      const selectedStatuses: Checkbox[] = [new Checkbox( 'Pending', true ),
      new Checkbox( 'Approved', true ),
      new Checkbox( 'Rejected', false )];
      const expectedParameters: string[] = ['Pending', 'Approved', ''];

      // when
      let actual = underTest.createSelectedStatuses( selectedStatuses );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedStatuses SHOULD create empty parameters WHEN given empty selected conversion statuses', () => {
      // given
      const selectedStatuses: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedStatuses( selectedStatuses );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createMerchantIdsParameter SHOULD create correct parameters WHEN given merchant IDs and selected merchants', () => {
      // given
      const merchantIds = '1\n2\n3';
      const selectedMerchants = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'merchantIds=1|2|3|10|15' ];

      // when
      underTest.createMerchantIdsParameter( merchantIds, selectedMerchants, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createMerchantIdsParameter SHOULD create correct parameters WHEN given merchant IDs and empty selected merchants', () => {
      // given
      const merchantIds = '1\n2\n3';
      const selectedMerchants = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'merchantIds=1|2|3' ];

      // when
      underTest.createMerchantIdsParameter( merchantIds, selectedMerchants, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createMerchantIds SHOULD create correct parameters WHEN given merchant IDs and selected merchants', () => {
      // given
      const merchantIds = '1\n2\n3';
      const selectedMerchants = '10|15';
      const expectedParameters: string[] = ['1', '2', '310', '15'];

      // when
      let actual = underTest.createMerchantIds( merchantIds, selectedMerchants );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createMerchantIds SHOULD create correct parameters WHEN given merchant IDs and empty selected merchants', () => {
      // given
      const merchantIds = '1\n2\n3';
      const selectedMerchants = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createMerchantIds( merchantIds, selectedMerchants );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createMerchantIds SHOULD create correct parameters WHEN given empty merchant IDs and selected merchants', () => {
      // given
      const merchantIds = '';
      const selectedMerchants = '10|15';
      const expectedParameters: string[] = ['10', '15'];

      // when
      let actual = underTest.createMerchantIds( merchantIds, selectedMerchants );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createMerchantIds SHOULD create empty parameters WHEN given empty merchant IDs and empty selected merchants', () => {
      // given
      const merchantIds = '';
      const selectedMerchants = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createMerchantIds( merchantIds, selectedMerchants );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given publisher IDs and selected publishers', () => {
      // given
      const publisherIds = '1\n2\n3';
      const selectedPublishers = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'publisherIds=1|2|3|10|15' ];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given publisher IDs and empty selected publishers', () => {
      // given
      const publisherIds = '1\n2\n3';
      const selectedPublishers = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'publisherIds=1|2|3' ];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create correct parameters WHEN given empty publisher IDs and selected publishers', () => {
      // given
      const publisherIds = '';
      const selectedPublishers = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'publisherIds=10|15' ];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIdsParameter SHOULD create empty parameters WHEN given empty publisher IDs and empty selected publishers',
          () => {
      // given
      const publisherIds = '';
      const selectedPublishers = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createPublisherIdsParameter( publisherIds, selectedPublishers, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createPublisherIds SHOULD create correct parameters WHEN given publisher IDs and selected publishers', () => {
      // given
      const publisherIds = '1\n2\n3';
      const selectedPublishers = '10|15';
      const expectedParameters: string[] = [ '1','2','3','10','15' ];

      // when
      let actual = underTest.createPublisherIds( publisherIds, selectedPublishers );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createPublisherIds SHOULD create correct parameters WHEN given publisher IDs and empty selected publishers', () => {
      // given
      const publisherIds = '1\n2\n3';
      const selectedPublishers = '';
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createPublisherIds( publisherIds, selectedPublishers );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createPublisherIds SHOULD create correct parameters WHEN given empty publisher IDs and selected publishers', () => {
      // given
      const publisherIds = '';
      const selectedPublishers = '10|15';
      const expectedParameters: string[] = ['10', '15'];

      // when
      let actual = underTest.createPublisherIds( publisherIds, selectedPublishers );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createPublisherIds SHOULD create empty parameters WHEN given empty publisher IDs and empty selected publishers',
      () => {
          // given
          const publisherIds = '';
          const selectedPublishers = '';
          const parameters: string[] = [];
          const expectedParameters: string[] = [];

          // when
          underTest.createPublisherIds( publisherIds, selectedPublishers );

          // then
          expect( parameters ).toEqual( expectedParameters );
      });

  it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given campaign IDs and selected campaigns', () => {
      // given
      const campaignIds = '1\n2\n3';
      const selectedCampaigns = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'campaignIds=1|2|3|10|15' ];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given campaign IDs and empty selected campaigns', () => {
      // given
      const campaignIds = '1\n2\n3';
      const selectedCampaigns = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'campaignIds=1|2|3' ];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create correct parameters WHEN given empty campaign IDs and selected campaigns', () => {
      // given
      const campaignIds = '';
      const selectedCampaigns = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'campaignIds=10|15' ];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignIdsParameter SHOULD create empty parameters WHEN given empty campaign IDs and empty selected campaigns', () => {
      // given
      const campaignIds = '';
      const selectedCampaigns = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createCampaignIdsParameter( campaignIds, selectedCampaigns, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create correct parameters WHEN given site IDs and selected sites', () => {
      // given
      const siteIds = '1\n2\n3';
      const selectedSites = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'siteIds=1|2|3|10|15' ];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSiteIds SHOULD create correct parameters WHEN given site IDs and selected sites', () => {
      // given
      const siteIds = '1\n2\n3';
      const selectedSites = '10|15';
      const expectedParameters: string[] = ['1', '2', '3', '10', '15'];

      // when
      let actual = underTest.createSiteIds( siteIds, selectedSites );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createCampaignIds SHOULD create correct parameters WHEN given campaign IDs and selected campaigns', () => {
      // given
      const campaignIds = '1\n2\n3';
      const selectedCampaigns = '10|15';
      const expectedParameters: string[] = ['1', '2', '3', '10', '15'];

      // when
      let actual = underTest.createCampaignIds( campaignIds, selectedCampaigns );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create correct parameters WHEN given site IDs and empty selected sites', () => {
      // given
      const siteIds = '1\n2\n3';
      const selectedSites = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'siteIds=1|2|3' ];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create correct parameters WHEN given empty site IDs and selected sites', () => {
      // given
      const siteIds = '';
      const selectedSites = '10|15';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'siteIds=10|15' ];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteIdsParameter SHOULD create empty parameters WHEN given empty site IDs and empty selected sites', () => {
      // given
      const siteIds = '';
      const selectedSites = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSiteIdsParameter( siteIds, selectedSites, parameters );

      //
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSiteIds SHOULD create correct parameters WHEN given site IDs and empty selected sites', () => {
      // given
      const siteIds = '1\n2\n3';
      const selectedSites = '';
      let expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createSiteIds( siteIds, selectedSites );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSiteIds SHOULD create correct parameters WHEN given empty site IDs and selected sites', () => {
      // given
      const siteIds = '';
      const selectedSites = '10|15';
      const expectedParameters: string[] = ['10', '15'];

      // when
      let actual = underTest.createSiteIds( siteIds, selectedSites );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSiteIds SHOULD create empty parameters WHEN given empty site IDs and empty selected sites', () => {
      // given
      const siteIds = '';
      const selectedSites = '';
      let expectedParameters:string[] = [];

      // when
      let actual = underTest.createSiteIds( siteIds, selectedSites );

      //
      expect( actual ).toEqual( expectedParameters );
  });

  it('Method createVerificationIdsParameter SHOULD create correct parameters WHEN given verification IDs', () => {
      // given
      const verificationIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'verificationIds=1|2|3' ];

      // when
      underTest.createVerificationIdsParameter( verificationIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createVerificationIdsParameter SHOULD create empty parameters WHEN given empty verification IDs', () => {
      // given
      const verificationIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createVerificationIdsParameter( verificationIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createVerificationIds SHOULD create correct parameters WHEN given verification IDs', () => {
      // given
      const verificationIds = '1\n2\n3';
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createVerificationIds( verificationIds );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createVerificationIds SHOULD create empty parameters WHEN given empty verification IDs', () => {
      // given
      const verificationIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createVerificationIds( verificationIds );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createProductIdsParameter SHOULD create correct parameters WHEN given product IDs', () => {
      // given
      const productIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'productIds=1|2|3' ];

      // when
      underTest.createProductIdsParameter( productIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createProductIdsParameter SHOULD create empty parameters WHEN given empty product IDs', () => {
      // given
      const productIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createProductIdsParameter( productIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createProductIds SHOULD create correct parameters WHEN given product IDs', () => {
      // given
      const productIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createProductIds( productIds );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createProductIds SHOULD create empty parameters WHEN given empty product IDs', () => {
      // given
      const productIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createProductIds( productIds );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCreativeIdsParameter SHOULD create correct parameters WHEN given creative IDs', () => {
      // given
      const creativeIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'creativeIds=1|2|3' ];

      // when
      underTest.createCreativeIdsParameter( creativeIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCreativeIdsParameter SHOULD create empty parameters WHEN given empty creative IDs', () => {
      // given
      const creativeIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createCreativeIdsParameter( creativeIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createCreativeIds SHOULD create correct parameters WHEN given creative IDs', () => {
      // given
      const creativeIds = '1\n2\n3';
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createCreativeIds( creativeIds );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createCreativeIds SHOULD create empty parameters WHEN given empty creative IDs', () => {
      // given
      const creativeIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createCreativeIds( creativeIds );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createResultIdsParameter SHOULD create correct paramters WHEN given result IDs', () => {
      // given
      const resultIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'resultIds=1|2|3' ];

      // when
      underTest.createResultIdsParameter( resultIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createResultIdsParameter SHOULD create empty paramters WHEN given empty result IDs', () => {
      // given
      const resultIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createResultIdsParameter( resultIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createResultIds SHOULD create correct paramters WHEN given result IDs', () => {
      // given
      const resultIds = '1\n2\n3';
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createResultIds( resultIds );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createResultIds SHOULD create empty paramters WHEN given empty result IDs', () => {
      // given
      const resultIds = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createResultIds( resultIds );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createRanksParameter SHOULD create correct parameters WHEN given ranks', () => {
      // given
      const ranks = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'ranks=1|2|3' ];

      // when
      underTest.createRanksParameter( ranks, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createRanksParameter SHOULD create empty parameters WHEN given empty ranks', () => {
      // given
      const ranks = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createRanksParameter( ranks, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createRanks SHOULD create correct parameters WHEN given ranks', () => {
      // given
      const ranks = '1\n2\n3';
      const expectedParameters: string[] = ['1', '2', '3'];

      // when
      let actual = underTest.createRanks( ranks );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createRanks SHOULD create empty parameters WHEN given empty ranks', () => {
      // given
      const ranks = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createRanks( ranks );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createDeviceTypesParameter SHOULD create correct parameters WHEN given selected device types', () => {
      // given
      const selectedDeviceTypes: Checkbox[] = [ new Checkbox( 'Android', true ),
                                              new Checkbox( 'PC', false ),
                                              new Checkbox( 'Ios', true )];
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'deviceTypes=Android||Ios' ];

      // when
      underTest.createDeviceTypesParameter( selectedDeviceTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createDeviceTypes SHOULD create correct parameters WHEN given selected device types', () => {
      // given
      const selectedDeviceTypes: Checkbox[] = [new Checkbox( 'Android', true ),
      new Checkbox( 'PC', false ),
      new Checkbox( 'Ios', true )];
      const expectedParameters: string[] = ['Android', '', 'Ios'];

      // when
      let actual = underTest.createDeviceTypes( selectedDeviceTypes );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSiteTypes SHOULD create correct paramters WHEN given selected site types', () => {
      // given
      const selectedSiteTypes: string = 'PORTAL';
      const expectedParameters: string[] = ['PORTAL'];

      // when
      let actual = underTest.createSiteTypes( selectedSiteTypes );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSiteTypes SHOULD create correct paramters WHEN given empty site types', () => {
      // given
      const selectedSiteTypes: string = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSiteTypes( selectedSiteTypes );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteCategoriesParameter SHOULD create correct paramters WHEN given selected site categories', () => {
      // given
      const selectedSiteCategories: string = '0|1';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'siteCategories=0|1' ];

      // when
      underTest.createSiteCategoriesParameter(selectedSiteCategories, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteCategoriesParameter SHOULD create correct paramters WHEN given empty site categories', () => {
      // given
      const selectedSiteCategories: string = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSiteCategoriesParameter(selectedSiteCategories, parameters);

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSiteCategories SHOULD create correct paramters WHEN given selected site categories', () => {
      // given
      const selectedSiteCategories: string = '0|1';
      const expectedParameters: string[] = [ '0','1' ];

      // when
      let actual = underTest.createSiteCategories( selectedSiteCategories );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSiteCategories SHOULD create correct paramters WHEN given empty site categories', () => {
      // given
      const selectedSiteCategories: string = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSiteCategories( selectedSiteCategories );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedCampaignTypesParameter SHOULD create correct parameters WHEN given selected campaign types', () => {
      // given
      const selectedCampaignTypes: Checkbox[] = [new Checkbox( 'CPA', true ),
      new Checkbox( 'CPC', true ),
      new Checkbox( 'CPL', false )];
      const parameters: string[] = [];
      const expectedParameters: string[] = ['campaignTypes=CPA|CPC|'];

      // when
      underTest.createSelectedCampaignTypesParameter( selectedCampaignTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignTypesParameter SHOULD create correct parameters WHEN given empty campaign types', () => {
      // given
      const selectedCampaignTypes: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedCampaignTypesParameter( selectedCampaignTypes, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignTypes SHOULD create correct parameters WHEN given selected campaign types', () => {
      // given
      const selectedCampaignTypes: Checkbox[] = [ new Checkbox( 'CPA', true ),
                                                new Checkbox( 'CPC', true ),
                                                new Checkbox( 'CPL', false ) ];
      const expectedParameters: string[] = [ 'CPA','CPC','' ];

      // when
      let actual = underTest.createSelectedCampaignTypes( selectedCampaignTypes );


      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedCampaignTypes SHOULD create correct parameters WHEN given empty campaign types', () => {
      // given
      const selectedCampaignTypes: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedCampaignTypes( selectedCampaignTypes );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignCategoriesParameter SHOULD create correct parameters WHEN given selected campaign categories', () => {
      // given
      const selectedCampaignCategories: string = '6|7|8';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'campaignCategories=6|7|8' ];

      // when
      underTest.createCampaignCategoriesParameter( selectedCampaignCategories, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createCampaignCategoriesParameter SHOULD create correct parameters WHEN given empty campaign categories', () => {
      // given
      const selectedCampaignCategories: string = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createCampaignCategoriesParameter( selectedCampaignCategories, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createCampaignCategories SHOULD create correct parameters WHEN given selected campaign categories', () => {
      // given
      const selectedCampaignCategories: string = '6|7|8';
      const expectedParameters: string[] = ['6', '7', '8'];

      // when
      let actual = underTest.createCampaignCategories( selectedCampaignCategories );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createCampaignCategories SHOULD create correct parameters WHEN given empty campaign categories', () => {
      // given
      const selectedCampaignCategories: string = '';
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createCampaignCategories( selectedCampaignCategories );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignStatusesParameter SHOULD create correct parameters WHEN given selected campaign statuses', () => {
      // given
      const selectedCampaignStatuses: Checkbox[] = [ new Checkbox( 'RUNNING', true ),
                                                new Checkbox( 'PAUSED', true ),
                                                new Checkbox( 'TERMINATED', false ) ];
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'campaignStatuses=RUNNING|PAUSED|' ];

      // when
      underTest.createSelectedCampaignStatusesParameter( selectedCampaignStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedCampaignStatusesParameter SHOULD create correct parameters WHEN given empty campaign statuses', () => {
      // given
      const selectedCampaignStatuses: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedCampaignStatusesParameter( selectedCampaignStatuses, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedCampaignStatuses SHOULD create correct parameters WHEN given selected campaign statuses', () => {
      // given
      const selectedCampaignStatuses: Checkbox[] = [new Checkbox( 'RUNNING', true ),
      new Checkbox( 'PAUSED', true ),
      new Checkbox( 'TERMINATED', false )];
      const expectedParameters: string[] = ['RUNNING', 'PAUSED', ''];

      // when
      let actual = underTest.createSelectedCampaignStatuses( selectedCampaignStatuses );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedCampaignStatuses SHOULD create correct parameters WHEN given empty campaign statuses', () => {
      // given
      const selectedCampaignStatuses: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedCampaignStatuses( selectedCampaignStatuses );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createCountryCodeParameter SHOULD create correct parameters WHEN given selected country code is valid', () => {
      // given
      const countryCode: string = "SG";
      const expected: string[] = ['countryCode=SG'];
      const parameters: string[] = [];

      // when
      underTest.createCountryCodeParameter( countryCode, parameters );

       // then
      expect( expected ).toEqual( parameters );
    } );

    it( 'Method createCountryCodeParameter SHOULD create correct parameters WHEN given selected country code is empty', () => {
        // given
        const countryCode: string = "";
        const expected: string[] = [];
        const parameters: string[] = [];

        // when
        underTest.createCountryCodeParameter( countryCode, parameters );

        // then
        expect( expected ).toEqual( parameters );
    } );

    it( 'Method createPublisherTypeParameter SHOULD create correct parameters WHEN given selected global publisher', () => {
        // given
        const publisherType: string = "Yes";
        const expected: string[] = ['publisherType=Yes'];
        const parameters: string[] = [];

        // when
        underTest.createPublisherTypeParameter(publisherType, parameters);

        // then
        expect( expected ).toEqual( parameters );
    } );

    it('Method createSelectedPublisherAgencyIdParameter SHOULD create correct parameters WHEN publisher agency ID is greater than zero', () => {
      // given
      const selectedPublisherAgencyID: number = 1;
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'publisherAgencyId=1' ];

      // when
      underTest.createSelectedPublisherAgencyIdParameter( selectedPublisherAgencyID, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedPublisherAgencyIdParameter SHOULD create correct parameters WHEN publisher agency ID is less than one', () => {
      // given
      const selectedPublisherAgencyID: number = 0;
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedPublisherAgencyIdParameter( selectedPublisherAgencyID, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedPublisherAgencyId SHOULD create correct parameters WHEN publisher agency ID is greater than zero', () => {
      // given
      const selectedPublisherAgencyID: number = 1;
      const expectedParameters: number = 1;

      // when
      let actual = underTest.createSelectedPublisherAgencyId( selectedPublisherAgencyID );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedPublisherAgencyId SHOULD create correct parameters WHEN publisher agency ID is less than one', () => {
      // given
      const selectedPublisherAgencyID: number = 0;
      const expectedParameters: number = 0;

      // when
      let actual = underTest.createSelectedPublisherAgencyId( selectedPublisherAgencyID );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( "Method createBonusSettingIds SHOULD create correct parameters WHEN given Bonus Setting IDs", () => {
      // given
      const bonusSettingIds = "1\n2\n3";
      const expectedParameters: string[] = ["1", "2", "3"];

      // when
      let actual = underTest.createBonusSettingIds( bonusSettingIds );

      // then
      expect( actual ).toEqual( expectedParameters );
  } );

  it('Method createBonusSettingIdsParameter SHOULD create correct parameters WHEN given Bonus Setting IDs', () => {
      // given
      const bonusSettingIds = '1\n2\n3';
      const parameters: string[] = [];
      const expectedParameters: string[] = [ 'bonusSettingIds=1|2|3' ];

      // when
      underTest.createBonusSettingIdsParameter( bonusSettingIds, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedBonusStatuses SHOULD create correct parameters WHEN given selected bonus statuses', () => {
      // given
      const selectedBonusStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true ),
          new Checkbox( 'PENDING', true ),
          new Checkbox( 'REJECTED', false )];
      const expectedParameters: string[] = ['APPROVED', 'PENDING', ''];

      // when
      let actual = underTest.createSelectedBonusStatuses( selectedBonusStatuses );

      // then
      expect( actual ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedBonusStatuses SHOULD create correct parameters WHEN given empty bonus statuses', () => {
      // given
      const selectedBonusStatuses: Checkbox[] = [];
      const parameters: string[] = [];
      const expectedParameters: string[] = [];

      // when
      underTest.createSelectedBonusStatuses( selectedBonusStatuses );

      // then
      expect( parameters ).toEqual( expectedParameters );
  });

  it( 'Method createSelectedBonusStatusesParameter SHOULD create correct parameters WHEN given selected bonus statuses', () => {
      // given
        const selectedBonusStatuses: Checkbox[] = [new Checkbox( 'APPROVED', true ),
        new Checkbox( 'PENDING', true ),
        new Checkbox( 'REJECTED', false )];
        const parameters: string[] = [];
        const expectedParameters: string[] = [ 'bonusStatuses=APPROVED|PENDING|' ];

        // when
        underTest.createSelectedBonusStatusesParameter( selectedBonusStatuses, parameters );

        // then
        expect( parameters ).toEqual( expectedParameters );
  });

  it('Method createSelectedBonusStatusesParameter SHOULD create correct parameters WHEN given empty bonus statuses', () => {
        // given
        const selectedBonusStatuses: Checkbox[] = [];
        const parameters: string[] = [];
        const expectedParameters: string[] = [];

        // when
        underTest.createSelectedBonusStatusesParameter( selectedBonusStatuses, parameters );

        // then
        expect( parameters ).toEqual( expectedParameters );
  });

  it( "Method createBonusTypeParameter SHOULD create correct parameters WHEN given selected bonus types", () => {
      // given
      const selectedBonusType: string = "FIXED";
      const parameters: string[] = [];
      const expectedParameters: string[] = ["bonusType=FIXED"];

      // when
      underTest.createBonusTypeParameter( selectedBonusType, parameters );

      // then
      expect( parameters ).toEqual( expectedParameters );
  } );

  it('Method getConversionReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
      // given
      const fromDate = '2018-07-01';
      const toDate = '2018-07-31';
      const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      const toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
      const limit = 20;
      const page = 2;
      const conditions: ConversionReportConditions =
          new ConversionReportConditions( fromDate, toDate );
      conditions.limit = limit;
      conditions.page = page;
      const selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      const selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      const selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      const selectedSites = '';
      conditions.selectedSites = selectedSites;
      const selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      const selectedDeviceTypes = [];
      conditions.selectedDeviceTypes = selectedDeviceTypes;
      conditions.selectedCountryCode = 'SG';
      const zoneId = "Asia/Singapore";
      const expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE&limit=20&page=2';
      const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONVERSION_DATE',
                                  'limit=20',
                                  'page=2'
                                  ];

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
      spyOn( underTest, 'createPublisherTypeParameter' ).and.returnValue( parameters );

      // when
      const actual = underTest.getConversionReport( conditions, zoneId );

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
      expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
  });

  it('Method getConversionReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
      // given
      const fromDate = '2018-07-01';
      const toDate = '2018-07-31';
      const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      const toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
      const limit = 20;
      const page = 2;
      const conditions: ConversionReportConditions =
          new ConversionReportConditions( fromDate, toDate );
      conditions.limit = limit;
      conditions.page = page;
      conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
      const selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      const selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      const selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      const selectedSites = '';
      conditions.selectedSites = selectedSites;
      const selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      const selectedDeviceTypes = [];
      conditions.selectedDeviceTypes = selectedDeviceTypes;
      conditions.selectedCountryCode = 'SG';
      const zoneId = 'Asia/Singapore';
      const expected = '/v1/staff/reports/conversion?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE&limit=20&page=2';
      const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
                                  'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
                                  'periodBase=CONFIRMATION_DATE',
                                  'limit=20',
                                  'page=2'];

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
      spyOn( underTest, 'createPublisherTypeParameter' ).and.returnValue( parameters );

      // when
      const actual = underTest.getConversionReport( conditions, zoneId );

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
      expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
  });

    it('Method getAllConversion SHOULD return correct uri WHEN called', () => {
        // given
        const fromDate = '2018-07-01';
        const toDate = '2018-07-31';
        const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        const toDateParameter = '2018%2d07%2d31T00%3A00%3A00%2B07%3A00';
        const limit = 20;
        const page = 2;
        const conditions: ConversionReportConditions =
            new ConversionReportConditions( fromDate, toDate );
        conditions.limit = limit;
        conditions.page = page;
        conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
        const selectedMerchants = '';
        conditions.selectedMerchants = selectedMerchants;
        const selectedPublishers = '';
        conditions.selectedPublishers = selectedPublishers;
        const selectedCampaigns = '';
        conditions.selectedCampaigns = selectedCampaigns;
        const selectedSites = '';
        conditions.selectedSites = selectedSites;
        const selectedStatuses = [];
        conditions.selectedStatuses = selectedStatuses;
        const selectedDeviceTypes = [];
        conditions.selectedDeviceTypes = selectedDeviceTypes;
        conditions.selectedCountryCode = 'SG';
        const zoneId = 'Asia/Singapore';
        const expected = '/v1/staff/reports/conversion/download-report?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE&limit=20&page=2';
        const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
            'toDate=2018%2d07%2d31T00%3A00%3A00%2B07%3A00',
            'periodBase=CONFIRMATION_DATE',
            'limit=20',
            'page=2'];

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
        spyOn( underTest, 'createPublisherTypeParameter' ).and.returnValue( parameters );

        // when
        const actual = underTest.getAllConversion( conditions, zoneId );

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
        expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
    });

  it('Method getCampaignReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
      // given
      const fromDate = '2018-07-01';
      const toDate = '2018-07-31';
      const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      const toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      const conditions: CampaignReportConditions =
          new CampaignReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONVERSION_DATE';
      const selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      const selectedSites = '';
      conditions.selectedSites = selectedSites;
      const selectedSiteTypes = '';
      conditions.selectedSiteTypes = selectedSiteTypes;
      const selectedSiteCategories = '';
      conditions.selectedSiteCategories = selectedSiteCategories;
      const selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      const selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      const selectedCampaignTypes = [];
      conditions.selectedCampaignTypes = selectedCampaignTypes;
      const selectedCampaignCategories = '';
      conditions.selectedCampaignCategories = selectedCampaignCategories;
      const selectedCampaignStatuses = [];
      conditions.selectedCampaignStatuses = selectedCampaignStatuses;
      const selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      const expected = '/v1/staff/reports/campaign?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
      const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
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
      spyOn( underTest, 'createPublisherTypeParameter' ).and.returnValue( parameters );

      // when
      const actual = underTest.getCampaignReport( conditions, zoneId );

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
      expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
  });

  it('Method getCampaignReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
      // given
      const fromDate = '2018-07-01';
      const toDate = '2018-07-31';
      const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      const toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      const conditions: CampaignReportConditions =
          new CampaignReportConditions( fromDate, toDate );
      conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
      const selectedPublishers = '';
      conditions.selectedPublishers = selectedPublishers;
      const selectedSites = '';
      conditions.selectedSites = selectedSites;
      const selectedSiteTypes = '';
      conditions.selectedSiteTypes = selectedSiteTypes;
      const selectedSiteCategories = '';
      conditions.selectedSiteCategories = selectedSiteCategories;
      const selectedMerchants = '';
      conditions.selectedMerchants = selectedMerchants;
      const selectedCampaigns = '';
      conditions.selectedCampaigns = selectedCampaigns;
      const selectedCampaignTypes = [];
      conditions.selectedCampaignTypes = selectedCampaignTypes;
      const selectedCampaignCategories = '';
      conditions.selectedCampaignCategories = selectedCampaignCategories;
      const selectedCampaignStatuses = [];
      conditions.selectedCampaignStatuses = selectedCampaignStatuses;
      const selectedStatuses = [];
      conditions.selectedStatuses = selectedStatuses;
      const expected = '/v1/staff/reports/campaign?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
      const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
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
      spyOn( underTest, 'createPublisherTypeParameter' ).and.returnValue( parameters );

      // when
      const actual = underTest.getCampaignReport( conditions, zoneId );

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
      expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
  });

  it('Method getDailyReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
      // given
      const fromDate = '2018-07-01';
      const toDate = '2018-07-31';
      const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      const toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      const conditions: DailyReportConditions =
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
      const expected = '/v1/staff/reports/daily?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
      const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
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
      spyOn( underTest, 'createPublisherTypeParameter' ).and.stub();

      // when
      const actual = underTest.getDailyReport( conditions, zoneId );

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
      expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
  });

  it('Method getDailyReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
      // given
      const fromDate = '2018-07-01';
      const toDate = '2018-07-31';
      const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
      const toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
      const conditions: DailyReportConditions =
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
      const expected = '/v1/staff/reports/daily?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
          + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
      const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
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
      spyOn( underTest, 'createPublisherTypeParameter' ).and.stub();

      // when
      const actual = underTest.getDailyReport( conditions, zoneId );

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
      expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
  });

    it( 'Method getSiteReport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
        // given
        const fromDate = '2018-07-01';
        const toDate = '2018-07-31';
        const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        const toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        const conditions: SiteReportConditions =
            new SiteReportConditions( fromDate, toDate );

        conditions.selectedPeriodBase = 'CONVERSION_DATE';
        conditions.selectedSiteTypes = 'SiteType';
        conditions.selectedSiteCategories = 'SiteCategory';
        conditions.selectedCampaignTypes = [new Checkbox('CampaignType', true)];
        conditions.selectedCampaignCategories = 'CampaignCategory';
        conditions.selectedCampaignStatuses = [new Checkbox('CampaignStatus', true)];
        conditions.selectedStatuses = [new Checkbox('ConversionStatus', true)];
        conditions.selectedCountryCode = "SG";
        const expected = '/v1/staff/reports/site?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONVERSION_DATE';
        const parameters: string[] = [ 'fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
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
        spyOn( underTest, 'createPublisherTypeParameter' ).and.stub();
        spyOn( underTest, 'createDateParameter' ).and.callFake( function ( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        } );

        // when
        const actual = underTest.getSiteReport( conditions, zoneId );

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
        expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
    } );

    it( 'Method getSiteReport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
        // given
        const fromDate = '2018-07-01';
        const toDate = '2018-07-31';
        const fromDateParameter = '2018%2d07%2d01T00%3A00%3A00%2B07%3A00';
        const toDateParameter = '2018%2d08%2d01T00%3A00%3A00%2B07%3A00';
        const conditions: SiteReportConditions =
            new SiteReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
        conditions.selectedSiteTypes = 'SiteType';
        conditions.selectedSiteCategories = 'SiteCategory';
        conditions.selectedCampaignTypes = [new Checkbox('CampaignType', true)];
        conditions.selectedCampaignCategories = 'CampaignCategory';
        conditions.selectedCampaignStatuses = [new Checkbox('CampaignStatus', true)];
        conditions.selectedStatuses = [new Checkbox('ConversionStatus', true)];
        conditions.selectedCountryCode = "SG";
        const expected = '/v1/staff/reports/site?fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00'
            + '&toDate=2018%2d08%2d01T00%3A00%3A00%2B07%3A00&periodBase=CONFIRMATION_DATE';
        const parameters: string[] = ['fromDate=2018%2d07%2d01T00%3A00%3A00%2B07%3A00',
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
        spyOn( underTest, 'createPublisherTypeParameter' ).and.stub();
        spyOn( underTest, 'createDateParameter' ).and.callFake( function ( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        } );

        // when
        const actual = underTest.getSiteReport( conditions, zoneId );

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
        expect( underTest.createPublisherTypeParameter ).toHaveBeenCalledWith( conditions.selectedPublisherType, parameters );
    } );

    it( 'Method roundNumericReportData SHOULD return correct rounded number WHEN called', () => {
        // given
        const report: { [index: number]: Object } = {
            0: {
                conversionId: 123456, id: 'someProductId',
                rate: 15.12345, productConversionId: 123456
            }
        };
        const fractionalDigitCountInExportedReport: number = 4;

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
        const conditions: OnboardingEmailReportConditions =
            new OnboardingEmailReportConditions( fromDate, toDate );
        conditions.publisherAgencyId = 1;
        conditions.countryCode = 'SG';
        conditions.selectedAccountType = "Publisher";
        const expected = '/v1/staff/reports/email?'
            + 'fromDate=2018%2d07%2d01&toDate=2018%2d08%2d01&emailTypes=PUBLISHER_ONBOARDING_WELCOME,'
            + 'PUBLISHER_ONBOARDING_DAY1,PUBLISHER_ONBOARDING_DAY2,PUBLISHER_ONBOARDING_DAY3,'
            + 'PUBLISHER_ONBOARDING_DAY4,PUBLISHER_ONBOARDING_DAY5,PUBLISHER_ONBOARDING_DAY6,'
            + 'PUBLISHER_ONBOARDING_DAY7&onboardingEmailReportAccountType=PUBLISHER&publisherAgencyId=1&countryCode=SG';
        spyOn(mockMomentService, 'getMomentDate').and.returnValue( toMomentDate );
        spyOn( underTest, 'createPublisherTypeParameter' ).and.stub();

        // when
        const actual = underTest.getOnboardingEmailReport(conditions);

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    });

    it( 'Method getBonusReport SHOULD return correct response WHEN called', () => {
        // given
        const fromDate = '2018-07-01';
        const toDate = '2018-07-31';
        const conditions: BonusReportConditions =
            new BonusReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
        conditions.selectedStatuses = [
            new Checkbox('APPROVED', true),
            new Checkbox('PENDING', true),
            new Checkbox('REJECTED', true),
        ];
        conditions.selectedCountryCode = 'VN';
        conditions.bonusTypes = 'ALL';
        conditions.campaignIds = '';
        conditions.selectedCampaigns = '';
        conditions.siteIds = '';
        conditions.selectedSites = '';
        conditions.bonusSettingIds = '';
        const expected = '/v1/staff/reports/bonus?fromDate=2018-07-01&toDate=2018-07-31&periodBase=CONFIRMATION_DATE&limit=10&page=1';
        const parameters: string[] = [
            'fromDate=2018-07-01',
            'toDate=2018-07-31',
            'periodBase=CONFIRMATION_DATE',
            'limit=10',
            'page=1',
        ];
        const zoneId = 'Asia/Vietnam';
        spyOn( underTest, 'createSiteIdsParameter' ).and.stub();
        spyOn( underTest, 'createCampaignIdsParameter' ).and.stub();
        spyOn( underTest, 'createBonusSettingIdsParameter' ).and.stub();
        spyOn( underTest, 'createBonusTypeParameter' ).and.returnValue( 'bonusType=FIXED' );
        spyOn( underTest, 'createSelectedBonusStatusesParameter' ).and.returnValue( 'statuses=APPROVED|PENDING|REJECTED' );
        spyOn( underTest, 'createCountryCodeParameter').and.returnValue( 'countryCode=VN' );

        // when
        const actual = underTest.getBonusReport( conditions, zoneId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
        expect( underTest.createSiteIdsParameter ).toHaveBeenCalledWith( conditions.siteIds, conditions.selectedSites, parameters );
        expect( underTest.createCampaignIdsParameter ).toHaveBeenCalledWith( conditions.campaignIds, conditions.selectedCampaigns, parameters );
        expect( underTest.createBonusTypeParameter ).toHaveBeenCalledWith( conditions.bonusTypes, parameters );
        expect( underTest.createBonusSettingIdsParameter ).toHaveBeenCalledWith( conditions.bonusSettingIds, parameters );
        expect( underTest.createSelectedBonusStatusesParameter ).toHaveBeenCalledWith( conditions.selectedStatuses, parameters );
        expect( underTest.createCountryCodeParameter ).toHaveBeenCalledWith( conditions.selectedCountryCode, parameters );
    } );

    it( 'Method getBonusMappingDetails SHOULD return correct response WHEN called', () => {
        // given
        const bonusId = '1';
        const expected = '/v1/staff/reports/bonus-mapping/' + bonusId;
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getBonusMappingDetails( bonusId );

        // then
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method requestConversionReportForAsyncExport SHOULD return correct response WHEN called and period base is CONFIRMATION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018-07-01T22:38:28+0000';
        let toDateParameter = '2018-07-31T10:20:10+1000';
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
        let url = '/v1/staff/reports/conversion/async-export';
        const zoneId = "Asia/Singapore";
        const conversionReportConditionsForDownload: ConversionReportConditionsForDownload =
            new ConversionReportConditionsForDownload( conditions.fromDate, conditions.toDate );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        const conversionIds = '';
        const expectedParameters: string[] = [];
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'changeDateFormatFor' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createSelectedStatuses' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createConversionIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createMerchantIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createPublisherIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createVerificationIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createProductIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCreativeIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createResultIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createRanks' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createDeviceTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedPublisherAgencyId' ).and.returnValue( expectedParameters );

        // when
        underTest.requestConversionReportForAsyncExport( conditions, zoneId );

        // then
        expect( underTest.changeDateFormatFor ).toHaveBeenCalledTimes( 2 );
        expect( underTest.createConversionIds ).toHaveBeenCalledWith( conditions.conversionIds );
        expect( underTest.createSelectedStatuses ).toHaveBeenCalledWith( selectedStatuses );
        expect( underTest.createMerchantIds ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants );
        expect( underTest.createPublisherIds ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers );
        expect( underTest.createCampaignIds ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns );
        expect( underTest.createSiteIds ).toHaveBeenCalledWith( conditions.siteIds, selectedSites );
        expect( underTest.createVerificationIds ).toHaveBeenCalledWith( conditions.verificationIds );
        expect( underTest.createProductIds ).toHaveBeenCalledWith( conditions.productIds );
        expect( underTest.createCreativeIds ).toHaveBeenCalledWith( conditions.creativeIds );
        expect( underTest.createResultIds ).toHaveBeenCalledWith( conditions.resultIds );
        expect( underTest.createRanks ).toHaveBeenCalledWith( conditions.ranks );
        expect( underTest.createDeviceTypes ).toHaveBeenCalledWith( selectedDeviceTypes );
        expect( underTest.createSelectedPublisherAgencyId ).toHaveBeenCalledWith( conditions.publisherAgencyId );
    });

    it( 'Method requestConversionReportForAsyncExport SHOULD return correct response WHEN called and period base is CONVERSION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018-07-01T22:38:28+0000';
        let toDateParameter = '2018-07-31T10:20:10+1000';
        let conditions: ConversionReportConditions =
            new ConversionReportConditions( fromDate, toDate );
        conditions.selectedPeriodBase = 'CONVERSION_DATE';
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
        let url = '/v1/staff/reports/conversion/async-export';
        const zoneId = "Asia/Singapore";
        const conversionReportConditionsForDownload: ConversionReportConditionsForDownload =
            new ConversionReportConditionsForDownload( conditions.fromDate, conditions.toDate );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        const conversionIds = '';
        const expectedParameters: string[] = [];
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'changeDateFormatFor' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createSelectedStatuses' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createMerchantIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createPublisherIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createVerificationIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createProductIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCreativeIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createResultIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createRanks' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createDeviceTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedPublisherAgencyId' ).and.returnValue( expectedParameters );

        // when
        underTest.requestConversionReportForAsyncExport( conditions, zoneId );

        // then
        expect( underTest.changeDateFormatFor ).toHaveBeenCalledTimes( 2 );
        expect( underTest.createSelectedStatuses ).toHaveBeenCalledWith( selectedStatuses );
        expect( underTest.createMerchantIds ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants );
        expect( underTest.createPublisherIds ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers );
        expect( underTest.createCampaignIds ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns );
        expect( underTest.createSiteIds ).toHaveBeenCalledWith( conditions.siteIds, selectedSites );
        expect( underTest.createVerificationIds ).toHaveBeenCalledWith( conditions.verificationIds );
        expect( underTest.createProductIds ).toHaveBeenCalledWith( conditions.productIds );
        expect( underTest.createCreativeIds ).toHaveBeenCalledWith( conditions.creativeIds );
        expect( underTest.createResultIds ).toHaveBeenCalledWith( conditions.resultIds );
        expect( underTest.createRanks ).toHaveBeenCalledWith( conditions.ranks );
        expect( underTest.createDeviceTypes ).toHaveBeenCalledWith( selectedDeviceTypes );
        expect( underTest.createSelectedPublisherAgencyId ).toHaveBeenCalledWith( conditions.publisherAgencyId );
    });

    it( 'Method requestCampaignReportForAsyncExport SHOULD return correct uri WHEN given date condition only and period base is CONVERSION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018-07-01T22:38:28+0000';
        let toDateParameter = '2018-07-31T10:20:10+1000';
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
        const zoneId = 'Asia/Singapore';
        let url = '/v1/staff/reports/campaign/async-export';
        const campaignReportConditionsForDownload: CampaignReportConditionsForDownload =
            new CampaignReportConditionsForDownload( conditions.fromDate, conditions.toDate );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        const conversionIds = '';
        const expectedParameters: string[] = [];
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'changeDateFormatFor' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createPublisherIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteCategories' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createMerchantIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedCampaignTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignCategories' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedCampaignStatuses' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedStatuses' ).and.returnValue( expectedParameters );

        // when
        let actual = underTest.requestCampaignReportForAsyncExport( conditions, zoneId );

        // then
        expect( underTest.createPublisherIds ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers );
        expect( underTest.createSiteIds ).toHaveBeenCalledWith( conditions.siteIds, selectedSites );
        expect( underTest.createSiteTypes ).toHaveBeenCalledWith( selectedSiteTypes );
        expect( underTest.createSiteCategories ).toHaveBeenCalledWith( selectedSiteCategories );
        expect( underTest.createMerchantIds ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants );
        expect( underTest.createCampaignIds ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns );
        expect( underTest.createSelectedCampaignTypes ).toHaveBeenCalledWith( selectedCampaignTypes );
        expect( underTest.createCampaignCategories ).toHaveBeenCalledWith( selectedCampaignCategories );
        expect( underTest.createSelectedCampaignStatuses ).toHaveBeenCalledWith( selectedCampaignStatuses );
        expect( underTest.createSelectedStatuses ).toHaveBeenCalledWith( selectedStatuses );
    });

    it( 'Method requestCampaignReportForAsyncExport SHOULD return correct uri WHEN given date condition only and period base is CONFIRMATION_DATE', () => {
        // given
        let fromDate = '2018-07-01';
        let toDate = '2018-07-31';
        let fromDateParameter = '2018-07-01T22:38:28+0000';
        let toDateParameter = '2018-07-31T10:20:10+1000';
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
        const zoneId = 'Asia/Singapore';
        let url = '/v1/staff/reports/campaign/async-export';
        const campaignReportConditionsForDownload: CampaignReportConditionsForDownload =
            new CampaignReportConditionsForDownload( conditions.fromDate, conditions.toDate );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        const conversionIds = '';
        const expectedParameters: string[] = [];
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( responseMock ) );
        spyOn( underTest, 'changeDateFormatFor' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });
        spyOn( underTest, 'createPublisherIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteCategories' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createMerchantIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedCampaignTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignCategories' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedCampaignStatuses' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedStatuses' ).and.returnValue( expectedParameters );

        // when
        let actual = underTest.requestCampaignReportForAsyncExport( conditions, zoneId );

        // then
        expect( underTest.createPublisherIds ).toHaveBeenCalledWith( conditions.publisherIds, selectedPublishers );
        expect( underTest.createSiteIds ).toHaveBeenCalledWith( conditions.siteIds, selectedSites );
        expect( underTest.createSiteTypes ).toHaveBeenCalledWith( selectedSiteTypes );
        expect( underTest.createSiteCategories ).toHaveBeenCalledWith( selectedSiteCategories );
        expect( underTest.createMerchantIds ).toHaveBeenCalledWith( conditions.merchantIds, selectedMerchants );
        expect( underTest.createCampaignIds ).toHaveBeenCalledWith( conditions.campaignIds, selectedCampaigns );
        expect( underTest.createSelectedCampaignTypes ).toHaveBeenCalledWith( selectedCampaignTypes );
        expect( underTest.createCampaignCategories ).toHaveBeenCalledWith( selectedCampaignCategories );
        expect( underTest.createSelectedCampaignStatuses ).toHaveBeenCalledWith( selectedCampaignStatuses );
        expect( underTest.createSelectedStatuses ).toHaveBeenCalledWith( selectedStatuses );
    });

    it( 'Method requestSiteReportForAsyncExport SHOULD return correct uri WHEN it called', () => {
        // given
        const fromDate = '2020-01-18';
        const toDate = '2020-01-19';
        const fromDateParameter = '2020-01-18T12:34:56+0000';
        const toDateParameter = '2020-07-31T23:45:06+1000';
        const countryCode = 'SG';
        const publisherIds = '';
        const selectedPublishers = '';
        const siteIds = '';
        const selectedSites = '';
        const selectedSiteTypes = '';
        const selectedSiteCategories = '';
        const merchantIds = '';
        const selectedMerchants = '';
        const campaignIds = '';
        const selectedCampaigns = '';
        const selectedCampaignTypes = [];
        const selectedCampaignCategories = '';
        const selectedCampaignStatuses = [];
        const selectedStatuses = [];
        const publisherAgencyId = 1;
        const selectedPublisherType = 'Yes';

        const responseMock: Response = new Response( new ResponseOptions() );
        const expectedParameters: string[] = [];
        const expectedPublisherAgencyId: number = 1;

        let conditions: SiteReportConditions = new SiteReportConditions( fromDate, toDate );
        conditions.selectedCountryCode = countryCode;
        conditions.selectedPeriodBase = 'CONFIRMATION_DATE';
        conditions.publisherIds = publisherIds;
        conditions.selectedPublishers = selectedPublishers;
        conditions.siteIds = siteIds;
        conditions.selectedSites = selectedSites;
        conditions.selectedSiteTypes = selectedSiteTypes;
        conditions.selectedSiteCategories = selectedSiteCategories;
        conditions.merchantIds = merchantIds;
        conditions.selectedMerchants = selectedMerchants;
        conditions.campaignIds = campaignIds;
        conditions.selectedCampaigns = selectedCampaigns;
        conditions.selectedCampaignTypes = selectedCampaignTypes;
        conditions.selectedCampaignCategories = selectedCampaignCategories;
        conditions.selectedCampaignStatuses = selectedCampaignStatuses;
        conditions.selectedStatuses = selectedStatuses;
        conditions.publisherAgencyId = publisherAgencyId;
        conditions.selectedPublisherType = selectedPublisherType;

        spyOn( underTest, 'changeDateFormatFor' ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        });

        responseMock.status = 200;
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( responseMock ) );

        const zoneId = 'Asia/Singapore';

        const apiUrl = '/v1/staff/reports/site/async-export';

        let siteReportConditionsForDownload: SiteReportConditionsForDownload = new SiteReportConditionsForDownload( fromDateParameter, toDateParameter );
        siteReportConditionsForDownload.countryCode = countryCode;
        siteReportConditionsForDownload.periodBase = 'CONFIRMATION_DATE';
        siteReportConditionsForDownload.publisherIds = expectedParameters;
        siteReportConditionsForDownload.siteIds = expectedParameters;
        siteReportConditionsForDownload.siteTypes = expectedParameters;
        siteReportConditionsForDownload.siteCategories = expectedParameters;
        siteReportConditionsForDownload.merchantIds = expectedParameters;
        siteReportConditionsForDownload.campaignIds = expectedParameters;
        siteReportConditionsForDownload.campaignTypes = expectedParameters;
        siteReportConditionsForDownload.campaignCategories = expectedParameters;
        siteReportConditionsForDownload.campaignStatuses = expectedParameters;
        siteReportConditionsForDownload.conversionStatuses = expectedParameters;
        siteReportConditionsForDownload.publisherAgencyId = publisherAgencyId;
        siteReportConditionsForDownload.publisherType = selectedPublisherType;
        siteReportConditionsForDownload.isPendingForMerchantPayment = false;
        siteReportConditionsForDownload.isMerchantPaymentApproved = false;

        spyOn( underTest, 'createPublisherIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteCategories' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createMerchantIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedCampaignTypes' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createCampaignCategories' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedCampaignStatuses' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedStatuses' ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSelectedPublisherAgencyId' ).and.returnValue( expectedPublisherAgencyId );

        // when
        underTest.requestSiteReportForAsyncExport( conditions, zoneId );

        // then
        expect( underTest.createPublisherIds ).toHaveBeenCalledWith( selectedPublishers, selectedPublishers );
        expect( underTest.createSiteIds ).toHaveBeenCalledWith( siteIds, selectedSites );
        expect( underTest.createSiteTypes ).toHaveBeenCalledWith( selectedSiteTypes );
        expect( underTest.createSiteCategories ).toHaveBeenCalledWith( selectedSiteCategories );
        expect( underTest.createMerchantIds ).toHaveBeenCalledWith( merchantIds, selectedMerchants );
        expect( underTest.createCampaignIds ).toHaveBeenCalledWith( campaignIds, selectedCampaigns );
        expect( underTest.createSelectedCampaignTypes ).toHaveBeenCalledWith( selectedCampaignTypes );
        expect( underTest.createCampaignCategories ).toHaveBeenCalledWith( selectedCampaignCategories );
        expect( underTest.createSelectedCampaignStatuses ).toHaveBeenCalledWith( selectedCampaignStatuses );
        expect( underTest.createSelectedStatuses ).toHaveBeenCalledWith( selectedStatuses );
        expect( underTest.createSelectedPublisherAgencyId ).toHaveBeenCalledWith( publisherAgencyId );
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( apiUrl, siteReportConditionsForDownload );
    });

    it( "Method requestBonusReportForAsyncExport SHOULD return correct uri WHEN it called", () => {
        // given
        const fromDate = "2020-01-18";
        const toDate = "2020-01-19";
        const fromDateParameter = "2020-01-18T12:34:56+0000";
        const toDateParameter = "2020-07-31T23:45:06+1000";
        const countryCode = "VN";
        const selectedBonusType = "FIXED";
        const selectedBonusStatus= [];
        const bonusSettingIds = "";
        const siteIds = "";
        const selectedSites = "";
        const campaignIds = "";
        const selectedCampaigns = "";
        const selectedPeriodBase = "CONFIRMATION_DATE";

        let conditions: BonusReportConditions = new BonusReportConditions( fromDate, toDate );
        conditions.selectedCountryCode = countryCode;
        conditions.selectedPeriodBase = selectedPeriodBase;
        conditions.selectedBonusType = selectedBonusType;
        conditions.selectedStatuses = selectedBonusStatus;
        conditions.bonusSettingIds = bonusSettingIds;
        conditions.siteIds = siteIds;
        conditions.selectedSites = selectedSites;
        conditions.campaignIds = campaignIds;
        conditions.selectedCampaigns = selectedCampaigns;


        const responseMock: Response = new Response( new ResponseOptions() );
        const expectedParameters: string[] = [];
        const apiUrl = "/v1/staff/reports/bonus/async-export";

        spyOn( underTest, "changeDateFormatFor" ).and.callFake( function( arg ) {
            if ( arg === fromDate ) {
                return fromDateParameter;
            } else if ( arg === toDate ) {
                return toDateParameter;
            }
        } );

        const zoneId = "Asia/Vietnam";

        responseMock.status = 200;
        spyOn( mockApiService, "putDataAndExtractResult" ).and.returnValue( of( responseMock ) );

        let bonusReportConditionsForDownload: BonusReportConditionsForDownload = new BonusReportConditionsForDownload( fromDateParameter, toDateParameter );
        bonusReportConditionsForDownload.periodBase = selectedPeriodBase;
        bonusReportConditionsForDownload.bonusSettingIds = expectedParameters;
        bonusReportConditionsForDownload.bonusType = selectedBonusType;
        bonusReportConditionsForDownload.statuses = expectedParameters;
        bonusReportConditionsForDownload.siteIds = expectedParameters;
        bonusReportConditionsForDownload.campaignIds = expectedParameters;
        bonusReportConditionsForDownload.countryCode = countryCode;

        spyOn( underTest, "createSelectedBonusStatuses" ).and.returnValue( selectedBonusStatus );
        spyOn( underTest, "createBonusSettingIds" ).and.returnValue( expectedParameters );
        spyOn( underTest, 'createSiteIds' ).and.returnValue( expectedParameters );
        spyOn( underTest, "createCampaignIds" ).and.returnValue( expectedParameters );

        // when
        underTest.requestBonusReportForAsyncExport( conditions, zoneId );

        // then
        expect( underTest.createSelectedBonusStatuses ).toHaveBeenCalledWith( selectedBonusStatus );
        expect( underTest.createBonusSettingIds ).toHaveBeenCalledWith( bonusSettingIds );
        expect( underTest.createSiteIds ).toHaveBeenCalledWith( siteIds, selectedSites );
        expect( underTest.createCampaignIds ).toHaveBeenCalledWith( campaignIds, selectedCampaigns );
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( apiUrl, bonusReportConditionsForDownload );
    } );
});

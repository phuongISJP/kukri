import { TestBed, inject } from '@angular/core/testing';
import { CampaignService, ApiService, EmailTemplateFormat } from '../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { ResponseOptions } from "@angular/http";
import {
    BrandBiddingSettingsDetails,
    CampaignBudget,
    CampaignBudgetCreationRequest,
    CityLocation,
    Item,
    SettingsDetails
} from "../../../../app/shared/models/";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }

    getPlainText(): Observable<any> {
        return of( null );
    }

    putDataAndExtractResult( path: string, data: any ): Observable<any> {
        return null;
    }

    postDataAndExtractDataWithStatus( path: string, data: any ): Observable<any> {
        return null;
    }

    putDataAndExtractDataWithStatus( path: string, data: any ): Observable<any> {
        return null;
    }

    deleteData( path: string ): Observable<any> {
        return null;
    }

    putDataDragDrop( path: string, formData: FormData ): Observable<any> {
        return null;
    }
}

describe('CampaignService Test', () => {
  let underTest: CampaignService;
  const mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [CampaignService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([CampaignService], (
          campaignService: CampaignService) => {
      underTest = campaignService;
  }));

  const budgetId: number = 11;
  const budgetName: string = 'Test Budget name';
  const month: string = 'Nov 2021';
  const type: string = 'CONVERSION_COUNT';
  const cap: number = 90000;
  const progress: number = 11.11;
  const status: string = 'ENABLE';
  const emailSenderLimit: number = 85000;
  const currencyCode: string = '';

    it('Method getCampaigns SHOULD return correct data WHEN country code is null', () => {
        // given
        const keyword: string = 'accesstrade';
        const countryCode: string = null;
        const expected: string = '/v1/staff/campaigns/names-ids?searchKeyword=accesstrade';

        // when
        const actual = underTest.getCampaigns(keyword, countryCode);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getCampaigns SHOULD return correct data WHEN country code is undefined', () => {
        // given
        const keyword: string = 'accesstrade';
        const countryCode: string = undefined;
        const expected: string = '/v1/staff/campaigns/names-ids?searchKeyword=accesstrade';

        // when
        const actual = underTest.getCampaigns(keyword, countryCode);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getCampaigns SHOULD return correct data WHEN country code is empty', () => {
        // given
        const keyword: string = 'accesstrade';
        const countryCode: string = '';
        const expected: string = '/v1/staff/campaigns/names-ids?searchKeyword=accesstrade';

        // when
        const actual = underTest.getCampaigns(keyword, countryCode);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getCampaigns SHOULD return correct data WHEN country code is not empty', () => {
        // given
        const keyword: string = 'accesstrade';
        const countryCode: string = 'SG';
        const expected: string = '/v1/staff/campaigns/names-ids?searchKeyword=accesstrade&countryCode=SG';

        // when
        const actual = underTest.getCampaigns(keyword, countryCode);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    it('Method getCampaignName SHOULD return correct data WHEN given campaign Id is a number', () => {
        // given
        const campaignId = 123;
        const expectedCampaignName = "campaignName";
        spyOn(mockApiService, 'getPlainText').and.returnValue(of(expectedCampaignName));

        // when
        const actual = underTest.getCampaignName(campaignId);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expectedCampaignName);
        });
    });

    it( 'Method getCampaignName SHOULD set correct error message WHEN given campaign Id is not a number', () => {
        // given
        const campaignId = null;
        const responseOptions: ResponseOptions = new ResponseOptions();
        const errorMessage: string = "Campaign Id is not a number!";
        responseOptions.body = `{"errorMessage": "${errorMessage}"}`;
        spyOn( mockApiService, 'getPlainText' ).and.stub();

        // when
        const actual = underTest.getCampaignName( campaignId );

        // then
        actual.subscribe( value => {
            },
            error => {
                expect( error.body ).toBe( responseOptions.body );
                expect( mockApiService.getPlainText ).not.toHaveBeenCalled();
            } );
    } );

    it('Method getCampaignTypes SHOULD return correct data WHEN called', () => {
      // given
      const expected = '/v1/campaigns/types';

      // when
      const actual = underTest.getCampaignTypes();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });

  it('Method getCampaignStatuses SHOULD return correct data WHEN called', () => {
      // given
      const expected = '/v1/campaigns/statuses';

      // when
      const actual = underTest.getCampaignStatuses();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });

  it('Method getInfluencersIntegrationSetting SHOULD return correct data WHEN called', () => {
      // given
      const campaignId : number = 123;
      const url : string = '/v1/staff/campaign/influencers-integration-setting/123';
      const expected : SettingsDetails = new SettingsDetails( 'campaignName', '1', 'brandName', 'actionName', EmailTemplateFormat.html, 'campaignDescription' );

      spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

      // when
      const actual = underTest.getInfluencersIntegrationSetting( campaignId );

      // then
      expect( mockApiService.getData ).toHaveBeenCalledWith( url );
      actual.subscribe(value => {
          expect( value ).toBe( expected );
      });
  });

  it( 'Method updateInfluencersIntegrationSetting SHOULD send correct conditions and return correct data WHEN called', () => {
      // given
      const campaignId : number = 123;
      const brandName : string = 'brandName';
      const callToActionButtonName : string = 'actionName';
      const state : number = 0;
      const campaignDescription : string = 'campaignDescription';
      const url : string = '/v1/staff/campaign/influencers-integration-setting/update';
      const expected : number = 1;

      spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

      // when
      let actual = underTest.updateInfluencersIntegrationSetting( campaignId, brandName, state, callToActionButtonName, EmailTemplateFormat.html, campaignDescription );

      // then
      expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url, { campaignId: campaignId, brandName: brandName, state: state, callToActionButtonName: callToActionButtonName, format: 'HTML', campaignDescription: campaignDescription } );
      actual.subscribe( value => {
          expect( value ).toBe( expected );
      } );
  } );

  it( 'Method getBrandBiddingDetectionSettingDetail SHOULD send correct conditions and return correct data WHEN called', () => {
      // given
      const campaignId: number = 123;
      const url: string = '/v1/staff/campaigns/brand-bidding-detection/123';
      const locations: CityLocation[] = [ new CityLocation( '', '', 1.11, 2.22 ) ];
      const expected: BrandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'false', locations, ['MACKBOOK_PRO', 'IPAD_PRO'], 'EVERY_TWO_HOUR' );

      spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

      // when
      const actual = underTest.getBrandBiddingDetectionSettingDetail( campaignId );

      // then
      expect( mockApiService.getData ).toHaveBeenCalledWith( url );
      actual.subscribe( value => {
          expect( value ).toBe( expected );
      });
  });

  it( 'Method upsertBrandBiddingDetectionSettingDetail SHOULD send correct conditions and return correct data WHEN called', () => {
      // given
      const campaignId: number = 123;
      const keywords: string[] = [ "nike", "puma" ];
      const detectionStatus: string = "true";
      const cities: string[] = [ "Tokyo", "Jakarta" ];
      const url: string = '/v1/staff/campaigns/brand-bidding-detection/upsert';
      const expected: boolean = true;
      const devices = ['MACKBOOK_PRO', 'IPAD_PRO'];
      const frequency = 'EVERY_TWO_HOUR';
      spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

      // when
      const actual = underTest.upsertBrandBiddingDetectionSettingDetail( campaignId, keywords, cities,
          Boolean( JSON.parse( detectionStatus ) ), devices, frequency );

      // then
      expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url,
          { campaignId: campaignId, keywords: keywords, cities: cities, detectionStatus: true, devices: devices, frequency: frequency });
      actual.subscribe( value => {
          expect( value ).toBe( expected );
      });
  });

  it( 'Method insertCampaignBudget SHOULD send correct data and return correct data WHEN called', () => {
    // given
    const campaignId: number = 123;
    const campaignBudget: CampaignBudget = createCampaignBudget();
    const url: string = '/v1/staff/campaign/budget';
    const request: CampaignBudgetCreationRequest = new CampaignBudgetCreationRequest(
            campaignId, budgetName, month, type, cap, status, emailSenderLimit);

    const expected = { data: 11, isStatusOk: true };
    spyOn( mockApiService, 'postDataAndExtractDataWithStatus' ).and.returnValue( of( expected ) );

    // when
    const actual = underTest.insertCampaignBudget( campaignId, campaignBudget );

    // then
    expect( mockApiService.postDataAndExtractDataWithStatus ).toHaveBeenCalledWith( url, request );
    actual.subscribe( value => {
      expect( value ).toBe( expected );
    });
  });

  it( 'Method getCampaignBudget SHOULD send correct data and return correct data WHEN called', () => {
    // given
    const budgetId: number = 22;
    const expected: CampaignBudget = createCampaignBudget();
    spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

    // when
    const actual = underTest.getCampaignBudget( budgetId );

    // then
    expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/campaign/budget/22' );
    actual.subscribe( value => {
        expect( value ).toBe( expected );
    });
  });

  it( 'Method updateCampaignBudget SHOULD send correct data and return correct data WHEN called', () => {
    // given
    const campaignId: number = 234;
    const campaignBudget: CampaignBudget = createCampaignBudget();
    const url: string = '/v1/staff/campaign/budget';

    const expected = { data: 11, isStatusOk: true };
    spyOn( mockApiService, 'putDataAndExtractDataWithStatus' ).and.returnValue( of( expected ) );

    // when
    const actual = underTest.updateCampaignBudget( campaignId, campaignBudget );

    // then
    expect( mockApiService.putDataAndExtractDataWithStatus ).toHaveBeenCalledWith( url, 
        { id: budgetId, campaignId: campaignId, budgetName: budgetName, month: month,
            type: type, cap: cap, status: status, emailSenderLimit: emailSenderLimit } );
    actual.subscribe( value => {
      expect( value ).toBe( expected );
    });
  });

  it( 'Method getCampaignBudgets SHOULD send correct data and return correct data WHEN called', () => {
    // given
    const campaignId: number = 123;
    const fromMonth: string = '2021-12';
    const toMonth: string = '2022-01';
    const expected: CampaignBudget[] = [];
    spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

    // when
    const actual = underTest.getCampaignBudgets( campaignId, fromMonth, toMonth );

    // then
    expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/campaign/budget?campaignId=123&fromTargetMonth=2021%2d12&toTargetMonth=2022%2d01' );
    actual.subscribe( value => {
      expect( value ).toBe( expected );
    });
  });

  it( 'Method deleteCampaignBudget SHOULD send correct data and return correct data WHEN called', () => {
    // given
    const expected: boolean = true
    spyOn( mockApiService, 'deleteData' ).and.returnValue( of( expected ) );

    // when
    const actual = underTest.deleteCampaignBudget( budgetId );

    // then
    expect( mockApiService.deleteData ).toHaveBeenCalledWith( '/v1/staff/campaign/budget/11' );
    actual.subscribe( value => {
      expect( value ).toBe( expected );
    });
  });

  it( 'Method getFeaturedCampaigns SHOULD send correct parameter and return correct data WHEN called', () => {
    // given
    const countryCode: string = "MY";
    const expected: Item[] = [];
    spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

    // when
    const actual = underTest.getFeaturedCampaigns( countryCode );

    // then
    expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/campaigns/featured-campaigns?countryCode=MY' );
    actual.subscribe( value => {
        expect( value ).toBe( expected );
    });
  });
  
  it( 'Method upsertFeaturedCampaigns SHOULD send correct condition WHEN called', () => {
      // given
      const campaignIds: number[] = [];
      const countryCode: string = "SG";
      spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( true ) );

      // when
      const actual = underTest.upsertFeaturedCampaigns( campaignIds, countryCode );

      // then
      expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( '/v1/staff/campaigns/featured-campaigns/upsert',
              { campaignIds: campaignIds, countryCode: countryCode } );
  });

    it('Method addClicks SHOULD send correct formData WHEN called with valid file', () => {
        // given
        const file: File = new File([''], 'filename', { type: 'text/csv' });
        const formData = new FormData();
        formData.append('file', file);
        spyOn(mockApiService, 'putDataDragDrop').and.returnValue(of(null));

        // when
        const actual = underTest.addClicks(file);

        // then
        expect(mockApiService.putDataDragDrop).toHaveBeenCalledWith('/v1/staff/campaigns/clicks', formData);
        actual.subscribe(value => {
            expect(value).toBeNull();
        });
    });

    it('Method addClicks SHOULD handle error WHEN called with invalid file', () => {
        // given
        const file: File = new File([''], 'invalidfile', { type: 'text/csv' });
        spyOn(mockApiService, 'putDataDragDrop').and.returnValue(throwError('Error'));

        // when
        const actual = underTest.addClicks(file);

        // then
        actual.subscribe(
            () => {},
            error => {
                expect(error).toBe('Error');
            }
        );
    });

  function createCampaignBudget(): CampaignBudget {
      return new CampaignBudget( budgetId, budgetName, month, type, cap, progress, status, emailSenderLimit, currencyCode );
  }
});

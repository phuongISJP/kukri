import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import {
    CampaignService,
    CampaignDetailsComponent,
    Campaign,
    selfConversion,
    campaignStatus,
    Item,
    ItemGroup,
    CategoryReward,
    Reward
} from '../../../app';
import { Observable } from 'rxjs';
import { CountryService, LocalizationService, LocalStorageService, PublisherAccountService, SiteService } from '../../../app/shared/services';
import { TranslateService } from '@ngx-translate/core';
import { Assert } from 'src/test/assert';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { };
    navigateByUrl(): void {};
};

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignDetails( siteId: number, campaignId: number ): Observable<any> { return null; }
    getInfluencerCampaignDescription( campaignId: number ): Observable<any> {return null; }
};

class MockSiteService {
    getCurrentSiteId(): any { return null; };
};

class MockPublisherAccountService {
    getCurrency(): Observable<string> { return null };
};

class MockCountryService {
    getCountryCode() : any {}
}

class MockTranslateService {
    onLangChange: Observable<any> = null;
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return '';
    }
}

class MockLocalizationService {
    localize(...param) : any {};
    localizeWithParameters( message: string ): any {return null};
}

describe('CampaignDetailsComponent', () => {
    let underTest: CampaignDetailsComponent;
    const mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockTranslateService = new MockTranslateService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalizationService = new MockLocalizationService();
    const mockLocalStorageService = new MockLocalStorageService();
    const campaignId: number = 1;
    const campaign: Campaign = new Campaign( campaignId, '' );

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{ 'campaignId': '1' }])
        };

        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl'),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService},
                { provide: TranslateService, useValue: mockTranslateService},
                { provide: PublisherAccountService, useValue: mockPublisherAccountService},
                { provide: LocalizationService, useValue: mockLocalizationService},
                { provide: LocalStorageService, useValue: mockLocalStorageService},
            ]
        });
    });

    beforeEach(inject([Location, Router, ActivatedRoute, SiteService, CampaignService, CountryService, TranslateService, PublisherAccountService, LocalizationService, LocalStorageService],
        (location: Location, router: Router, route: ActivatedRoute, siteService: SiteService,
            campaignService: CampaignService, countryService: CountryService, translateService: TranslateService, publisherAccountService: PublisherAccountService,
            localizationService: LocalizationService, localStorageService: LocalStorageService) => {
            underTest = new CampaignDetailsComponent(location, router, route, siteService,
                campaignService, countryService, translateService, publisherAccountService, localizationService, localStorageService);
        }));

        it( 'Method ngOnInit SHOULD set correct campaign details WHEN API call is successful', fakeAsync(() => {
            // given
            const siteId = 2;
            spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
            spyOn( underTest, 'showLoader' ).and.stub();
            spyOn( underTest, 'findCampaignDetails' ).and.stub();
    
            // when
            underTest.ngOnInit();
            tick(50);
    
            // then
            expect( underTest.showLoader ).toHaveBeenCalled();
            expect( underTest.findCampaignDetails ).toHaveBeenCalled();
        }));

        it( 'Method findCampaignDetails SHOULD set correct data AND call correct function WHEN campaignStatus is terminated AND getCampaignDetails successfully', () => {
            // given
            const expectedCampaign = initCampaignDetails();
            expectedCampaign.campaignStatus = campaignStatus.terminated;
            spyOn( underTest, 'localizeConversionWindow' ).and.stub();
            spyOn( underTest, 'getDisplayLanguageValue' ).and.returnValue("TODO_EN");
            spyOn( underTest, 'setCurrency' ).and.stub();
            spyOn( underTest, 'setCategories' ).and.stub();
            spyOn( underTest, 'updateOnLanguageChange' ).and.stub();
            spyOn( underTest, 'hideLoader' ).and.stub();
            spyOn( underTest, 'countCategoryRewards' ).and.stub();
            spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( expectedCampaign ) );
            spyOn( mockCampaignService, 'getInfluencerCampaignDescription' ).and.returnValue( Observable.of('') );

            // when
            underTest.findCampaignDetails();
    
            // then
            expect( underTest.localizeConversionWindow ).toHaveBeenCalled();
            expect( underTest.campaign.displayDescription ).toEqual( "TODO_EN" );
            expect( underTest.validationTerm ).toEqual( "TODO_EN" );
            expect( underTest.requiredAction ).toEqual( "TODO_EN" );
            expect( underTest.rejectCondition ).toEqual( "TODO_EN" );
            expect( underTest.setCurrency ).toHaveBeenCalled();
            expect( underTest.isTerminatedCampaign ).toBeTruthy();
            expect( underTest.setCategories ).toHaveBeenCalled();
            expect( underTest.updateOnLanguageChange ).toHaveBeenCalled();
            expect( underTest.countCategoryRewards).toHaveBeenCalled();
            expect( underTest.hideLoader ).toHaveBeenCalled();
        });

        it( 'Method findCampaignDetails SHOULD set correct data AND call correct function WHEN campaignStatus is not terminated AND getCampaignDetails successfully', () => {
            // given
            const expectedCampaign = initCampaignDetails();
            expectedCampaign.campaignStatus = campaignStatus.running;
            spyOn( underTest, 'localizeConversionWindow' ).and.stub();
            spyOn( underTest, 'getDisplayLanguageValue' ).and.returnValue("TODO_EN");
            spyOn( underTest, 'setCurrency' ).and.stub();
            spyOn( underTest, 'setCategories' ).and.stub();
            spyOn( underTest, 'updateOnLanguageChange' ).and.stub();
            spyOn( underTest, 'countCategoryRewards' ).and.stub();
            spyOn( underTest, 'hideLoader' ).and.stub();
            spyOn( underTest, 'navigatePageNotFound' ).and.stub();
            spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( expectedCampaign ) );
            spyOn( mockCampaignService, 'getInfluencerCampaignDescription' ).and.returnValue( Observable.of('') );

            // when
            underTest.findCampaignDetails();
    
            // then
            expect( underTest.localizeConversionWindow ).toHaveBeenCalled();
            expect( underTest.campaign.displayDescription ).toEqual( "TODO_EN" );
            expect( underTest.validationTerm ).toEqual( "TODO_EN" );
            expect( underTest.requiredAction ).toEqual( "TODO_EN" );
            expect( underTest.rejectCondition ).toEqual( "TODO_EN" );
            expect( underTest.setCurrency ).toHaveBeenCalled();
            expect( underTest.isTerminatedCampaign ).toBeFalsy();
            expect( underTest.setCategories ).toHaveBeenCalled();
            expect( underTest.updateOnLanguageChange ).toHaveBeenCalled();
            expect( underTest.countCategoryRewards).toHaveBeenCalled();
            expect( underTest.hideLoader ).toHaveBeenCalled();
            expect( underTest.navigatePageNotFound ).not.toHaveBeenCalled();
        });

        it( 'Method findCampaignDetails SHOULD call hideLoader and navigatePageNotFound WHEN getCampaignDetails failed', () => {
            // given
            spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throwError("") );
            spyOn( mockCampaignService, 'getInfluencerCampaignDescription' ).and.returnValue( Observable.of('description') );
            spyOn( underTest, 'localizeConversionWindow' ).and.stub();
            spyOn( underTest, 'getDisplayLanguageValue' ).and.stub;
            spyOn( underTest, 'setCurrency' ).and.stub();
            spyOn( underTest, 'setCategories' ).and.stub();
            spyOn( underTest, 'updateOnLanguageChange' ).and.stub();
            spyOn( underTest, 'countCategoryRewards' ).and.stub();
            spyOn( underTest, 'hideLoader' ).and.stub();
            spyOn( underTest, 'navigatePageNotFound' ).and.stub();

            // when
            underTest.findCampaignDetails();
    
            // then
            expect( underTest.localizeConversionWindow ).not.toHaveBeenCalled();
            expect( underTest.setCurrency ).not.toHaveBeenCalled();
            expect( underTest.setCategories ).not.toHaveBeenCalled();
            expect( underTest.updateOnLanguageChange ).not.toHaveBeenCalled();
            expect( underTest.countCategoryRewards).not.toHaveBeenCalled();
            expect( underTest.hideLoader ).toHaveBeenCalled();
            expect( underTest.navigatePageNotFound ).toHaveBeenCalled();
        });

        it( 'Method findCampaignDetails SHOULD set influencer description WHEN getInfluencerCampaignDescription not empty', () => {
            // given
            const expected = 'description';
            const initCampaignDetail = initCampaignDetails();
            initCampaignDetail.campaignStatus = campaignStatus.running;
            initCampaignDetail.validationTermLocal = 'term local';
            initCampaignDetail.requiredActionLocal = 'action local';
            initCampaignDetail.rejectConditionLocal = 'condition local';

            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( 'id' );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( 'ID' );
            spyOn( underTest, 'localizeConversionWindow' ).and.stub();
            spyOn( underTest, 'setCurrency' ).and.stub();
            spyOn( underTest, 'setCategories' ).and.stub();
            spyOn( underTest, 'updateOnLanguageChange' ).and.stub();
            spyOn( underTest, 'countCategoryRewards' ).and.stub();
            spyOn( underTest, 'hideLoader' ).and.stub();
            spyOn( underTest, 'navigatePageNotFound' ).and.stub();
            spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( initCampaignDetail ) );
            spyOn( mockCampaignService, 'getInfluencerCampaignDescription' ).and.returnValue( Observable.of(expected) );

            // when
            underTest.findCampaignDetails();

            // then
            console.log(underTest.campaign);
            expect( underTest.campaign.displayDescription ).toEqual( expected );
        });

        it( 'Method findCampaignDetails SHOULD set publisher description WHEN getInfluencerCampaignDescription is empty', () => {
            // given
            const expected = '';
            const initCampaignDetail = initCampaignDetails();
            initCampaignDetail.campaignStatus = campaignStatus.running;
            initCampaignDetail.validationTermLocal = 'term local';
            initCampaignDetail.requiredActionLocal = 'action local';
            initCampaignDetail.rejectConditionLocal = 'condition local';

            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( 'id' );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( 'ID' );
            spyOn( underTest, 'localizeConversionWindow' ).and.stub();
            spyOn( underTest, 'setCurrency' ).and.stub();
            spyOn( underTest, 'setCategories' ).and.stub();
            spyOn( underTest, 'updateOnLanguageChange' ).and.stub();
            spyOn( underTest, 'countCategoryRewards' ).and.stub();
            spyOn( underTest, 'hideLoader' ).and.stub();
            spyOn( underTest, 'navigatePageNotFound' ).and.stub();
            spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( initCampaignDetail ) );
            spyOn( mockCampaignService, 'getInfluencerCampaignDescription' ).and.returnValue( Observable.of(expected) );

            // when
            underTest.findCampaignDetails();

            // then
            console.log(underTest.campaign);
            expect( underTest.campaign.displayDescription ).toEqual( 'TODO_EN' );
        });

        it( 'Method setCategories SHOULD should set correct values WHEN campaign has one main category', () => {
            // given
            underTest.campaign = campaign;
            const items: Item<any>[] = [new Item( 'itemName', 'itemValue' )];
            underTest.campaign.categories = [new ItemGroup( 'name', 'vale', items, true )];
    
            // when
            underTest.setCategories();
    
            // then
            expect( underTest.subCategories ).toEqual( items );
        });
    
        it( 'Method setCategories SHOULD should set correct values WHEN campaign has more than 1 main category', () => {
            // given
            underTest.campaign = campaign;
            underTest.campaign.categories = [new ItemGroup( 'name', 'value', [], true ), new ItemGroup( 'name1', 'value', [], true )];
    
            // when
            underTest.setCategories();
    
            // then
            expect( underTest.subCategories ).toEqual( [] );
        });
    
        it( 'Method getDisplayLanguageValue SHOULD return description WHEN localLanguageCode is lowercase of localCountyrCode and both descriptions are not empty string', () => {
            // given
            const localLanguageCode = 'id';
            const localCountryCode = 'ID';
            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( localCountryCode );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );
    
            const description = 'This is a local description.';
            const englishDescription = 'This is an english description.';
    
            // when
            const actual = underTest.getDisplayLanguageValue( description, englishDescription );
    
            // then
            Assert.assertSame( description, actual );
        });
    
        it( 'Method getDisplayLanguageValue SHOULD return english description WHEN localLanguageCode is lowercase of localCountyrCode and discription is empy string', () => {
            // given
            const localLanguageCode = 'id';
            const localCountryCode = 'ID';
            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( localCountryCode );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );
    
            const description = '';
            const englishDescription = 'This is an english description.';
    
            // when
            const actual = underTest.getDisplayLanguageValue( description, englishDescription );
    
            // then
            Assert.assertSame( englishDescription, actual );
        });
    
        it( 'Method getDisplayLanguageValue SHOULD return empty string WHEN languageCode is lowercase of localCountyrCode and both descriptions are empty string', () => {
            // given
            const localLanguageCode = 'id';
            const localCountryCode = 'ID';
            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( localCountryCode );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );
    
            const description = '';
            const englishDescription = '';
    
            // when
            const actual = underTest.getDisplayLanguageValue( description, englishDescription );
    
            // then
            assertDefaultString( actual );
        });
    
        it( 'Method getDisplayLanguageValue SHOULD return english description WHEN languageCode is not lowercase of localCountyrCode and both descriptions are not empty string', () => {
            // given
            const localLanguageCode = 'jp';
            const localCountryCode = 'ID';
            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( localCountryCode );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );
    
            const description = 'This is a local description.';
            const englishDescription = 'This is an english description.';
    
            // when
            const actual = underTest.getDisplayLanguageValue( description, englishDescription );
    
            // then
            Assert.assertSame( englishDescription, actual );
        });
    
        it( 'Method getDisplayLanguageValue SHOULD return description WHEN languageCode is not lowercase of localCountyrCode and english description is empty string', () => {
            // given
            const localLanguageCode = 'jp';
            const localCountryCode = 'ID';
            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( localCountryCode );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );
    
            const description = 'This is a description.';
            const englishDescription = '';
    
            // when
            const actual = underTest.getDisplayLanguageValue( description, englishDescription );
    
            // then
            Assert.assertSame( description, actual );
        });
    
        it( 'Method getDisplayLanguageValue SHOULD return empty string WHEN languageCode is not lowercase of localCountyrCode and both descriptions are empty string', () => {
            // given
            const localLanguageCode = 'jp';
            const localCountryCode = 'ID';
            spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( localCountryCode );
            spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );
    
            const description = '';
            const englishDescription = '';
    
            // when
            const actual = underTest.getDisplayLanguageValue( description, englishDescription );
    
            // then
            assertDefaultString( actual );
        });
    
        it( 'Method setCurrency SHOULD set correct currency code WHEN API call is successful', () => {
            // given
            const expectedCurrencyCode = "THB";
            spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( Observable.of( expectedCurrencyCode ) );
    
            // when
            underTest.setCurrency();
    
            // then
            expect( mockPublisherAccountService.getCurrency ).toHaveBeenCalled();
            expect( underTest.currencyCode ).toBe( expectedCurrencyCode );
        });

        it( 'Method localizeConversionWindow SHOULD call set Default value WHEN conversion window is empty', () => {
            // given
            const conversionWindow = "";
    
            // when
            underTest.localizeConversionWindow(conversionWindow);
    
            // then
            expect( underTest.localizedConversionWindow ).toBe(' - ');
        });
    
        it( 'Method localizeConversionWindow SHOULD call and set correct localized value WHEN conversion window is not empty', () => {
            // given
            const conversionWindow = "12 day(s) after affiliation link clicked.";
            const expected = "クリック発生後12日以内";
            spyOn( mockLocalizationService, 'localize' ).and.returnValue( '日' );
            spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( Observable.of( expected ) );
    
            // when
            const actual = underTest.localizeConversionWindow( conversionWindow );
    
            // then
            expect( underTest.localizedConversionWindow ).toBe( "クリック発生後12日以内" );
            expect( mockLocalizationService.localize ).toHaveBeenCalledWith('day(s)');
            expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalled();
        });

        it( 'Method countCategoryRewards SHOULD set correct category rewards count WHEN called', () => {
            // given
            const reward1: Reward = new Reward( 'c1', 'reward1', 11, 111, 'type', 'customerType1', 'customerTypeName1', true );
            const reward2: Reward = new Reward( 'c2', 'reward2', 12, 112, 'type', 'customerType2', 'customerTypeName2', true );
            const allCategoryRewards1: Reward[] = [ reward1, reward2 ];
            const categoryReward1: CategoryReward = new CategoryReward( null, allCategoryRewards1 );
    
            const reward3: Reward = new Reward( 'c3', 'reward1', 13, 113, 'type', 'customerType3', 'customerTypeName3', true );
            const allCategoryRewards2: Reward[] = [ reward3 ];
            const categoryReward2: CategoryReward = new CategoryReward( null, allCategoryRewards2 );
    
            const categoryRewards: CategoryReward[] = [ categoryReward1, categoryReward2 ];
            underTest.campaign = campaign;
            underTest.campaign.categoryRewards = categoryRewards;
    
            // when
            underTest.countCategoryRewards();
    
            // then
            expect( underTest.allCategoryRewardsCount ).toBe( 5 );
        });

        it( 'Method getMaxCategoryReward SHOULD set correct category reward count WHEN customerTypeName is empty and isAllSameRewardAmount is true and rewardType is not cpaSales and rewardByPublisherCurrency is not null', () => {
            // given
            const reward: Reward = new Reward( 'c1', 'reward1', 11, 111, 'CPA_FIXED', '', '', true );
    
            // when
            const actual = underTest.getMaxCategoryReward ( reward, 'IDR', 'SGD', 'Customer Type' );
    
            // then
            expect( actual ).toBe( 'Customer Type: Default - Sales (111 SGD)' );
        });
    
        it( 'Method getMaxCategoryReward SHOULD set correct category reward count WHEN customerTypeName is not empty and isAllSameRewardAmount is false and rewardType is cpaSales and rewardByPublisherCurrency is null', () => {
            // given
            const reward: Reward = new Reward( 'c2', 'reward2', 2.2, 222, 'CPA_SALES', 'new', 'new', false );
    
            // when
            const actual = underTest.getMaxCategoryReward ( reward, 'IDR', 'SGD', 'Customer Type1' );
    
            // then
            expect( actual ).toBe( 'Customer Type1: new - Sales (~2.2%)' );
        });

        function initCampaignDetails(): Campaign {
            const expectedCampaignDetails = new Campaign(1, 'Lazada CPS');
            expectedCampaignDetails.selfConversion = selfConversion.ALLOWED;
            expectedCampaignDetails.type = "CPA";
            expectedCampaignDetails.conversionWindow = "30 day(s) after the affiliate link is clicked";
            expectedCampaignDetails.description = "TODO",
            expectedCampaignDetails.englishDescription = "TODO_EN"
            expectedCampaignDetails.validationTermLocal = "TODO",
            expectedCampaignDetails.validationTermEnglish = "TODO_EN"
            expectedCampaignDetails.requiredActionLocal = "TODO",
            expectedCampaignDetails.requiredActionEnglish = "TODO_EN"
            expectedCampaignDetails.rejectConditionLocal = "TODO",
            expectedCampaignDetails.rejectConditionEnglish = "TODO_EN"
            return expectedCampaignDetails;
        }

        function assertDefaultString( actual: string ) {
            expect( actual ).not.toBeNull();
            expect( actual.length ).toBe( 3 );
            expect( actual ).toEqual( ' - ' );
        }
});

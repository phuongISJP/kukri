import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import {
    DetailsTabComponent
} from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/details-tab';
import {
    Campaign,
    CategoryReward,
    CategoryRewards,
    Item,
    ItemGroup,
    Reward
} from 'src/app/shared/models';
import {
    LocalizationService,
    LocalStorageService,
    PublisherAccountService
} from 'src/app/shared/services';
import { Assert } from 'src/test/assert';
import { TranslateService } from '@ngx-translate/core';
import {
    campaignGroupTargetDeviceTypes, rewardType,
    targetDevicesConfig,
} from '../../../../../../../app';
import { DomSanitizer } from "@angular/platform-browser";

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return '';
    }
}

class MockCategoryService {
}

class MockPublisherAccountService {
    getCurrency(): Observable<string> {
        return null;
    }
}

class MockTranslateService {
    onLangChange: Observable<any> = null;
}

class MockLocalizationService {
    localize() {}
    localizeWithParameters( message: string ): string {return null; }
}

describe( 'DetailsTabComponent Test', () => {
    let underTest: DetailsTabComponent;

    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalizationService = new MockLocalizationService();
    const campaignId = 111;
    const approved = 'APPROVED';
    const rejected = 'REJECTED';
    const campaign: Campaign = new Campaign( campaignId, '' );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: DomSanitizer, useClass: DomSanitizer }
            ]
        } );
        createMockElements();
    } );

    beforeEach( inject( [LocalStorageService, PublisherAccountService, LocalizationService, TranslateService, DomSanitizer],
            ( localStorageService: LocalStorageService,
              publisherAccountService: PublisherAccountService,
              localizationService: LocalizationService,
              translateService: TranslateService,
              sanitizer: DomSanitizer
              ) => {
                underTest = new DetailsTabComponent(
                    localStorageService,
                    publisherAccountService,
                    localizationService,
                    translateService,
                    sanitizer
                    );
            }
        )
    );

    it( 'Method ngOnInit SHOULD call correct method WHEN called', () => {
        // given
        underTest.campaign = campaign;
        spyOn( underTest, 'setValues' ).and.stub();
        spyOn( underTest, 'updateOnLanguageChange' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.updateOnLanguageChange ).toHaveBeenCalled();
    } );

    it( 'Method setValues SHOULD call correct methods and set correct values WHEN called', () => {
        // given
        const conversionWindow = 'conversionWindow';
        const description = 'description';
        const englishDescription = 'englishDescription';
        const validationTermLocal = 'validationTermLocal';
        const validationTermEnglish = 'validationTermEnglish';
        const requiredActionLocal = 'requiredActionLocal';
        const requiredActionEnglish = 'requiredActionEnglish';
        const rejectConditions = ['rejectCondition1', 'rejectCondition2'];
        const rejectConditionLocal = 'rejectConditionLocal';
        const rejectConditionEnglish = 'rejectConditionEnglish';

        const translatedValue = 'translatedValue';

        campaign.conversionWindow = conversionWindow;
        campaign.description = description;
        campaign.englishDescription = englishDescription;
        campaign.validationTermLocal = validationTermLocal;
        campaign.validationTermEnglish = validationTermEnglish;
        campaign.requiredActionLocal = requiredActionLocal;
        campaign.requiredActionEnglish = requiredActionEnglish;
        campaign.rejectConditions = rejectConditions;
        campaign.rejectConditionLocal = rejectConditionLocal;
        campaign.rejectConditionEnglish = rejectConditionEnglish;

        underTest.campaign = campaign;

        spyOn( underTest, 'localizeConversionWindow' ).and.stub();
        spyOn( underTest, 'getDisplayLanguageValue' ).and.returnValue( translatedValue );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'setTargetDevices' ).and.stub();
        spyOn( underTest, 'setCategories' ).and.stub();
        spyOn( underTest, 'countCategoryRewards' ).and.stub();
        spyOn( underTest, 'setCampaignApplications' ).and.stub();

        // when
        underTest.setValues();

        // then
        expect(underTest.localizeConversionWindow).toHaveBeenCalledWith(conversionWindow);

        expect(underTest.getDisplayLanguageValue).toHaveBeenCalledWith(description, englishDescription);
        expect(underTest.campaign.displayDescription).toBe(translatedValue);

        expect(underTest.getDisplayLanguageValue).toHaveBeenCalledWith(validationTermLocal, validationTermEnglish);
        expect(underTest.validationTerm).toBe(translatedValue);

        expect(underTest.getDisplayLanguageValue).toHaveBeenCalledWith(requiredActionLocal, requiredActionEnglish);
        expect(underTest.requiredAction).toBe(translatedValue);

        expect(underTest.getDisplayLanguageValue).toHaveBeenCalledWith(rejectConditionLocal, rejectConditionEnglish);
        expect(underTest.rejectCondition).toBe(translatedValue);
        expect(underTest.rejectConditions).toBe(rejectConditions);

        expect(underTest.setCurrency).toHaveBeenCalled();
        expect(underTest.setTargetDevices).toHaveBeenCalled();
        expect(underTest.setCategories).toHaveBeenCalled();
        expect(underTest.countCategoryRewards).toHaveBeenCalled();
        expect(underTest.setCampaignApplications).toHaveBeenCalled();
    });

    it( 'Method setCampaignApplications SHOULD set correct values WHEN called', () => {
        // given
        underTest.campaign = campaign;
        underTest.campaign.campaignApplication = 'MOBILE_APP_ONLY';

        // when
        underTest.setCampaignApplications();

        // then
        expect( underTest.campaignApplications.length ).toEqual( 3 );
        assertValues( underTest.campaignApplications[0], 'Web only', rejected );
        assertValues( underTest.campaignApplications[1], 'Mobile App only', approved );
        assertValues( underTest.campaignApplications[2], 'Web and Mobile App', rejected );
    });

    it( 'Method setTargetDevices SHOULD set correct values WHEN called', () => {
        // given
        underTest.campaign = campaign;
        underTest.campaign.deviceTypes = ['Android', 'iPhone'];
        underTest.availableTypes = 'WEB_ONLY';
        underTest.targetDeviceGroups = [...campaignGroupTargetDeviceTypes];
        const groupsToCheck = targetDevicesConfig.WEB_ONLY;
        spyOn( underTest, 'checkDevice' ).and.stub();

        // when
        underTest.setTargetDevices();

        // then
        expect(underTest.checkDevice).toHaveBeenCalledWith(0, false);
        expect(underTest.checkDevice).toHaveBeenCalledWith(1, false);
        expect(underTest.checkDevice).toHaveBeenCalledWith(2, false);
        expect(underTest.checkDevice).toHaveBeenCalledWith(3, false);
        expect(underTest.checkDevice).toHaveBeenCalledWith(4, false);
        expect(underTest.checkDevice).toHaveBeenCalledWith(3, true);
        expect(underTest.checkDevice).toHaveBeenCalledWith(4, true);
    });

    it( 'Method checkDevice SHOULD set correct values WHEN called', () => {
        // given
        underTest.campaign = campaign;
        underTest.targetDeviceGroups = [new ItemGroup('Mobile Browser', 'MOBILE_BROWSER', [new Item('Android', 'ANDROID', false),
            new Item('iPhone', 'IPHONE', false)])];
        underTest.campaign.deviceTypes = ['Android', 'iPhone'];
        const groupIndex = 0;
        const isChecked = true;

        // when
        underTest.checkDevice(groupIndex, isChecked);

        // then
        expect(underTest.targetDeviceGroups[groupIndex].items[0].checked).toBe(true);
        expect(underTest.targetDeviceGroups[groupIndex].items[1].checked).toBe(true);
    });

    it( 'Method setCategories SHOULD set correct values WHEN campaign has 1 main category', () => {
        // given
        underTest.campaign = campaign;
        const items: Item[] = [new Item( 'itemName', 'itemValue' )];
        underTest.campaign.categories = [new ItemGroup( 'name', 'vale', items, true )];

        // when
        underTest.setCategories();

        // then
        expect( underTest.subCategories ).toEqual( items );
    });


    it( 'Method setCategories SHOULD set correct values WHEN campaign has more than 1 main category', () => {
        // given
        underTest.campaign = campaign;
        const items: Item[] = [];
        underTest.campaign.categories = [new ItemGroup( 'name', 'value', items, true ), new ItemGroup( 'name1', 'value', items, true )];

        // when
        underTest.setCategories();

        // then
        expect( underTest.subCategories ).toEqual( [] );
    });

    it( 'Method getDisplayLanguageValue SHOULD return description WHEN localLanguageCode is lowercase of localCountyrCode and both descriptions are not empty string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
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
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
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
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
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
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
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
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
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
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        assertDefaultString( actual );
    });

    it( 'Method setCurrency SHOULD set correct CurrencyCode WHEN API call is successful', () => {
        // given
        const expectedCurrencyCode = 'THB';
        spyOn(mockPublisherAccountService, 'getCurrency').and.returnValue(Observable.of(expectedCurrencyCode));
        underTest.isLoading = true;

        // when
        underTest.setCurrency();

        // then
        expect(mockPublisherAccountService.getCurrency).toHaveBeenCalled();
        expect(underTest.currencyCode).toBe(expectedCurrencyCode);
        expect(underTest.isLoading).toBeFalsy();
    });

    it( 'Method localizeConversionWindow SHOULD call set Default value WHEN conversion window is empty', () => {
        // given
        const conversionWindow = '';

        // when
        underTest.localizeConversionWindow( conversionWindow );

        // then
        expect( underTest.localizedConversionWindow ).toBe( ' - ' );
    } );

    it( 'Method localizeConversionWindow SHOULD call and set correct localized value WHEN conversion window is not empty', () => {
        // given
        const conversionWindow = '12 day(s) after affiliation link clicked.';
        const expected = 'クリック発生後12日以内';
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( '日' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( Observable.of( expected ) );

        // when
        const actual = underTest.localizeConversionWindow( conversionWindow );

        // then
        expect( underTest.localizedConversionWindow ).toBe( 'クリック発生後12日以内' );
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith('day(s)');
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalled();
    });

    it( 'Method countCategoryRewards SHOULD set correct category rewards count WHEN called', () => {
        // given
        const reward1: Reward = new Reward( 'c1', rewardType.cpaSales, 13, 11, 1111, 1, 'name1', 'customerType1', 'customerTypeName1',
            false, '2024-05-01 00:00:00', '2024-05-31 23:59:59', false);
        const reward2: Reward = new Reward( 'c2', rewardType.cpaSales, 2.3, 2.2, 222, 1, 'name2', 'customerType2', 'customerTypeName2',
            false, '2024-05-01 00:00:00', '2024-05-31 23:59:59', false );
        const allCategoryRewards1: CategoryReward[] = [
            new CategoryReward('cr1', 'type', 'name', 99, 100, 'customerType', '2024-05-01 00:00:00', '2024-05-31 23:59:59', false ),
            new CategoryReward('cr2', 'type', 'name', 99, 100, 'customerType', '2024-05-01 00:00:00', '2024-05-31 23:59:59', false ),
        ];
        const reward3: Reward = new Reward( 'c3', rewardType.cpaSales, 3.3, 3.3, 333, 1, 'name3',  'customerType3',  'customerTypeName3',
            false, '2024-05-01 00:00:00', '2024-05-31 23:59:59', false );
        const allCategoryRewards2: CategoryReward[] = [
            new CategoryReward('cr3', 'type', 'name', 99, 100, 'customerType', '2024-05-01 00:00:00', '2024-05-31 23:59:59', false ),
        ];
        const categoryReward2: CategoryRewards = new CategoryRewards( reward3, allCategoryRewards2 );

        const categoryRewards: CategoryRewards[] = [
            new CategoryRewards( reward1, allCategoryRewards1 ),
            categoryReward2];
        underTest.campaign = campaign;
        underTest.campaign.categoryRewards = categoryRewards;

        // when
        underTest.countCategoryRewards();

        // then
        expect( underTest.allCategoryRewardsCount ).toBe( 5 );
    } );

    it( 'Method getMaxCategoryReward SHOULD set correct category reward count WHEN customerTypeName is empty and isAllSameRewardAmount is true and rewardType is not cpaSales and rewardByPublisherCurrency is not null', () => {
        // given
        const reward: Reward = new Reward( 'c1', rewardType.cpaFixed, 110, 111, 1000, 111, 'name1', null, null,
            true, '2024-05-01 00:00:00', '2024-05-31 23:59:59', false );

        // when
        const actual = underTest.getMaxCategoryReward( reward, 'IDR', 'SGD', 'Customer Type', 'Max reward' );

        // then
        expect( actual ).toBe( 'Customer Type: Default - Sales (111 SGD)' );
    } );

    it('Method getMaxCategoryReward SHOULD set correct category reward count WHEN customerTypeName is not empty and isAllSameRewardAmount is false and rewardType is cpaSales and rewardByPublisherCurrency is null', () => {
        // given
        const reward: Reward = new Reward('c2', rewardType.cpaSales, 2.3, 2.2, 1000, 222, 'name2', 'customerType2', 'customerTypeName2',
            false, '2024-05-01 00:00:00', '2024-05-31 23:59:59', false);

        const expected = 'Customer Type1: customerTypeName2 - Sales (~222 IDR)';

        // when
        const actual = underTest.getMaxCategoryReward(reward, 'IDR', 'IDR', 'Customer Type1', 'Max reward');

        // then
        expect(actual).toBe(expected);
    });


    it( 'Method handleShowMore SHOULD set correct value WHEN showFullCountries is false', () => {
        // given
        underTest.showFullCountries = false;
        createMockElements();
        const lines = document.getElementsByClassName('restriction-item');
        for (let i = lines.length - 1; i >= 5; i++) {
            spyOn(lines[i].classList, 'add').and.stub();
        }

        // when
        underTest.handleShowMore();

        // then
        for (let i = lines.length - 1; i >= 5; i++) {
            expect(lines[i].classList.add).toHaveBeenCalled();
        }
        removeMockElements();
    } );

    it( 'Method handleShowMore SHOULD set correct value WHEN showFullCountries is true', () => {
        // given
        underTest.showFullCountries = true;
        createMockElements();
        const lines = document.getElementsByClassName('restriction-item');
        for (let i = lines.length - 1; i >= 5; i++) {
            spyOn(lines[i].classList, 'remove').and.stub();
        }

        // when
        underTest.handleShowMore();

        // then
        for (let i = lines.length - 1; i >= 5; i++) {
            expect(lines[i].classList.remove).toHaveBeenCalled();
        }
        removeMockElements();
    } );

    it( 'Method showMoreToggle SHOULD set correct value WHEN called', () => {
        // given
        underTest.showFullCountries = false;
        spyOn(underTest, 'handleShowMore').and.stub();

        // when
        underTest.showMoreToggle();

        // then
        expect(underTest.showFullCountries).toBeTruthy();
        expect(underTest.handleShowMore).toHaveBeenCalled();
    } );

    function assertValues( item: Item, name?: string, value?: number | string ) {
        expect( item.name ).toEqual( name );
        expect( item.value ).toEqual( value );
    }

    function assertDefaultString( actual: string ) {
        expect( actual ).not.toBeNull();
        expect( actual.length ).toBe( 3 );
        expect( actual ).toEqual( ' - ' );
    }

    function createMockElements() {
        const lines = document.createElement('div');
        for (let i = 0; i < 10; i++) {
            const line = document.createElement('div');
            line.classList.add('restriction-item');
            lines.appendChild(line);
        }
    }

    function removeMockElements() {
        const elements = document.getElementsByClassName('restriction-item');
        while (elements.length > 0) {
            elements[0].parentNode.removeChild(elements[0]);
        }
    }
});

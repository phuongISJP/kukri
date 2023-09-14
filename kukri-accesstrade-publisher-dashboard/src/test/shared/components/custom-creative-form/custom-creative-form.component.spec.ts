import {inject, TestBed} from '@angular/core/testing';
import {BehaviorSubject, Observable} from 'rxjs';
import {
    AcceptedUrl,
    AcceptedUrls,
    ADDITIONAL_SUB_ID,
    AdditionalSubId,
    CreativeService,
    CustomCreative,
    CustomCreativeData,
    CustomCreativeFormComponent,
    CustomCreativeLinksSearchCondition,
    defaultAcceptedLandingUrlsPattern,
    GoogleChartsService,
    INPUT_MAX_URL,
    Item,
    ItemGroup,
    MomentService,
    reportColumnType,
    SiteService,
    SubId,
    SubIdGroup
} from '../../../../app';
import {Assert} from '../../../assert';
import {
    CampaignAcceptLinkRule
} from '../../../../app/shared/models/campaigns/creatives/campaign-accept-link-rule.model';
import {Subscription} from 'rxjs/Subscription';
import {ElementRef} from "@angular/core";

class MockCreativeService {

    currentPageCustomCreatives: BehaviorSubject<CustomCreativeData> = new BehaviorSubject<CustomCreativeData>(null);
    currentPageCustomCreatives$: Observable<CustomCreativeData> = this.currentPageCustomCreatives.asObservable();

    listCustomCreatives(siteId: number, campaignId: number, conditions: any): Observable<any> {
        return null;
    }
    getCustomCreativeAcceptedUrls(siteId: number, campaignId: number): Observable<any> {
        return null;
    }

    getCustomCreativeEnabledCampaigns( siteId: number ): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }

    listSubIds(siteId: number): Observable<SubIdGroup> {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth(): boolean {
        return false;
    }
}

class MockMomentService {
    getMoment() {
        return null;
    }
    formatDate( momentDate: any, dateFormat: string ): string {
        return null;
    }

    getDateToday(): any {
        return null;
    }

    getDateDaysBefore( days: number ): any {
        return null;
    }
}
describe("CustomCreativeFormComponent Test", () => {
    let underTest: CustomCreativeFormComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockMomentService = new MockMomentService();
    const siteId: number = 100;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService},
                { provide: MomentService, useValue: mockMomentService}
            ]
        });
    });

    beforeEach(
        inject([CreativeService, SiteService, GoogleChartsService, MomentService],
            (
                creativeService: CreativeService,
                siteService: SiteService,
                googleChartsService: GoogleChartsService,
                momentService: MomentService
            ) => {
                underTest = new CustomCreativeFormComponent(
                    siteService,
                    creativeService,
                    googleChartsService,
                    momentService,
                );
                underTest.customCreativeSubscription = new Subscription();
            }
        )
    );

    it('Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const landingUrls: AcceptedUrl[] = [{ "displayValue": '', "validationValue": '' }];
        const imageUrls: AcceptedUrl[] = [{ "displayValue": '', "validationValue": '' }];
        const acceptedUrls: AcceptedUrls = { "landingUrls": landingUrls, "imageUrls": imageUrls };
        const subIdGroups: SubIdGroup = new SubIdGroup();
        underTest.isCustomCreativeAvailable = true;
        underTest.isMultipleCustomCreative = false;
        underTest.isMobileView = false;
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(mockGoogleChartsService, 'isSmartPhoneWidth').and.returnValue(false);
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        spyOn(mockCreativeService, 'getCustomCreativeEnabledCampaigns').and.returnValue(Observable.of([]));
        spyOn(mockSiteService, 'listSubIds').and.returnValue(Observable.of(subIdGroups));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.acceptedUrls).not.toBeNull();
        expect(underTest.subIds).not.toBeNull();
        expect(underTest.siteId).toEqual(siteId);
        expect(underTest.isMobileView).toBeFalsy();
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockCreativeService.getCustomCreativeAcceptedUrls).toHaveBeenCalledWith(siteId, underTest.campaignId);
        expect(mockCreativeService.getCustomCreativeEnabledCampaigns).not.toHaveBeenCalledWith(siteId);
        expect(mockSiteService.listSubIds).toHaveBeenCalledWith(siteId);
    });

    it( 'Method getCustomCreativeEnabledCampaigns SHOULD work correctly WHEN not occurred error', () => {
        // given
        const campaigns = [
            {
                campaignId: 100,
                campaignName: 'test campaign',
                ruleType: 'test',
                shouldStartWithDomain: [
                    'https://google.com',
                    'http://perfectbeauty.id'
                ]
            }
        ];
        const siteId = 100;
        const expectCampaignsForSelector = Array( new ItemGroup( 'test campaign', 100 ) );
        const expectCampaignAcceptLinkRules = Array(
            new CampaignAcceptLinkRule(
                100,
                'test campaign',
                'test',
                ['https://google.com', 'http://perfectbeauty.id'] )
        );
        underTest.campaignsForSelector = expectCampaignsForSelector;
        underTest.campaignAcceptLinkRules = expectCampaignAcceptLinkRules;
        spyOn( mockCreativeService, 'getCustomCreativeEnabledCampaigns' ).and.returnValue( Observable.of( campaigns ) );

        // when
        underTest.getCustomCreativeEnabledCampaigns( siteId );

        // then
        expect( mockCreativeService.getCustomCreativeEnabledCampaigns ).toHaveBeenCalledWith( siteId );
        expect( underTest.campaignsForSelector ).toEqual( expectCampaignsForSelector );
        expect( underTest.campaignAcceptLinkRules ).toEqual( expectCampaignAcceptLinkRules );
    } );

    it( 'Method getCustomCreativeEnabledCampaigns SHOULD work correctly WHEN not occurred error and not have campaigns', () => {
        // given
        const campaigns = [];
        const siteId = 10;
        underTest.campaignsForSelector = [];
        underTest.campaignAcceptLinkRules = [];
        spyOn( mockCreativeService, 'getCustomCreativeEnabledCampaigns' ).and.returnValue( Observable.of( campaigns ) );

        // when
        underTest.getCustomCreativeEnabledCampaigns( siteId );

        // then
        expect( mockCreativeService.getCustomCreativeEnabledCampaigns ).toHaveBeenCalledWith( siteId );
        expect( underTest.campaignsForSelector ).toEqual( [] );
        expect( underTest.campaignAcceptLinkRules ).toEqual( [] );
    } );

    it( 'Method landingUrlsChanged SHOULD work correctly WHEN not occurred error', () => {
        // given
        underTest.urls = 'https://facebook.com/ \n https://shopee.vn/';
        underTest.campaignAcceptLinkRules = [
            {
                campaignName: 'Campaign A',
                campaignId: 123,
                shouldStartWithDomain: ['https://facebook.com/'],
                ruleType: 'LANDING_AND_IMAGE_URL'
            },
        ];
        underTest.selectedCampaign = new Item( 'Campaign A', 123 );
        underTest.invalidLandingUrls = Array( new AcceptedUrl( 'https://shopee.vn/' ) );

        // when
        underTest.landingUrlsChanged();

        // then
        expect( underTest.newCustomCreative.landingUrls ).toEqual( ['https://facebook.com/', 'https://shopee.vn/'] );
        expect( underTest.invalidLandingUrls ).toEqual( [new AcceptedUrl('https://shopee.vn/')] );
        expect( underTest.selectedCampaign ).toEqual( new Item( 'Campaign A', 123 ) );
        expect( underTest.landingUrls ).toEqual( [
            new AcceptedUrl( 'https://facebook.com/' ),
        ] );
        expect( underTest.acceptedUrls.imageUrls ).toEqual( [new AcceptedUrl( 'https://facebook.com/' )] );
        expect( underTest.acceptedUrls.landingUrls ).toEqual( [new AcceptedUrl( 'https://facebook.com/' )] );
        expect( underTest.alertAcceptedUrlFormat ).toBe( true );
        expect( underTest.isNotAcceptedlandingUrlsFormat ).toBe( false );

    } );

    it('Method setDefaultLabelCustomSubIds SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.defaultSubId = [new SubId(), new SubId()];

        // when
        underTest.setDefaultLabelCustomSubIds();

        // then
        expect(underTest.subIds.length).toEqual(2);
        expect(underTest.subIds[0].label).toEqual('Custom Sub ID 1');
        expect(underTest.subIds[1].label).toEqual('Custom Sub ID 2');
    });

    it('Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        underTest.utms = [];
        underTest.targets = [];
        underTest.opts = [];
        const setAdditionalSubIdsItemSpyOn = spyOn(underTest, 'setAdditionalSubIdsItem');
        const cleanUpSubIdFieldsSpyOn = spyOn(underTest, 'cleanUpSubIdFields');
        setAdditionalSubIdsItemSpyOn.withArgs(underTest.utms).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs(underTest.targets).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs(underTest.opts).and.stub();
        spyOn(underTest, 'setOriginalCreative').and.stub();
        cleanUpSubIdFieldsSpyOn.withArgs(0).and.stub();
        cleanUpSubIdFieldsSpyOn.withArgs(1).and.stub();
        cleanUpSubIdFieldsSpyOn.withArgs(2).and.stub();
        cleanUpSubIdFieldsSpyOn.withArgs(3).and.stub();

        // when
        underTest.generate();

        // then
        expect(underTest.setAdditionalSubIdsItem).toHaveBeenCalledWith(underTest.utms);
        expect(underTest.setAdditionalSubIdsItem).toHaveBeenCalledWith(underTest.targets);
        expect(underTest.setAdditionalSubIdsItem).toHaveBeenCalledWith(underTest.opts);
        expect(underTest.showOptions).toBeFalsy();
        expect(underTest.selectedCampaign).toBeNull();
        expect(underTest.cleanUpSubIdFields).toHaveBeenCalledWith(0);
        expect(underTest.cleanUpSubIdFields).toHaveBeenCalledWith(1);
        expect(underTest.cleanUpSubIdFields).toHaveBeenCalledWith(2);
        expect(underTest.cleanUpSubIdFields).toHaveBeenCalledWith(3);
        expect(underTest.subIdTabSelected).toEqual(0);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for utms tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        const utms = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        spyOn(underTest, 'initAdditionalSubId').withArgs(ADDITIONAL_SUB_ID.UTMS).and.returnValue(utms);
        underTest.isUtmSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(0);

        // then
        expect(underTest.utms).not.toBeNull();
        expect(underTest.utms[0].value).toEqual('value1');
        expect(underTest.utms[1].value).toEqual('value2');
        expect(underTest.isUtmSubIdTabValid).toBeTruthy();
        expect(underTest.initAdditionalSubId).toHaveBeenCalledWith(ADDITIONAL_SUB_ID.UTMS);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for targets tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        const targets = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        spyOn(underTest, 'initAdditionalSubId').withArgs(ADDITIONAL_SUB_ID.TARGETS).and.returnValue(targets);
        underTest.isTargetSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(1);

        // then
        expect(underTest.targets).not.toBeNull();
        expect(underTest.targets[0].value).toEqual('value1');
        expect(underTest.targets[1].value).toEqual('value2');
        expect(underTest.isTargetSubIdTabValid).toBeTruthy();
        expect(underTest.initAdditionalSubId).toHaveBeenCalledWith(ADDITIONAL_SUB_ID.TARGETS);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for opts tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        const opts = Array({ "label": "label1", "placeHolder": "", "value": "value1" },
            { "label": "label2", "placeHolder": "", "value": "value2" });
        spyOn(underTest, 'initAdditionalSubId').withArgs(ADDITIONAL_SUB_ID.OPTS).and.returnValue(opts);
        underTest.isOptSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(2);

        // then
        expect(underTest.opts.length).toEqual(0);
        expect(underTest.isOptSubIdTabValid).toBeTruthy();
    });

    it('Method cleanUpSubIdFields SHOULD set default value for custom tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        underTest.subIds = Array({ "label": "label1", "name": "name1", "value": "value1" },
            { "label": "label2", "name": "name2", "value": "value2" });
        underTest.isCustomSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(3);

        // then
        expect(underTest.subIds).not.toBeNull();
        expect(underTest.subIds.length).toEqual(0);
        expect(underTest.isCustomSubIdTabValid).toBeTruthy();
    });

    it('Method setOriginalCreative SHOULD set landing url WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is not null', () => {
        // given
        underTest.isCustomCreativeAvailable = false;
        const landingUrl = 'landingUrl';
        underTest.selectedOriginalCreative = new ItemGroup('name', landingUrl);

        // when
        underTest.setOriginalCreative();

        // then
        expect(underTest.newCustomCreative.landingUrl).toBe(landingUrl);
    });

    it('Method setOriginalCreative SHOULD not set landing url WHEN isCustomCreativeAvailable and isMultipleCustomCreative are false and selectedOriginalCreative is null', () => {
        // given
        underTest.newCustomCreative.landingUrl = '';
        underTest.isCustomCreativeAvailable = false;
        underTest.isMultipleCustomCreative = false;
        underTest.selectedOriginalCreative = null;

        // when
        underTest.setOriginalCreative();

        // then
        expect(underTest.newCustomCreative.landingUrl).toEqual('');
    });


    it('Method validatorMaxLengthOfSubId SHOULD return true WHEN the length of input is over 64 character', () => {
        // given
        const expected = true;
        const text = 'Im just only testing';
        spyOn(underTest, 'validatorMaxLengthOfSubId').and.returnValue(expected);

        // when
        const actual = underTest.validatorMaxLengthOfSubId(text);

        // then
        Assert.assertSame(expected, actual);
    });


    it('Method validatorCharacterOfSubId SHOULD return false WHEN the input has the character is allowed by the regex partern ', () => {
        // given
        const input = '{}_++_{}-[]()[]()'

        // when
        const actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeFalsy();
    });

    it('Method validatorCharacterOfSubId SHOULD return true WHEN the input has the character is not allowed by the regex partern ', () => {
        // given
        const input = 'ký tự không phải english';

        // when
        const actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeTruthy();
    });

    it('Method setAdditionalSubIdsItem SHOULD work correctly WHEN called', () => {
        // given
        underTest.newCustomCreative.subIds = [];
        const additionalSubIds: AdditionalSubId[] = Array(
            {"label": "opt1", "uiLabel": "Opt Sub ID 1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "opt2", "uiLabel": "Opt Sub ID 2", "placeHolder": "placeHolder2", "value": "" },
            { "label": "opt3", "uiLabel": "Opt Sub ID 3", "placeHolder": "placeHolder3", "value": "value3" });

        // when
        underTest.setAdditionalSubIdsItem(additionalSubIds);

        // then
        expect(underTest.newCustomCreative.subIds.length).toEqual(2);
    });

    it('Method hasDuplicate SHOULD return true WHEN duplicate name exists', () => {
        // given
        underTest.subIds = initSubIds();

        // when 
        underTest.hasDuplicates("name1");

        // then
        expect(underTest.hasDuplicates).toBeTruthy();
    });

    it( 'Method validateUrl SHOULD return true when url in accepted domains', () => {
        // given
        const url = 'https://example.com';
        const domains = ['https://example.com'];

        // when
        const result = underTest.validateUrl( url, domains );

        // then
        expect( result ).toBe( true );
    } );

    it( 'Method validateUrl SHOULD return false when url not in accepted domains', () => {
        // given
        const url = 'https://example.com';
        const domains = ['https://example1.com'];

        // when
        const result = underTest.validateUrl( url, domains );

        // then
        expect( result ).toBe( false );
    } );

    it( 'Method validateUrl SHOULD return false WHEN url does not start with domain and does not match domain with wildcard character', () => {
        // given
        const url = 'https://www.example.com/path/to/page';
        const domains = ['*.example.org'];

        // when
        const result = underTest.validateUrl( url, domains );

        // then
        expect( result ).toBe( false );
    } );

    it( 'Method validateUrl SHOULD return true WHEN url has a query parameter and matches domain with wildcard character', () => {
        // given
        const url = 'https://subdomain.example.com/path/to/page?param=value';
        const domains = ['*.example.com'];

        // when
        const result = underTest.validateUrl( url, domains );

        // then
        expect(result).toBe(true);
    } );

    it('Method validateUrl SHOULD return true WHEN url has a fragment and matches domain with wildcard character', () => {
        // given
        const url = 'https://subdomain.example.com/path/to/page#fragment';
        const domains = ['*.example.com'];

        // when
        const result = underTest.validateUrl( url, domains );

        // then
        expect(result).toBe(true);
    });

    it('Method validatorMaximumUrls SHOULD return true WHEN urls lenght greater than max url', () => {
        // given
        const urls = [];
        for (let i = 0; i < INPUT_MAX_URL + 1; i++) {
            urls.push('https://subdomain.example.com/path/to/page#fragment');
        }     

        spyOn(underTest, 'textSeparator').and.returnValue(urls);

        // when
        const result = underTest.validatorMaximumUrls();

        // then
        expect(result).toBeTruthy();
    });

    it('Method validatorMaximumUrls SHOULD return false WHEN urls lenght less than max url', () => {
        // given
        const urls = [];
        for (let i = 0; i < INPUT_MAX_URL; i++) {
            urls.push('https://subdomain.example.com/path/to/page#fragment');
        }     

        spyOn(underTest, 'textSeparator').and.returnValue(urls);

        // when
        const result = underTest.validatorMaximumUrls();

        // then
        expect(result).toBeFalsy();
    });

    it('Method validFields SHOULD return true WHEN isUtmSubIdTabValid and isTargetSubIdTabValid and isOptSubIdTabValid and isCustomSubIdTabValid and is not inValidCreativeName and isMultipleCustomCreative and isAcceptedlandingUrlsFormat and not alertAcceptedUrlFormat and validImageUrl and selectedCampaign and urls is greater than zero', () => {
        // given
       underTest.isUtmSubIdTabValid = true;
       underTest.isTargetSubIdTabValid = true;
       underTest.isOptSubIdTabValid = true;
       underTest.isCustomSubIdTabValid = true;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeTruthy();
    });

    it('Method validFields SHOULD return true WHEN isNotUtmSubIdTabValid and isTargetSubIdTabValid and isOptSubIdTabValid and isCustomSubIdTabValid and is not inValidCreativeName and isCustomCreativeAvailable and validLandingUrl and validImageUrl', () => {
        // given
       underTest.isUtmSubIdTabValid = false;
       underTest.isTargetSubIdTabValid = true;
       underTest.isOptSubIdTabValid = true;
       underTest.isCustomSubIdTabValid = true;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeFalsy();
    });
    it('Method validFields SHOULD return true WHEN isUtmSubIdTabValid and isNotTargetSubIdTabValid and isOptSubIdTabValid and isCustomSubIdTabValid and is not inValidCreativeName and isCustomCreativeAvailable and validLandingUrl and validImageUrl', () => {
        // given
       underTest.isUtmSubIdTabValid = true;
       underTest.isTargetSubIdTabValid = false;
       underTest.isOptSubIdTabValid = true;
       underTest.isCustomSubIdTabValid = true;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeFalsy();
    });

    it('Method validFields SHOULD return true WHEN isUtmSubIdTabValid and isTargetSubIdTabValid and isNotOptSubIdTabValid and isCustomSubIdTabValid and is not inValidCreativeName and isCustomCreativeAvailable and validLandingUrl and validImageUrl', () => {
        // given
       underTest.isUtmSubIdTabValid = true;
       underTest.isTargetSubIdTabValid = true;
       underTest.isOptSubIdTabValid = false;
       underTest.isCustomSubIdTabValid = true;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeFalsy();
    });

    it('Method validFields SHOULD return true WHEN isUtmSubIdTabValid and isTargetSubIdTabValid and isOptSubIdTabValid and isNotCustomSubIdTabValid and is not inValidCreativeName and isCustomCreativeAvailable and validLandingUrl and validImageUrl', () => {
        // given
       underTest.isUtmSubIdTabValid = true;
       underTest.isTargetSubIdTabValid = true;
       underTest.isOptSubIdTabValid = true;
       underTest.isCustomSubIdTabValid = false;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeFalsy();
    });

    it('Method validFields SHOULD return true WHEN isUtmSubIdTabValid and isTargetSubIdTabValid and isOptSubIdTabValid and isCustomSubIdTabValid and is not inValidCreativeName and isNotCustomCreativeAvailable and isNotMultipleCustomCreative and selectedOriginalCreative', () => {
        // given
       underTest.isUtmSubIdTabValid = true;
       underTest.isTargetSubIdTabValid = true;
       underTest.isOptSubIdTabValid = true;
       underTest.isCustomSubIdTabValid = true;
       underTest.isCustomCreativeAvailable = false;
       underTest.isMultipleCustomCreative = false;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;
       underTest.selectedOriginalCreative = new Item ();

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeTruthy();
    });

    it('Method validFields SHOULD return false WHEN isUtmSubIdTabValid and isTargetSubIdTabValid and isOptSubIdTabValid and isCustomSubIdTabValid and is not inValidCreativeName', () => {
        // given
       underTest.isUtmSubIdTabValid = true;
       underTest.isTargetSubIdTabValid = true;
       underTest.isOptSubIdTabValid = true;
       underTest.isCustomSubIdTabValid = true;
       underTest.isCustomCreativeAvailable = true;
       underTest.isMultipleCustomCreative = false;
       const inValidCreativeName = undefined;
       const invalidLandingUrl = undefined;
       const invalidImageUrl = undefined;
       underTest.selectedOriginalCreative = new Item ();

        // when
        const result = underTest.validFields(inValidCreativeName, invalidLandingUrl, invalidImageUrl);

        // then
        expect(result).toBeTruthy();
    });

    it('Method openFormatIsNotAcceptedUrl SHOULD return correct data WHEN called', () => {
        // when
        underTest.openFormatIsNotAcceptedUrl();

        // then
        expect(underTest.isVisibleAcceptedUrlFormat).toBeTruthy();
        expect(underTest.isDomainRule).toBeFalsy();
    });

    it('Method getCustomCreativeAcceptedUrls SHOULD return correct WHEN called', () => {
        // given
        const acceptedUrls = new AcceptedUrls();
        acceptedUrls.imageUrls = [new AcceptedUrl('https://subdomain.example.com', 'https://subdomain[.]example[.]com*')];
        acceptedUrls.landingUrls = [new AcceptedUrl('https://subdomain.example.com', 'https://subdomain[.]example[.]com*')];
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        // when
        underTest.getCustomCreativeAcceptedUrls();

        // then
        expect(underTest.acceptedUrls).toEqual(acceptedUrls);
        expect(underTest.acceptedLandingUrlsPattern).toEqual('https://subdomain[.]example[.]com*');
        expect(underTest.acceptedImageUrlsPattern).toEqual('https://subdomain[.]example[.]com*');
    });
    it('Method getCustomCreativeAcceptedUrls SHOULD return acceptedImageUrlsPattern is default value WHEN imageUrls is empty', () => {
        // given
        const acceptedUrls = new AcceptedUrls();
        acceptedUrls.imageUrls = [new AcceptedUrl()];
        acceptedUrls.landingUrls = [new AcceptedUrl('https://subdomain.example.com', 'https://subdomain[.]example[.]com*')];
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        // when
        underTest.getCustomCreativeAcceptedUrls();

        // then
        expect(underTest.acceptedUrls).toEqual(acceptedUrls);
        expect(underTest.acceptedLandingUrlsPattern).toEqual('https://subdomain[.]example[.]com*');
        expect(underTest.acceptedImageUrlsPattern).toEqual(defaultAcceptedLandingUrlsPattern);
    });
    it('Method getCustomCreativeAcceptedUrls SHOULD return acceptedImageUrlsPattern and acceptedLandingUrlsPattern are default value WHEN landingUrls and  is empty', () => {
        // given
        const acceptedUrls = new AcceptedUrls();
        acceptedUrls.imageUrls = [];
        acceptedUrls.landingUrls = [];
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        // when
        underTest.getCustomCreativeAcceptedUrls();

        // then
        expect(underTest.acceptedUrls).toEqual(acceptedUrls);
        expect(underTest.acceptedLandingUrlsPattern).toEqual(defaultAcceptedLandingUrlsPattern);
        expect(underTest.acceptedImageUrlsPattern).toEqual(defaultAcceptedLandingUrlsPattern);
    });
    it('Method showHideOptions SHOULD show options WHEN showOptions is false and selectedCampaign and isMultipleCustomCreative', () => {
        // given
        underTest.showOptions = false;
        underTest.selectedCampaign = new Item();
        // when
        underTest.showHideOptions();

        // then
        expect(underTest.showOptions).toBeTruthy();
    });

    it('Method showHideOptions SHOULD show options WHEN showOptions is false and isNotMultipleCustomCreative', () => {
        // given
        underTest.showOptions = false;
        underTest.isMultipleCustomCreative =  false;
        // when
        underTest.showHideOptions();

        // then
        expect(underTest.showOptions).toBeTruthy();
    });

    it('Method showHideOptions SHOULD hide options WHEN showOptions is true', () => {
        // given
        underTest.showOptions = true;
        // when
        underTest.showHideOptions();

        // then
        expect(underTest.showOptions).toBeFalsy();
    });

    it('Method onCampaignChanged SHOULD call getCustomCreativeAcceptedUrls and landingUrlsChanged WHEN selectedCampaign', () => {
        // given
        const expectedSelectedCampaign = new Item('Shopee', 1);
        underTest.campaignId = 1;
        spyOn(underTest, 'getCustomCreativeAcceptedUrls').and.stub();
        spyOn(underTest, 'landingUrlsChanged').and.stub();

        // when
        underTest.onCampaignChanged(expectedSelectedCampaign);

        // then
        expect(underTest.selectedCampaign).toEqual(expectedSelectedCampaign);
        expect(underTest.newCustomCreative.campaignName).toEqual('Shopee');
        expect(underTest.newCustomCreative.campaignId).toEqual(1);
        expect(underTest.campaignId).toEqual(1);
        expect(underTest.getCustomCreativeAcceptedUrls).toHaveBeenCalled();
        expect(underTest.landingUrlsChanged).toHaveBeenCalled();
    });

    it('Method onCampaignChanged SHOULD not call getCustomCreativeAcceptedUrls and landingUrlsChanged WHEN is not selectedCampaign', () => {
        // given
        const expectedSelectedCampaign = undefined;
        spyOn(underTest, 'getCustomCreativeAcceptedUrls').and.stub();
        spyOn(underTest, 'landingUrlsChanged').and.stub();

        // when
        underTest.onCampaignChanged(expectedSelectedCampaign);

        // then
        expect(underTest.selectedCampaign).toEqual(null);
        expect(underTest.newCustomCreative.campaignName).toEqual(null);
        expect(underTest.newCustomCreative.campaignId).toEqual(null);
        expect(underTest.showOptions).toBeFalsy();
        expect(underTest.alertAcceptedUrlFormat).toBeFalsy();
        expect(underTest.landingUrlsPlaceHolder).toEqual('');
        expect(underTest.landingUrlsPlaceHolderSeparateLine).toEqual('');
        expect(underTest.acceptedUrls).toEqual(null);
        expect(underTest.getCustomCreativeAcceptedUrls).not.toHaveBeenCalled();
        expect(underTest.landingUrlsChanged).not.toHaveBeenCalled();
    });

    it('Method closeAcceptedUrlFormat SHOULD return correct WHEN called', () => {
        // when
        underTest.closeAcceptedUrlFormat();

        // then
        expect(underTest.isVisibleAcceptedUrlFormat).toBeFalsy();
       
    });

    it('Method openAcceptedUrlFormat SHOULD return correct WHEN called', () => {
        const expectedUrls = [new AcceptedUrl()];
        // when
        underTest.openAcceptedUrlFormat(expectedUrls);

        // then
        expect(underTest.landingUrls).toEqual(expectedUrls);
        expect(underTest.isVisibleAcceptedUrlFormat).toBeTruthy();
        expect(underTest.isDomainRule).toBeTruthy();
       
    });

    it('Method onOriginalCreativeChanged SHOULD return correct WHEN called', () => {
        const selectedOriginalCreative = new Item();
        // when
        underTest.onOriginalCreativeChanged(selectedOriginalCreative);

        // then
        expect(underTest.selectedOriginalCreative).toEqual(selectedOriginalCreative);
    });

    it('Method refreshCustomCreatives SHOULD call listCustomCreatives with the correct arguments', () => {
        // given
        const campaignId = 1;
        underTest.siteId = 2;
        const conditions = new CustomCreativeLinksSearchCondition(1, 15);
        underTest.conditions = conditions;
        const mockCustomCreatives = [
            new CustomCreative('https://subdomain.example1.com', 'https://test1.com/test.jpg'),
            new CustomCreative('https://subdomain.example2.com', 'https://test2.com/test.jpg'),
            new CustomCreative('https://subdomain.example3.com', 'https://test3.com/test.jpg')
        ];
        spyOn(mockCreativeService, 'listCustomCreatives').and.returnValue(Observable.of(mockCustomCreatives));

        // when
        underTest.refreshCustomCreatives(campaignId);

        // then
        expect(mockCreativeService.listCustomCreatives).toHaveBeenCalledWith(underTest.siteId, campaignId, conditions);
    });

    it('Method popOptAdditionSubId SHOULD remove the item at the specified index from opts WHEN called', () => {
        // given
        underTest.opts = [
            new AdditionalSubId('opt_1', 'Opt Sub ID 1', ''),
            new AdditionalSubId('opt_2', 'Opt Sub ID 2', '')
        ];
        const initialLength = underTest.opts.length;
        const indexToRemove = 1;

        // when
        underTest.popOptAdditionSubId(indexToRemove);

        // then
        expect(underTest.opts.length).toBe(initialLength - 1);
        expect(underTest.opts).not.toContain(new AdditionalSubId('opt_2', 'Opt Sub ID 2', ''));
    });

    it('Method popOptAdditionSubId SHOULD update opts WHEN an item is removed', () => {
        // given
        underTest.opts = [
            new AdditionalSubId('opt_1', 'Opt Sub ID 1', ''),
            new AdditionalSubId('opt_2', 'Opt Sub ID 2', '')
        ];
        const indexToRemove = 1;

        // when
        underTest.popOptAdditionSubId(indexToRemove);

        // then
        expect(underTest.opts[0].label).toBe('opt_1');
    });

    it('Method popOptAdditionSubId SHOULD call validatorAllAdditionalSubIdsBy after removing an item', () => {
       // given
        spyOn(underTest, 'validatorAllAdditionalSubIdsBy').and.stub();
        underTest.opts = [
            new AdditionalSubId('opt_1', 'Opt Sub ID 1', ''),
            new AdditionalSubId('opt_2', 'Opt Sub ID 2', '')
        ];
        const indexToRemove = 0;

        // when
        underTest.popOptAdditionSubId(indexToRemove);

        // then
        expect(underTest.validatorAllAdditionalSubIdsBy).toHaveBeenCalledWith(underTest.opts);
    });

    it('Method popOptAdditionSubId SHOULD not remove an item WHEN opts is empty', () => {
        // given
        const initialLength = underTest.opts.length;

        // when
        underTest.popOptAdditionSubId(0);

        // then
        expect(underTest.opts.length).toBe(initialLength);
    });

    it( 'Method pushCustomSubId SHOULD add new customSubId WHEN Custom Sub IDs less than 8(siteSubIdLimit) item', () => {
        // given
        const name = 'name';
        const value = 'value';
        const nameInput = document.createElement('input');
        const valueInput = document.createElement('input');
        underTest.customSubIdValue = new ElementRef(valueInput);
        underTest.customSubIdName = new ElementRef(nameInput);
        underTest.subIds = Array({ "label": "Custom Sub ID 1", "name": "name1", "value": "value1" })
        spyOn(underTest, 'validatorAllCustomSubId').and.stub();

        // when
        underTest.pushCustomSubId(name, value)

        // then
        expect(underTest.subIds.length).toEqual(2);
        expect(underTest.subIds[0].name).toEqual('name1');
        expect(underTest.customSubIdValue.nativeElement.value).toEqual('')
        expect(underTest.customSubIdName.nativeElement.value).toEqual('')
        expect(underTest.validatorAllCustomSubId).toHaveBeenCalled();
    } );

    it( 'Method pushCustomSubId SHOULD do not add new  customSubId WHEN Custom Sub IDs equal or more than than 8(siteSubIdLimit) item', () => {
        // given
        const name = 'name';
        const value = 'value';
        underTest.subIds.length = 8;

        // when
        underTest.pushCustomSubId(name, value)

        // then
        expect(underTest.subIds.length).toEqual(8);
        expect(underTest.isMaximumCustomSubID).toEqual(true);
    } );


    it('Method popCustomSubId SHOULD remove the item at the specified index from subIds WHEN called', () => {
        // given
        underTest.subIds = [{ name: 'Name1', value: 'Value1' }, { name: 'Name2', value: 'Value2' }];
        const initialLength = underTest.subIds.length;
        const indexToRemove = 1;

        // when
        underTest.popCustomSubId(indexToRemove);

        // then
        expect(underTest.subIds.length).toBe(initialLength - 1);
        expect(underTest.subIds).not.toContain({ name: 'Name2', value: 'Value2' });
    });

    it('Method popCustomSubId SHOULD update subIds WHEN an item is removed', () => {
        // given
        underTest.subIds = [{ name: 'Name1', value: 'Value1' }, { name: 'Name2', value: 'Value2' }];
        const indexToRemove = 0;

        // when
        underTest.popCustomSubId(indexToRemove);

        // then
        expect(underTest.subIds[0]).toEqual({ name: 'Name2', value: 'Value2' });
    });

    it('Method popCustomSubId SHOULD call validatorAllCustomSubId after removing an item', () => {
        // given
        underTest.subIds = [{ name: 'Name1', value: 'Value1' }, { name: 'Name2', value: 'Value2' }];
        spyOn(underTest, 'validatorAllCustomSubId').and.stub();
        const indexToRemove = 0;

        // when
        underTest.popCustomSubId(indexToRemove);

        // then
        expect(underTest.validatorAllCustomSubId).toHaveBeenCalled();
    });

    it('Method popCustomSubId SHOULD not remove an item WHEN subIds is empty', () => {
        // given
        const initialLength = underTest.subIds.length;

        // when
        underTest.popCustomSubId(0);

        // then
        expect(underTest.subIds.length).toBe(initialLength);
    });
    function initSubIds(): Array<SubId> {
        return Array(
            { "label": "", "name": "name1", "value": "value1" },
            { "label": "", "name": "name2", "value": "value2" },
            { "label": "", "name": "name3", "value": "value3" },
            { "label": "", "name": "name1", "value": "value1" }
        );
    }
});

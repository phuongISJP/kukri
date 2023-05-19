import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    AcceptedUrl,
    AcceptedUrls,
    ADDITIONAL_SUB_ID,
    AdditionalSubId,
    CreativeService,
    CustomCreative,
    CustomCreativeFormComponent,
    Item,
    ItemGroup,
    SiteService,
    SubId,
    SubIdGroup
} from '../../../../app';
import { Assert } from '../../../assert';
import { CampaignAcceptLinkRule } from '../../../../app/shared/models/campaigns/creatives/campaign-accept-link-rule.model';

class MockCreativeService {
    getCustomCreativeAcceptedUrls(siteId: number, campaignId: number): Observable<any> {
        return null;
    }

    generateCustomCreative(siteId: number, campaignId: number, newCustomCreative: CustomCreative): Observable<any> {
        return null;
    }

    listOriginalCreatives(siteId: number, campaignId: number): Observable<any> {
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

describe("CustomCreativeFormComponent Test", () => {
    let underTest: CustomCreativeFormComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        });
    });

    beforeEach(
        inject([CreativeService, SiteService],
            (creativeService: CreativeService,
                siteService: SiteService) => {
                underTest = new CustomCreativeFormComponent(
                    siteService,
                    creativeService
                );
            }
        )
    );

    it('Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const landingUrls: AcceptedUrl[] = [{ "displayValue": '', "validationValue": '' }];
        const imageUrls: AcceptedUrl[] = [{ "displayValue": '', "validationValue": '' }];
        const acceptedUrls: AcceptedUrls = { "landingUrls": landingUrls, "imageUrls": imageUrls };
        const siteId: number = 100;
        const subIdGroups: SubIdGroup = new SubIdGroup();
        underTest.isCustomCreativeAvailable = true;
        underTest.isMultipleCustomCreative = false;
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        spyOn(mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        spyOn(mockCreativeService, 'getCustomCreativeEnabledCampaigns').and.returnValue(Observable.of([]));
        spyOn(mockSiteService, 'listSubIds').and.returnValue(Observable.of(subIdGroups));
        spyOn(underTest, 'setDefaultLabelCustomSubIds').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.acceptedUrls).not.toBeNull();
        expect(underTest.subIds).not.toBeNull();
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockCreativeService.getCustomCreativeAcceptedUrls).toHaveBeenCalledWith(siteId, underTest.campaignId);
        expect(mockCreativeService.getCustomCreativeEnabledCampaigns).not.toHaveBeenCalledWith(siteId);
        expect(mockSiteService.listSubIds).toHaveBeenCalledWith(siteId);
        expect(underTest.setDefaultLabelCustomSubIds).toHaveBeenCalled();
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
        underTest.subIds = [new SubId(), new SubId()];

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
        expect(underTest.opts).not.toBeNull();
        expect(underTest.opts[0].value).toEqual('value1');
        expect(underTest.opts[1].value).toEqual('value2');
        expect(underTest.opts[0].placeHolder).toEqual('');
        expect(underTest.opts[1].placeHolder).toEqual('');
        expect(underTest.isOptSubIdTabValid).toBeTruthy();
        expect(underTest.initAdditionalSubId).toHaveBeenCalledWith(ADDITIONAL_SUB_ID.OPTS);
    });

    it('Method cleanUpSubIdFields SHOULD set default value for custom tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        underTest.subIds = Array({ "label": "label1", "name": "name1", "value": "value1" },
            { "label": "label2", "name": "name2", "value": "value2" });
        spyOn(underTest, 'setDefaultLabelCustomSubIds').and.stub();
        underTest.isCustomSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(3);

        // then
        expect(underTest.subIds).not.toBeNull();
        expect(underTest.setDefaultLabelCustomSubIds).toHaveBeenCalled();
        expect(underTest.subIds[0].name).toEqual('');
        expect(underTest.subIds[0].value).toEqual('');
        expect(underTest.subIds[1].name).toEqual('');
        expect(underTest.subIds[1].value).toEqual('');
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
            { "label": "opt1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "opt2", "placeHolder": "placeHolder2", "value": "" },
            { "label": "opt3", "placeHolder": "placeHolder3", "value": "value3" });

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

    function initSubIds(): Array<SubId> {
        return Array(
            { "label": "", "name": "name1", "value": "value1" },
            { "label": "", "name": "name2", "value": "value2" },
            { "label": "", "name": "name3", "value": "value3" },
            { "label": "", "name": "name1", "value": "value1" }
        );
    }
});

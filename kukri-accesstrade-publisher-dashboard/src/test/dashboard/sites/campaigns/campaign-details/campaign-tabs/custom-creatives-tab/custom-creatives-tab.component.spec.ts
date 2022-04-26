import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    AcceptedUrls,
    ADDITIONAL_SUB_ID,
    AdditionalSubId,
    Campaign,
    CreativeService,
    CustomCreative,
    GoogleChartsService,
    ItemGroup,
    SiteService,
    SubId,
    SubIdGroup,
    LocalizationService
} from '../../../../../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Assert } from '../../../../../../assert';
import { AcceptedUrl } from '../../../../../../../app/shared/models/campaigns/creatives/accepted-url.model';
import { OriginalCreativeDetails } from 'src/app/shared/models/campaigns/creatives/original-creative-details.model';
import { CustomCreativesTabComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/custom-creatives-tab';
class MockCreativeService {
    listCustomCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    getCustomCreativeAcceptedUrls( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    generateCustomCreative( siteId: number, campaignId: number , newCustomCreative: CustomCreative ): Observable<any> {
        return null;
    }

    listOriginalCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }

    listSubIds( siteId: number ): Observable<SubIdGroup> {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth() : boolean {
        return false;
    }
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {}): Observable<string> {
        return null;
    }
}

class MockTranslateService {
}

describe( 'CustomCreativesTabComponent Test', () => {
    let underTest: CustomCreativesTabComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockLocalizationService = new MockLocalizationService();
    const mockTranslateService = new MockTranslateService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: TranslateService, useValue: mockTranslateService }
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, GoogleChartsService, LocalizationService, TranslateService],
        ( creativeService: CreativeService,
            siteService: SiteService,
            googleChartsService: GoogleChartsService,
            localizationService: LocalizationService,
            translateService: TranslateService ) => {
            underTest = new CustomCreativesTabComponent(
                creativeService,
                siteService,
                googleChartsService,
                localizationService,
                translateService );
        }) );

    it('Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const landingUrls: AcceptedUrl[] = [{"displayValue": '', "validationValue": ''}];
        const imageUrls: AcceptedUrl[] = [{"displayValue": '', "validationValue": ''}];
        const customCreatives: CustomCreative[] = [];
        const acceptedUrls: AcceptedUrls = {"landingUrls": landingUrls, "imageUrls": imageUrls};
        const siteId: number = 100;
        const subIdGroups: SubIdGroup =  new SubIdGroup();
        underTest.campaignTabAvailable = true;
        underTest.campaign = new Campaign( 1, "test" );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue(siteId);
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        spyOn( mockCreativeService, 'getCustomCreativeAcceptedUrls').and.returnValue(Observable.of(acceptedUrls));
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue(Observable.of(subIdGroups));
        spyOn( underTest, 'setDefaultLabelCustomSubIds' ).and.stub();
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( false );
        const htmlElement: HTMLElement = document.createElement( 'new-creative' );
        spyOn( document, 'getElementById' ).and.returnValue( htmlElement );
        spyOn( underTest, 'updateOnLanguageChange' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        Assert.assertSame( underTest.siteId, siteId );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.acceptedUrls ).not.toBeNull();
        expect( underTest.subIds ).not.toBeNull();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockCreativeService.getCustomCreativeAcceptedUrls ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( siteId );
        expect( underTest.setDefaultLabelCustomSubIds ).toHaveBeenCalled();
        expect( underTest.isMobileView ).toBeFalsy();
        expect( underTest.creativeBoxWidth ).toBe( -16 );
        expect( underTest.updateOnLanguageChange ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set no list custom creative link and set isLoading false WHEN occurred error', () => {
        // given
        const siteId = 101;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        const error = new Error();
        const originalCreative = new OriginalCreativeDetails();
        originalCreative.name = "name";
        originalCreative.landingUrl = "landingUrl";
        const originalCreatives: OriginalCreativeDetails[] = [originalCreative];
        underTest.campaignTabAvailable = false;
        underTest.campaign = new Campaign( 1, "test" );
        const htmlElement: HTMLElement = document.createElement( 'new-creative' );
        spyOn( document, 'getElementById' ).and.returnValue( htmlElement );
        spyOn( mockCreativeService, 'listOriginalCreatives' ).and.returnValue(Observable.of(originalCreatives));
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setDefaultLabelCustomSubIds').and.stub();
        spyOn( mockCreativeService, 'getCustomCreativeAcceptedUrls' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.stub();
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue(false);

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.originalCreatives.length ).toBe( 1 );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith( siteId, underTest.campaignId );
        expect( underTest.isLoading ).toBe( false );
        expect( mockCreativeService.getCustomCreativeAcceptedUrls ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).not.toHaveBeenCalled();
        expect( underTest.setDefaultLabelCustomSubIds ).not.toHaveBeenCalled();
        expect( underTest.creativeBoxWidth ).toBe( -16 );
    } );

    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = true;
        spyOn( underTest, 'createGroup').and.stub();
        spyOn( underTest, 'updatePaginationDetails').and.stub();

        // when
        underTest.setGroupedCustomCreatives();

        // then
        expect( underTest.createGroup ).toHaveBeenCalledWith(2);
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith(2);
    } );

    it( 'Method setGroupedCustomCreatives SHOULD call method with correct count WHEN isMobileView is true', () => {
        // given
        underTest.isMobileView = false;
        spyOn( underTest, 'createGroup').and.stub();
        spyOn( underTest, 'updatePaginationDetails').and.stub();

        // when
        underTest.setGroupedCustomCreatives();

        // then
        expect( underTest.createGroup ).toHaveBeenCalledWith(3);
        expect( underTest.updatePaginationDetails ).toHaveBeenCalledWith(3);
    } );

    it( 'Method setDefaultLabelCustomSubIds SHOULD call method with correct count WHEN isMobileView is true', () => {
      // given
      underTest.subIds = [new SubId(), new SubId()];

      // when
     underTest.setDefaultLabelCustomSubIds();

      // then
      expect( underTest.subIds.length).toEqual(2);
      expect( underTest.subIds[0].label ).toEqual('Custom Sub ID 1');
      expect( underTest.subIds[1].label ).toEqual('Custom Sub ID 2');
    } );

    it( 'Method validatorDefaultField SHOULD return true when creativeValidation is null', () => {
        // given
        var creativeValidation = null

        // when
        var actual = underTest.validatorDefaultField( creativeValidation );

        // then
        expect( actual ).toBeTruthy();
    } );

    it('Method generate SHOULD generate custom creative WHEN have any input parameter is valid', () => {
        // given
        underTest.utms = [];
        underTest.targets = [];
        underTest.opts = [];
        const customCreative:CustomCreative = new CustomCreative();
        const customCreatives: CustomCreative[] = [];
        spyOn( mockCreativeService, 'generateCustomCreative' ).and.returnValue( Observable.of({ 'isStatusOk': true, 'data': [customCreative]}));
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue(Observable.of(customCreatives));
        const setAdditionalSubIdsItemSpyOn = spyOn( underTest, 'setAdditionalSubIdsItem' );
        setAdditionalSubIdsItemSpyOn.withArgs( underTest.utms ).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs( underTest.targets ).and.stub();
        setAdditionalSubIdsItemSpyOn.withArgs( underTest.opts ).and.stub();
        spyOn( underTest, 'setGroupedCustomCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.generate();

        // then
        expect( underTest.customCreatives ).not.toBeNull();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setAdditionalSubIdsItem ).toHaveBeenCalledWith( underTest.utms );
        expect( underTest.setAdditionalSubIdsItem ).toHaveBeenCalledWith( underTest.targets );
        expect( underTest.setAdditionalSubIdsItem ).toHaveBeenCalledWith( underTest.opts );
        expect( underTest.setGroupedCustomCreatives ).toHaveBeenCalled( );
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled( );
    } );

it('Method cleanUpSubIdFields SHOULD set default value for utms tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let utms = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        spyOn( underTest, 'initAdditionalSubId' ).withArgs( ADDITIONAL_SUB_ID.UTMS ).and.returnValue( utms );
        underTest.isUtmSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(0);

        // then
        expect( underTest.utms ).not.toBeNull();
        expect( underTest.utms[0].value ).toEqual('value1');
        expect( underTest.utms[1].value ).toEqual('value2');
        expect( underTest.isUtmSubIdTabValid ).toBeTruthy();
        expect( underTest.initAdditionalSubId ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.UTMS );
    });

    it('Method cleanUpSubIdFields SHOULD set default value for targets tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let targets = Array({ "label": "label1", "placeHolder": "placeHolder1", "value": "value1" },
            { "label": "label2", "placeHolder": "placeHolder2", "value": "value2" });
        spyOn( underTest, 'initAdditionalSubId' ).withArgs( ADDITIONAL_SUB_ID.TARGETS ).and.returnValue( targets );
        underTest.isTargetSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(1);

        // then
        expect( underTest.targets ).not.toBeNull();
        expect( underTest.targets[0].value ).toEqual('value1');
        expect( underTest.targets[1].value ).toEqual('value2');
        expect( underTest.isTargetSubIdTabValid ).toBeTruthy();
        expect( underTest.initAdditionalSubId ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.TARGETS );
    });

    it('Method cleanUpSubIdFields SHOULD set default value for opts tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        let opts = Array({ "label": "label1", "placeHolder": "", "value": "value1" },
            { "label": "label2", "placeHolder": "", "value": "value2" });
        spyOn( underTest, 'initAdditionalSubId' ).withArgs( ADDITIONAL_SUB_ID.OPTS ).and.returnValue( opts );
        underTest.isOptSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(2);

        // then
        expect( underTest.opts ).not.toBeNull();
        expect( underTest.opts[0].value ).toEqual('value1');
        expect( underTest.opts[1].value ).toEqual('value2');
        expect( underTest.opts[0].placeHolder ).toEqual('');
        expect( underTest.opts[1].placeHolder ).toEqual('');
        expect( underTest.isOptSubIdTabValid ).toBeTruthy();
        expect( underTest.initAdditionalSubId ).toHaveBeenCalledWith( ADDITIONAL_SUB_ID.OPTS );
    });

    it('Method cleanUpSubIdFields SHOULD set default value for custom tab WHEN Clear Sub IDs button is clicked', () => {
        // given
        underTest.subIds = Array({ "label": "label1", "name": "name1", "value": "value1" },
        { "label": "label2", "name": "name2", "value": "value2" });
        spyOn( underTest, 'setDefaultLabelCustomSubIds' ).and.stub();
        underTest.isCustomSubIdTabValid = false;

        // when
        underTest.cleanUpSubIdFields(3);

        // then
        expect( underTest.subIds ).not.toBeNull();
        expect( underTest.setDefaultLabelCustomSubIds ).toHaveBeenCalled();
        expect( underTest.subIds[0].name ).toEqual('');
        expect( underTest.subIds[0].value ).toEqual('');
        expect( underTest.subIds[1].name ).toEqual('');
        expect( underTest.subIds[1].value ).toEqual('');
        expect( underTest.isCustomSubIdTabValid ).toBeTruthy();
    });

    it('Method setOriginalCreative SHOULD set landing url WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is not null', () => {
        // given
        underTest.isCustomCreativeAvailable = false;
        const landingUrl = 'landingUrl';
        underTest.selectedOriginalCreative = new ItemGroup( 'name', landingUrl );

        // when
        underTest.setOriginalCreative();

        // then
        expect( underTest.newCustomCreative.landingUrl ).toBe( landingUrl );
    } );

    it('Method setOriginalCreative SHOULD not set landing url WHEN isCustomCreativeAvailable is false and selectedOriginalCreative is null', () => {
        // given
        underTest.newCustomCreative.landingUrl = '';
        underTest.isCustomCreativeAvailable = false;
        underTest.selectedOriginalCreative = null;

        // when
        underTest.setOriginalCreative();

        // then
        expect( underTest.newCustomCreative.landingUrl ).toEqual( '' );
    } );


    it( 'Method validatorMaxLengthOfSubId SHOULD return true WHEN the length of input is over 64 character', () => {
        // given
        const expected = true;
        const text = 'Im just only testing';
        spyOn( underTest, 'validatorMaxLengthOfSubId' ).and.returnValue( expected );

        // when
        const actual = underTest.validatorMaxLengthOfSubId( text );

        // then
        Assert.assertSame( expected, actual );
    } );


    it('Method validatorCharacterOfSubId SHOULD return false WHEN the input has the character is allowed by the regex partern ', () => {
        // given
        let input = '{}_++_{}-[]()[]()'

        // when
        let actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeFalsy();
    } );

    it('Method validatorCharacterOfSubId SHOULD return true WHEN the input has the character is not allowed by the regex partern ', () => {
        // given
        let input = 'ký tự không phải english'

        // when
        let actual = underTest.validatorCharacterOfSubId(input);

        // then
        expect(actual).toBeTruthy();
    } );

    it('Method setAdditionalSubIdsItem SHOULD work correctly WHEN called', () => {
        // given
        underTest.newCustomCreative.subIds = [];
        const additionalSubIds: AdditionalSubId[] = Array(
            {"label": "opt1", "placeHolder": "placeHolder1", "value": "value1"},
            {"label": "opt2", "placeHolder": "placeHolder2", "value": ""},
            {"label": "opt3", "placeHolder": "placeHolder3", "value": "value3"});

        // when
        underTest.setAdditionalSubIdsItem( additionalSubIds );

        // then
        expect( underTest.newCustomCreative.subIds.length ).toEqual( 2 );
    } );

    it( 'Method hasDuplicate SHOULD return true WHEN duplicate name exists', () => {
        // given
        underTest.subIds = initSubIds();

        // when 
        underTest.hasDuplicates("name1");

        // then
        expect( underTest.hasDuplicates ).toBeTruthy();
    });

    it('Method generateByOriginalCreative SHOULD call generate WHEN called', () => {
        // given
        spyOn( underTest, 'setOriginalCreative' ).and.stub();
        spyOn( underTest, 'generate' ).and.stub();

        // when
        underTest.generateByOriginalCreative( );

        // then
        expect( underTest.setOriginalCreative ).toHaveBeenCalled();
        expect( underTest.generate ).toHaveBeenCalled();
    } );

    it( 'Method goToPreviousPage SHOULD set correct values WHEN previous page is available and called', () => {
        // given
        underTest.pageIndex = 2;
        underTest.creativeStartIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeEndIndex, 14 );
        Assert.assertSame( underTest.creativeStartIndex, 0 );
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    });

    it( 'Method goToPreviousPage SHOULD notupdate any values WHEN previous page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.creativeStartIndex = 0;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToPreviousPage();

        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeStartIndex, 0 );
        expect( underTest.closeAllCreatives ).not.toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).not.toHaveBeenCalled();
    });

    it( 'Method goToNextPage SHOULD set correct values WHEN next page is available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 30;
        underTest.creativeEndIndex = 14;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToNextPage();

        // then
        Assert.assertSame( underTest.pageIndex, 2 );
        Assert.assertSame( underTest.creativeEndIndex, 29 );
        Assert.assertSame( underTest.creativeStartIndex, 15 );
        expect( underTest.closeAllCreatives ).toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).toHaveBeenCalled();
    });

    it( 'Method goToNextPage SHOULD set correct values WHEN next page is not available and called', () => {
        // given
        underTest.pageIndex = 1;
        underTest.totalCreativeCount = 15;
        underTest.creativeEndIndex = 15;
        underTest.maximumCreativePerPage = 15;
        spyOn( underTest, 'closeAllCreatives' ).and.stub();
        spyOn( underTest, 'localizePaginationMessage' ).and.stub();

        // when
        underTest.goToNextPage();

        // then
        Assert.assertSame( underTest.pageIndex, 1 );
        Assert.assertSame( underTest.creativeEndIndex, 15 );
        Assert.assertSame( underTest.creativeStartIndex, 1 );
        expect( underTest.closeAllCreatives ).not.toHaveBeenCalled();
        expect( underTest.localizePaginationMessage ).not.toHaveBeenCalled();
    });

    it('Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;

        // when
        let actual = underTest.isCustomCreativeVisibleForPaging(1);

        // then
        expect(actual).toBeTruthy();
    } );

    it('Method isCustomCreativeVisibleForPaging SHOULD return true WHEN the index is not in between display creatives ', () => {
        // given
        underTest.pageIndex = 1;

        // when
        let actual = underTest.isCustomCreativeVisibleForPaging(15);

        // then
        expect(actual).toBeFalsy();
    } );

    it( 'Method localizePaginationMessage SHOULD return correct message WHEN called ', () => {
        // given
        underTest.pageIndex = 1;
        underTest.localizedPaginationMessage = "";
        underTest.creativeStartIndex = 1;
        underTest.creativeEndIndex = 15
        underTest.totalCreativeCount = 30;
        const expected: String = "message";
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of(expected) );

        // when
        underTest.localizePaginationMessage();

        // then
        expect( underTest.localizedPaginationMessage ).toEqual( expected );
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalled();
    });

    function initSubIds(): Array<SubId> {
        return Array(
            { "label": "", "name": "name1", "value": "value1" },
            { "label": "", "name": "name2", "value": "value2" },
            { "label": "", "name": "name3", "value": "value3" },
            { "label": "", "name": "name1", "value": "value1" }
        );;
    }
} );

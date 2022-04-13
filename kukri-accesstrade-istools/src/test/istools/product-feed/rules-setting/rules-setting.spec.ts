import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import {
    CampaignService,
    CreativeService,
    RulesSetting,
    Url
} from '../../../../app';
import { HttpResponse } from '@angular/common/http';
import { RulesSettingComponent } from '../../../../app/istools/product-feed/rules-setting/rules-setting.component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }
};

class MockCreativeService {
    getProductFeedRulesSetting( campaignId: number ): Observable<string[]>{
        return null;
    }

    upsertProductFeedRulesSetting( campaignId: number, urls: string[] ): Observable<any> {
        return null;
    }
};

describe( 'RulesSettingComponent Test', () => {
    let underTest: RulesSettingComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();

    const campaignId : number = 123;
    const url1: string = 'https://www.interspace.ne.jp';
    const url2: string = 'https://www.interspace.co.id';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CreativeService, useValue: mockCreativeService },
            ]
        });
    });

    beforeEach( 
        inject( [ActivatedRoute, CampaignService, CreativeService],
        (
            activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            creativeService: CreativeService
        ) => {
            underTest = new RulesSettingComponent( activatedRoute, campaignService, creativeService );
        } ) 
    );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'initRulesSetting' ).and.stub();
        spyOn( underTest, 'resetMessage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
        expect( underTest.initRulesSetting ).toHaveBeenCalled();
        expect( underTest.resetMessage ).toHaveBeenCalled();
    });

    it( 'Method loadCampaignDetails SHOULD set correct values WHEN campaign load is success', () => {
        // given
        const campaignName: string = 'campaignName';
        const urlParameters = { 'campaignId': campaignId };
        mockActivatedRoute.params = of( urlParameters );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( campaignName ) );

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.campaignId ).toBe( campaignId );
        expect( mockCampaignService.getCampaignName ).toHaveBeenCalledWith( campaignId );
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.isLoading ).toBeFalsy();
    });

    it( 'Method loadCampaignDetails SHOULD set correct values WHEN campaign load is failed', () => {
        // given
        underTest.campaignName = '';
        const urlParameters = { 'campaignId': campaignId };
        mockActivatedRoute.params = of( urlParameters );
        const error: any = { message : 'error message' };
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.campaignId ).toBe( campaignId );
        expect( mockCampaignService.getCampaignName ).toHaveBeenCalledWith( campaignId );
        expect( underTest.campaignName ).toBe( '' );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setErrorMessage ).toHaveBeenCalledWith( 'Error: error message' );
    });

    it( "Method initRulesSetting SHOULD set correct values WHEN the product feed rules setting is found", () => {
        // given
        const urls: string[] = [ url1, url2 ];
        spyOn( mockCreativeService, 'getProductFeedRulesSetting' ).and.returnValue( of( urls ) );

        // when
        underTest.initRulesSetting();

        // then
        expect( underTest.url.url ).toBe( '' );
        expect( underTest.url.isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls[0].url ).toBe( url1 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls[1].url ).toBe( url2 );
        expect( underTest.rulesSetting.urls[1].isValidUrl ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    });

    it( "Method initRulesSetting SHOULD set correct values WHEN the product feed rules setting is not found", () => {
        // given
        spyOn( mockCreativeService, 'getProductFeedRulesSetting' ).and.returnValue( of( [] ) );

        // when
        underTest.initRulesSetting();

        // then
        expect( underTest.url.url ).toBe( '' );
        expect( underTest.url.isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls.length ).toBe( 0 );
        expect( underTest.isLoading ).toBeFalsy();
    });

    it( "Method initRulesSetting SHOULD set correct values WHEN an error occurred during loading", () => {
        // given
        const error: any = { message : 'error message' };
        spyOn( mockCreativeService, 'getProductFeedRulesSetting' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.initRulesSetting();

        // then
        expect( underTest.url.url ).toBe( '' );
        expect( underTest.url.isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls.length ).toBe( 0 );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setErrorMessage ).toHaveBeenCalledWith( 'Error: error message' );
    });

    it( "Method addUrl SHOULD set correct values WHEN url is invalid", () => {
        // given
        underTest.url = new Url( url1, true );
        spyOn( underTest, 'validateUrl' ).and.returnValue( false );
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [];


        // when
        underTest.addUrl();

        // then
        expect( underTest.url.url ).toBe( url1 );
        expect( underTest.url.isValidUrl ).toBeFalsy();
        expect( underTest.validateUrl ).toHaveBeenCalledWith( url1 );
        expect( underTest.rulesSetting.urls.length ).toBe( 0 );
    });

    it( "Method addUrl SHOULD set correct values WHEN url is valid", () => {
        // given
        underTest.url = new Url( url2, true );
        spyOn( underTest, 'validateUrl' ).and.returnValue( true );
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [];

        // when
        underTest.addUrl();

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 1 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url2 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
        expect( underTest.url.url ).toBe( '' );
        expect( underTest.url.isValidUrl ).toBeTruthy();
    });

    it( "Method deleteUrl SHOULD set correct values WHEN url is including", () => {
        // given
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ new Url( url1, true ), new Url( url2, true ) ];

        // when
        underTest.deleteUrl( url2 );

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 1 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url1 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
    });

    it( "Method deleteUrl SHOULD do nothing WHEN url is not including", () => {
        // given
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ new Url( url1, true ) ];

        // when
        underTest.deleteUrl( url2 );

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 1 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url1 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
    });

    it( "Method deleteUrl SHOULD set correct values WHEN url is including", () => {
        // given
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ new Url( url1, true ), new Url( url2, true ) ];

        // when
        underTest.deleteUrl( url1 );

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 1 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url2 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
    });

    it( "Method deleteAllUrls SHOULD set empty to urls WHEN called", () => {
        // given
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ new Url( url1, true ) ];

        // when
        underTest.deleteAllUrls();

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 0 );
    });

    it( "Method validateUrl SHOULD return false WHEN url is null", () => {
        // when
        const actual: boolean = underTest.validateUrl(null);

        // then
        expect( actual ).toBeFalsy();
    });

    it( "Method validateUrl SHOULD return false WHEN url is not null and url length is greater than five hundred twelve", () => {
        // given
        const url: string = 'https://www.interspace.ne.jp/test/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/'
            + '1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/'
            + '1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/'
            + '1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/'
            + '1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/1234567890/123456';

        // when
        const actual: boolean = underTest.validateUrl(url);

        // then
        expect( actual ).toBeFalsy();
    });

    it( "Method validateUrl SHOULD return false WHEN url is not null and url length is less than five hundred thirty and url format is not correct", () => {
        // given
        const url: string = 'http:/www.interspace.ne.jp/test/';

        // when
        const actual: boolean = underTest.validateUrl(url);

        // then
        expect( actual ).toBeFalsy();
    });

    it( "Method validateUrl SHOULD return false WHEN url is not null and url length is less than five hundred thirty and url format is correct", () => {
        // given
        const url: string = 'https://www.interspace.ne.jp/test/';

        // when
        const actual: boolean = underTest.validateUrl(url);

        // then
        expect( actual ).toBeTruthy();
    });

    it( "Method updateUrls SHOULD set correct values WHEN contains a url in the incorrect format", () => {
        // given
        const url3 = "http:/www.accesstrade.co.id";
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ new Url( url1, true ), new Url( url3, true ) ];

        spyOn( mockCreativeService, 'upsertProductFeedRulesSetting' ).and.stub();
        spyOn( underTest, 'setSuccessMessage' ).and.stub();
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.updateUrls();

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 2 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url1 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls[1].url ).toBe( url3 );
        expect( underTest.rulesSetting.urls[1].isValidUrl ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( mockCreativeService.upsertProductFeedRulesSetting ).not.toHaveBeenCalled();
        expect( underTest.setSuccessMessage ).not.toHaveBeenCalled();
        expect( underTest.setErrorMessage ).not.toHaveBeenCalled();
    });

    it( "Method updateUrls SHOULD update urls and set success message WHEN contains a url in the correct format and update is successful", () => {
        // given
        underTest.campaignId = campaignId;

        const rulesSetting1: Url = new Url( url1, true );
        const rulesSetting2: Url = new Url( url2, true );
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ rulesSetting1, rulesSetting2 ];

        const urls: string[] = [ url1, url2 ];

        spyOn( mockCreativeService, 'upsertProductFeedRulesSetting' ).and.returnValue( of(1) );
        spyOn( underTest, 'setSuccessMessage' ).and.stub();
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.updateUrls();

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 2 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url1 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls[1].url ).toBe( url2 );
        expect( underTest.rulesSetting.urls[1].isValidUrl ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( mockCreativeService.upsertProductFeedRulesSetting ).toHaveBeenCalledWith( campaignId, urls );
        expect( underTest.setSuccessMessage ).toHaveBeenCalledWith( 'Updated successfully' );
        expect( underTest.setErrorMessage ).not.toHaveBeenCalled();
    });

    it( "Method updateUrls SHOULD not update urls and set error message WHEN contains a url in the correct format and update is failed", () => {
        // given
        underTest.campaignId = campaignId;

        const rulesSetting1: Url = new Url( url1, true );
        const rulesSetting2: Url = new Url( url2, true );
        underTest.rulesSetting = new RulesSetting();
        underTest.rulesSetting.urls = [ rulesSetting1, rulesSetting2 ];

        const urls: string[] = [ url1, url2 ];

        const error: any = { message : 'error message' };

        spyOn( mockCreativeService, 'upsertProductFeedRulesSetting' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'setSuccessMessage' ).and.stub();
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.updateUrls();

        // then
        expect( underTest.rulesSetting.urls.length ).toBe( 2 );
        expect( underTest.rulesSetting.urls[0].url ).toBe( url1 );
        expect( underTest.rulesSetting.urls[0].isValidUrl ).toBeTruthy();
        expect( underTest.rulesSetting.urls[1].url ).toBe( url2 );
        expect( underTest.rulesSetting.urls[1].isValidUrl ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( mockCreativeService.upsertProductFeedRulesSetting ).toHaveBeenCalledWith( campaignId, urls );
        expect( underTest.setErrorMessage ).toHaveBeenCalledWith( 'Error: error message' );
        expect( underTest.setSuccessMessage ).not.toHaveBeenCalled();
    });

    it( "Method setSuccessMessage SHOULD set correct values WHEN called", () => {
        // given
        const message: string = 'success message';

        // when
        underTest.setSuccessMessage(message);

        // then
        expect( underTest.successMessage ).toBe( message );
        expect( underTest.successAlertSwitch ).toBeTruthy();
    });

    it( "Method setErrorMessage SHOULD set correct values WHEN called", () => {
        // given
        const message: string = 'error message';

        // when
        underTest.setErrorMessage(message);

        // then
        expect( underTest.errorMessage ).toBe( message );
        expect( underTest.errorAlertSwitch ).toBeTruthy();
    });

    it( "Method resetMessage SHOULD set correct values WHEN called", () => {
        // given
        underTest.successMessage = 'message1';
        underTest.errorMessage = 'message2';
        underTest.successAlertSwitch = true;
        underTest.errorAlertSwitch = true;

        // when
        underTest.resetMessage();

        // then
        expect( underTest.successMessage ).toBe( '' );
        expect( underTest.successAlertSwitch ).toBeFalsy();
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.errorAlertSwitch ).toBeFalsy();
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});

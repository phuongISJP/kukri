import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import {
    LocalizationService,
    Postback,
    PostbackParameter,
    SiteService
} from '../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import {
    ShowPostbackComponent
} from '../../../../../app/dashboard/account-settings/sites/show-postback/show-postback.component';
import { MatDialog } from '@angular/material/dialog';


class MockSiteService {
    getPostback(): Observable<any> {
        return of( {} );
    }

    generatePostbackUrl(): string {
        return '';
    }
}

class MockTranslateService {
    onLangChange = Observable.of( {} );
}

class MockLocalizationService {
    localize(): Observable<any> {
        return of( {} );
    }
}

class MockActivatedRoute {
    params = Observable.of( { id: 123 } );
}

class MockDialog {
    open( component: any, config: any ): any {
        return {
            afterClosed: () => of( {} )
        };
    }
}

class MockRouter {
    params = of( { siteId: '123' } );
}

describe( 'ShowPostbackComponent Test', () => {
    let underTest: ShowPostbackComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockTranslateService = new MockTranslateService();
    const mockSiteService = new MockSiteService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDialog = new MockDialog();
    const mockRouter = new MockRouter();

    beforeEach( () => {

        TestBed.configureTestingModule( {
            imports: [ReactiveFormsModule],
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MatDialog, useValue: mockDialog },
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, SiteService, TranslateService, LocalizationService, MatDialog],
        ( route: ActivatedRoute, siteService: SiteService, translateService: TranslateService,
          localizationService: LocalizationService, dialog: MatDialog ) => {
            underTest = new ShowPostbackComponent( route, siteService, translateService, localizationService, dialog );
        } ) );

    it( 'Method ngOnInit SHOULD set postback and postbackUrl correctly WHEN getPostback is successful', () => {
        // given
        const postback = new Postback();
        spyOn( mockSiteService, 'getPostback' ).and.returnValue( of( postback ) );
        spyOn( mockRouter, 'params' ).and.callFake( callback => callback( { siteId: '123' } ) );
        spyOn( underTest, 'localizeConversionData' ).and.stub();
        spyOn( mockSiteService, 'generatePostbackUrl' ).and.returnValue( 'generatedUrl' );
        spyOn( underTest, 'updatePostbackOnLanguageChange' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.postback ).toBe( postback );
        expect( underTest.postbackUrl ).toBe( 'generatedUrl' );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.localizeConversionData ).toHaveBeenCalled();
        expect( underTest.updatePostbackOnLanguageChange ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD set isFailed to true and isLoading to false WHEN getPostback fails', () => {
        // given
        spyOn( mockSiteService, 'getPostback' ).and.returnValue( throwError( 'error' ) );
        spyOn( mockRouter, 'params' ).and.callFake( callback => callback( { siteId: '123' } ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method updatePostbackOnLanguageChange SHOULD call localizeConversionData and generatePostbackUrl on language change', () => {
        // given
        spyOn( underTest, 'localizeConversionData' ).and.stub();
        spyOn( mockSiteService, 'generatePostbackUrl' ).and.returnValue( 'generatedUrl' );
        spyOn( mockTranslateService.onLangChange, 'subscribe' ).and.callFake( callback => callback() );

        // when
        underTest.updatePostbackOnLanguageChange();

        // then
        expect( underTest.localizeConversionData ).toHaveBeenCalled();
        expect( mockSiteService.generatePostbackUrl ).toHaveBeenCalledWith( underTest.localizedPostbackParameters, underTest.postback.basePostbackUrl );
        expect( underTest.postbackUrl ).toBe( 'generatedUrl' );
    } );

    it( 'Method updatePostbackOnLanguageChange SHOULD handle empty localizedPostbackParameters', () => {
        // given
        underTest.localizedPostbackParameters = [];
        spyOn( underTest, 'localizeConversionData' ).and.stub();
        spyOn( mockSiteService, 'generatePostbackUrl' ).and.returnValue( 'generatedUrl' );
        spyOn( mockTranslateService.onLangChange, 'subscribe' ).and.callFake( callback => callback() );

        // when
        underTest.updatePostbackOnLanguageChange();

        // then
        expect( underTest.localizeConversionData ).toHaveBeenCalled();
        expect( mockSiteService.generatePostbackUrl ).toHaveBeenCalledWith( [], underTest.postback.basePostbackUrl );
        expect( underTest.postbackUrl ).toBe( 'generatedUrl' );
    } );

    it( 'Method updatePostbackOnLanguageChange SHOULD handle null postback basePostbackUrl', () => {
        // given
        underTest.postback.basePostbackUrl = null;
        spyOn( underTest, 'localizeConversionData' ).and.stub();
        spyOn( mockSiteService, 'generatePostbackUrl' ).and.returnValue( 'generatedUrl' );
        spyOn( mockTranslateService.onLangChange, 'subscribe' ).and.callFake( callback => callback() );

        // when
        underTest.updatePostbackOnLanguageChange();

        // then
        expect( underTest.localizeConversionData ).toHaveBeenCalled();
        expect( mockSiteService.generatePostbackUrl ).toHaveBeenCalledWith( underTest.localizedPostbackParameters, null );
        expect( underTest.postbackUrl ).toBe( 'generatedUrl' );
    } );

    it( 'Method openEditPostbackDialog SHOULD set postback and postbackUrl correctly WHEN dialog is closed with data', () => {
        // given
        const updatedPostback = new Postback();
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => of( updatedPostback )
        } );
        spyOn( mockSiteService, 'generatePostbackUrl' ).and.returnValue( 'generatedUrl' );
        spyOn( underTest, 'groupParametersByType' );

        // when
        underTest.openEditPostbackDialog();

        // then
        expect( underTest.postback ).toBe( updatedPostback );
        expect( underTest.postbackUrl ).toBe( 'generatedUrl' );
        expect( underTest.groupParametersByType ).toHaveBeenCalledWith( updatedPostback.postbackParameters );
    } );

    it( 'Method openEditPostbackDialog SHOULD not change postback and postbackUrl WHEN dialog is closed without data', () => {
        // given
        const initialPostback = underTest.postback;
        const initialPostbackUrl = underTest.postbackUrl;
        spyOn( mockDialog, 'open' ).and.returnValue( {
            afterClosed: () => of( null )
        } );

        // when
        underTest.openEditPostbackDialog();

        // then
        expect( underTest.postback ).toBe( initialPostback );
        expect( underTest.postbackUrl ).toBe( initialPostbackUrl );
    } );

    it( 'Method groupParametersByType SHOULD group parameters by type correctly WHEN called', () => {
        // given
        const postbackParameters: PostbackParameter[] = [
            new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
            new PostbackParameter( 'CONVERSION_DATA', 'BANNER_ID', 'BANNER_ID' ),
            new PostbackParameter( 'SUB_ID_UTM', 'UTM_CAMPAIGN', 'UTM_CAMPAIGN' ),
            new PostbackParameter( 'SUB_ID_UTM', 'UTM_CONTENT', 'UTM_CONTENT' )
        ];

        // when
        underTest.groupParametersByType( postbackParameters );

        // then
        expect( underTest.groupedParameters ).toEqual( [
            {
                type: 'CONVERSION_DATA', parameters: [
                    new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
                    new PostbackParameter( 'CONVERSION_DATA', 'BANNER_ID', 'BANNER_ID' )
                ]
            },
            {
                type: 'SUB_ID_UTM', parameters: [
                    new PostbackParameter( 'SUB_ID_UTM', 'UTM_CAMPAIGN', 'UTM_CAMPAIGN' ),
                    new PostbackParameter( 'SUB_ID_UTM', 'UTM_CONTENT', 'UTM_CONTENT' )
                ]
            }
        ] );
    } );

    it( 'Method groupParametersByType SHOULD handle empty postback parameters WHEN called', () => {
        // given
        const postbackParameters: PostbackParameter[] = [];

        // when
        underTest.groupParametersByType( postbackParameters );

        // then
        expect( underTest.groupedParameters ).toEqual( [] );
    } );

    it( 'Method groupParametersByType SHOULD handle postback parameters with only one type WHEN called', () => {
        // given
        const postbackParameters: PostbackParameter[] = [
            new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
            new PostbackParameter( 'CONVERSION_DATA', 'BANNER_ID', 'BANNER_ID' )
        ];

        // when
        underTest.groupParametersByType( postbackParameters );

        // then
        expect( underTest.groupedParameters ).toEqual( [
            {
                type: 'CONVERSION_DATA', parameters: [
                    new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
                    new PostbackParameter( 'CONVERSION_DATA', 'BANNER_ID', 'BANNER_ID' )
                ]
            }
        ] );
    } );

    it( 'Method groupParametersByType SHOULD handle postback parameters with mixed types WHEN called', () => {
        // given
        const postbackParameters: PostbackParameter[] = [
            new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
            new PostbackParameter( 'SUB_ID_UTM', 'UTM_CAMPAIGN', 'UTM_CAMPAIGN' ),
            new PostbackParameter( 'CONVERSION_DATA', 'BANNER_ID', 'BANNER_ID' ),
            new PostbackParameter( 'SUB_ID_UTM', 'UTM_CONTENT', 'UTM_CONTENT' )
        ];

        // when
        underTest.groupParametersByType( postbackParameters );

        // then
        expect( underTest.groupedParameters ).toEqual( [
            {
                type: 'CONVERSION_DATA', parameters: [
                    new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
                    new PostbackParameter( 'CONVERSION_DATA', 'BANNER_ID', 'BANNER_ID' )
                ]
            },
            {
                type: 'SUB_ID_UTM', parameters: [
                    new PostbackParameter( 'SUB_ID_UTM', 'UTM_CAMPAIGN', 'UTM_CAMPAIGN' ),
                    new PostbackParameter( 'SUB_ID_UTM', 'UTM_CONTENT', 'UTM_CONTENT' )
                ]
            }
        ] );
    } );

    it( 'Method localizeConversionData SHOULD localize postback parameters correctly', () => {
        // given
        const postbackParameters: PostbackParameter[] = [
            new PostbackParameter( 'CONVERSION_DATA', 'ACTION_ID', 'ACTION_ID' ),
            new PostbackParameter( 'SUB_ID_UTM', 'UTM_CAMPAIGN', 'UTM_CAMPAIGN' )
        ];
        underTest.postback.postbackParameters = postbackParameters;
        spyOn( mockLocalizationService, 'localize' ).and.callFake( value => `localized_${value}` );

        // when
        underTest.localizeConversionData();

        // then
        expect( underTest.localizedPostbackParameters[0].value ).toBe( 'localized_ACTION_ID' );
        expect( underTest.localizedPostbackParameters[1].value ).toBe( 'localized_UTM_CAMPAIGN' );
    } );

    it( 'Method localizeConversionData SHOULD handle postback parameters with fixed type', () => {
        // given
        const postbackParameters: PostbackParameter[] = [
            new PostbackParameter( 'fixed', 'ACTION_ID', 'ACTION_ID' )
        ];
        underTest.postback.postbackParameters = postbackParameters;
        spyOn( mockLocalizationService, 'localize' ).and.callFake( value => `localized_${value}` );

        // when
        underTest.localizeConversionData();

        // then
        expect( underTest.localizedPostbackParameters[0].value ).toBe( 'localized_ACTION_ID' );
    } );

    it( 'Method localizeConversionData SHOULD handle empty postback parameters', () => {
        // given
        underTest.postback.postbackParameters = [];

        // when
        underTest.localizeConversionData();

        // then
        expect( underTest.localizedPostbackParameters ).toEqual( [] );
    } );
} );

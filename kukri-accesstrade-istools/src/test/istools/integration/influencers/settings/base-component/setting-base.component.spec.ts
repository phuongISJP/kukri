import {
    CampaignService,
    ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService,
    SettingsDetails
} from '../../../../../../app';
import { ActivatedRoute, Router } from '@angular/router';
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    childSpecificEditorClassName,
    EmailTemplateFormat,
    SanitizeHtmlPipe
} from 'src/app';
import {
    SettingBaseComponent
} from '../../../../../../app/istools/integration/influencers/settings/base-component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getInfluencersIntegrationSetting( campaignId: number ): Observable<SettingsDetails> {
        return null;
    }

    updateInfluencersIntegrationSetting( campaignId: number, brandName: string, state: number ): Observable<any> {
        return null;
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockProductFeedSynchronizationService {
}

class MockRouter {
}

class MockSanitizeHtmlPipe {
    transform() {
    }
}

class MockExternalFileReaderService {
    read( path: string ): Observable<any> {
        return null;
    }
}

describe( 'Component: SettingBaseComponent test', () => {
    let underTest: SettingBaseComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockProductFeedSynchronizationService = new MockProductFeedSynchronizationService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockExternalFileReaderService = new MockExternalFileReaderService();

    const campaignId = 123;
    const error = 'error';
    const campaignName = 'canpaignName';
    const campaignDescription = 'campaignDescription';
    const settingsDetails: SettingsDetails = new SettingsDetails( campaignName, '1', 'brandName', 'callToActionButtonName', EmailTemplateFormat.richText, 'campaignDescription' );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                {
                    provide: ProductFeedSynchronizationService,
                    useValue: mockProductFeedSynchronizationService
                },
                { provide: SanitizeHtmlPipe, useValue: mockSanitizeHtmlPipe },
                {
                    provide: ExternalFileReaderService,
                    useValue: mockExternalFileReaderService
                }
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, CampaignService, PermissionService,
            Router, ProductFeedSynchronizationService,
            SanitizeHtmlPipe, ExternalFileReaderService],
        (
            activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            permissionService: PermissionService,
            router: Router,
            productFeedSynchronizationService: ProductFeedSynchronizationService,
            sanitizeHtmlPipe: SanitizeHtmlPipe,
            externalFileReaderService: ExternalFileReaderService ) => {
            underTest = new SettingBaseComponent( activatedRoute, campaignService,
                permissionService, router,
                productFeedSynchronizationService, sanitizeHtmlPipe, externalFileReaderService );
        }
    ) );

    it( 'Method loadCampaignParameter SHOULD set correct value WHEN called', () => {
        // given
        const urlParameters = { campaignId };
        mockActivatedRoute.params = of( urlParameters );

        // when
        underTest.loadCampaignParameter();

        // then
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.doesCampaignExist ).toBe( true );
        expect( underTest.errorMessage ).toBe( '' );
    } );

    it( 'Method loadSettings SHOULD set campaign name and setting details WHEN setting details is found', () => {
        // given
        const styleSource = 'styleSource';
        const sanitizedHtml = 'sanitizedHtml';
        settingsDetails.format = EmailTemplateFormat.richText; // Đảm bảo settingsDetails.format có giá trị
        spyOn( mockCampaignService, 'getInfluencersIntegrationSetting' ).and.returnValue( of( settingsDetails ) );
        spyOn( underTest, 'stripEditorElement' ).and.returnValue( campaignDescription );
        spyOn( underTest, 'stripCssByQuillEditor' ).and.returnValue( styleSource );
        spyOn( mockSanitizeHtmlPipe, 'transform' ).and.returnValue(sanitizedHtml); // Trả về giá trị mong đợi

        // when
        underTest.loadSettings( campaignId );

        // then
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.settingDetails ).toBe( settingsDetails );
        expect( underTest.format ).toBe( EmailTemplateFormat.richText );
        expect( underTest.campaignDescription ).toBe( campaignDescription );
        expect( underTest.sanitizedHtml ).toBe( sanitizedHtml );
    } );

    it( 'Method loadSettings SHOULD call handleError method WHEN error occurred', () => {
        // given
        const error = {
            message: 'error message'
        };
        spyOn( mockCampaignService, 'getInfluencersIntegrationSetting' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadSettings( campaignId );

        // then
        expect( underTest.handleError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method updateSetting SHOULD call submit WHEN format is html', () => {
        // given
        underTest.format = EmailTemplateFormat.html;
        underTest.campaignDescription = campaignDescription;
        spyOn( underTest, 'submit' ).and.stub();
        spyOn( underTest, 'submitForRichText' ).and.stub();

        // when
        underTest.updateSetting();

        // then
        expect( underTest.submit ).toHaveBeenCalledWith( campaignDescription );
        expect( underTest.submitForRichText ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeTruthy();
    } );

    it( 'Method updateSetting SHOULD call submit for rich text WHEN format is rich text', () => {
        // given
        underTest.format = EmailTemplateFormat.richText;
        underTest.campaignDescription = campaignDescription;
        spyOn( underTest, 'submit' ).and.stub();
        spyOn( underTest, 'submitForRichText' ).and.stub();

        // when
        underTest.updateSetting();

        // then
        expect( underTest.submit ).not.toHaveBeenCalled();
        expect( underTest.submitForRichText ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeTruthy();
    } );


    it( 'Method submit SHOULD call moveToDetailPage method WHEN update is successful', () => {
        // given
        underTest.campaignId = campaignId;
        underTest.settingDetails = settingsDetails;
        const updateCount = 1;
        spyOn( mockCampaignService, 'updateInfluencersIntegrationSetting' ).and.returnValue( of( updateCount ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();
        spyOn( underTest, 'synchronizeProductFeed' ).and.stub();

        // when
        underTest.submit( campaignDescription );

        // then
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
        expect( underTest.synchronizeProductFeed ).toHaveBeenCalled();
    } );

    it( 'Method submit SHOULD call handleError method WHEN error occurred', () => {
        // given
        const error = {
            message: 'error message'
        }
        underTest.campaignId = campaignId;
        underTest.settingDetails = settingsDetails;
        spyOn( mockCampaignService, 'updateInfluencersIntegrationSetting' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.submit( campaignDescription );

        // then
        expect( underTest.handleError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method submitForRichText SHOULD call submit method WHEN not occurred error', () => {
        // given
        spyOn( mockExternalFileReaderService, 'read' ).and.returnValue( of( 'content' ) );
        spyOn( underTest, 'submit' ).and.stub();
        spyOn( underTest, 'wrapBodyByRichTextEditorElement' ).and.returnValue( 'wrapBody' );

        // when
        underTest.submitForRichText();

        // then
        expect( underTest.submit ).toHaveBeenCalledWith( 'wrapBody' );
    } );

    it( 'Method submitForRichText SHOULD not call submit method WHEN occurred error', () => {
        // given
        const error: any = null;
        spyOn( mockExternalFileReaderService, 'read' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'submit' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.submitForRichText();

        // then
        expect( underTest.submit ).not.toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalledWith( error, 'Failed to read external stylesheets.' );
    } );

    it( 'Method wrapBodyByRichTextEditorElement SHOULD return correct html WHEN called', () => {
        // given
        const coreStyle = 'core.css';
        const snowThemesStyle = 'snow.css';
        const inputHtml = '<p>content</p>';
        const expectedHtml = `<html>
            <head>
                <meta charset="utf-8">
                <style>core.css</style>
                <style>snow.css</style>
            </head>
            <body>
                <div class="ql-container ql-snow" style="border-width: 0">
                  <div class="ql-editor"><p>content</p></div>
                </div>
            </body>
        </html>`;

        // when
        const actual: string = underTest.wrapBodyByRichTextEditorElement( coreStyle, snowThemesStyle, inputHtml );

        // then
        expect( actual ).toBe( expectedHtml );
    } );

    it( 'Method handleError SHOULD set given error message and set false to isLoading method WHEN error is null', () => {
        // given
        const errorMessage = 'errorMessage';
        const error: any = null;

        // when
        underTest.handleError( error, errorMessage );

        // then
        expect( underTest.errorMessage ).toBe( 'errorMessage Please try again.' );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method handleError SHOULD set error message in error and set false to isLoading method WHEN error is not null', () => {
        // given
        const error: any = { message: 'error message' };

        // when
        underTest.handleError( error );

        // then
        expect( underTest.errorMessage ).toBe( ' Please try again. <br><br>error message' );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method stripEditorElement SHOULD return html string that does not contain editor element WHEN it contains specific editor class name', () => {
        // given
        const inputHtml = `<div class="ql-container ql-snow" ><div class="${childSpecificEditorClassName}"><p>content</p></div></div><link rel="stylesheet" href="core"><link rel="stylesheet" href="snow">`;
        const expectedOutputHtml = '<p>content</p>';

        // when
        const actual: string = underTest.stripEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputHtml );
    } );

    it( 'Method stripEditorElement SHOULD return html string itself WHEN it does not contain specific editor class name', () => {
        // given
        const inputHtml = `<p>content1</p><p>content2</p>`;
        const expectedOutputHtml = '<p>content1</p><p>content2</p>';

        // when
        const actual: string = underTest.stripEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputHtml );
    } );

    it( 'Method stripCssByQuillEditor SHOULD return correct css WHEN style tag exists and contains quill editor specific classes', () => {
        // given
        const inputHtml = `<html>
            <head>
                <meta charset="utf-8">
                <style>h1{font-size: 15px}</style>
                <style>h2{font-size: 10px}</style>
            </head>
            <body>
                <div class="ql-container ql-snow" style="border-width: 0">
                  <div >html</div>
                </div>
            </body>
        </html>`;
        const expectedOutputCss = `h1{font-size: 15px}h2{font-size: 10px}`;

        // when
        const actual: string = underTest.stripCssByQuillEditor( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputCss );
    } );

    it( 'Method stripCssByQuillEditor SHOULD return empty WHEN style tag exists but does not contain quill editor specific classes', () => {
        // given
        const inputHtml = `<html>
            <head>
                <meta charset="utf-8">
                <style>h1{font-size: 15px}</style>
                <style>h2{font-size: 10px}</style>
            </head>
            <body>
                <div style="border-width: 0">
                  <div >html</div>
                </div>
            </body>
        </html>`;
        const expectedOutputCss = '';

        // when
        const actual: string = underTest.stripCssByQuillEditor( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputCss );
    } );

    it( 'Method stripCssByQuillEditor SHOULD return empty WHEN style tag does not exists', () => {
        // given
        const inputHtml = `<html>
            <head>
                <meta charset="utf-8">
            </head>
            <body>
                <div style="border-width: 0">
                  <div >html</div>
                </div>
            </body>
        </html>`;
        const expectedOutputCss = '';

        // when
        const actual: string = underTest.stripCssByQuillEditor( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputCss );
    } );

    it( 'Method combineCssAndHtml SHOULD return correct result WHEN input style source is not empty', () => {
        // given
        underTest.campaignDescription = 'bodyHtml';
        const styleSource = 'h1{font-size: 15px}';
        const expected = `<style>${styleSource}</style>
            <div class="ql-container ql-snow" style="border-width: 0">
              <div class="ql-editor">bodyHtml</div>
            </div>`;

        // when
        const actual = underTest.combineCssAndHtml( styleSource );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method combineCssAndHtml SHOULD return correct result WHEN input style source is empty', () => {
        // given
        underTest.campaignDescription = 'bodyHtml';
        const styleSource = '';
        const expected = `bodyHtml`;

        // when
        const actual = underTest.combineCssAndHtml( styleSource );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method setIframeHeight should set correct previewIframeHeight WHEN body is not empty', () => {
        // given
        underTest.campaignDescription = 'body';
        const expectedHeight = 300;

        // when
        underTest.setIframeHeight();

        // then
        expect( underTest.previewIframeHeight ).toBe( expectedHeight );
    } );

    it( 'Method setIframeHeight should set zero for previewIframeHeight WHEN body is empty', () => {
        // given
        underTest.campaignDescription = '';
        const expectedHeight = 0;

        // when
        underTest.setIframeHeight();

        // then
        expect( underTest.previewIframeHeight ).toBe( expectedHeight );
    } );
} );

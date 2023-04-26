import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CountryService,
    EmailTemplateService,
    EmailType,
    ExternalFileReaderService,
    PermissionService
} from '../../../../app';
import { ActivatedRoute, Router } from "@angular/router";
import { EditComponent } from "../../../../app/istools/onboarding-email/edit/edit.component";
import { SanitizeHtmlPipe } from "../../../../app/shared/pipes";
import { EmailTemplateFormat } from "../../../../app/shared/constants";

class MockCountryService {

}

class MockEmailTemplateService {
    updateEmailTemplateDeliveryBy( countryCode: string, onboardingTypeId: EmailType, isDelivery: boolean ) {
    }

    submitEmailTemplateBy( subject: string, body: string, countryCode: string, type: number ) {
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockRouter {
}

class MockActivatedRoute {
}

class MockExternalFileReaderService {
    read( path: string ) {
    }
}

class MockSanitizeHtmlPipe {
    transform() {
    }
}

describe( 'EditComponent test', () => {
    let underTest: EditComponent;
    const countryCode = "ID";
    const selectedOnboardingType = EmailType[ EmailType.PUBLISHER_ONBOARDING_WELCOME.toString() ];
    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockExternalFileReaderService = new MockExternalFileReaderService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: ExternalFileReaderService, useValue: mockExternalFileReaderService },
                { provide: SanitizeHtmlPipe, useValue: mockSanitizeHtmlPipe }
            ]
        });
    });

    beforeEach( inject( [ CountryService, EmailTemplateService, PermissionService, Router, ActivatedRoute, ExternalFileReaderService, SanitizeHtmlPipe ],
        ( countryService: CountryService, emailTemplateService: EmailTemplateService,
          permissionService: PermissionService, router: Router, route: ActivatedRoute, externalFileReaderService: ExternalFileReaderService, sanitizeHtmlPipe: SanitizeHtmlPipe ) => {
            underTest = new EditComponent( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe, externalFileReaderService );
        } ) );

    it( 'Method ngOnInit SHOULD not hasPermission WHEN staff does not has permission to edit', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        
        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.isPermittedToEdit ).toBe(false);
    } );

    it( 'Method ngOnInit SHOULD hasPermission WHEN staff has permission to edit', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        
        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.isPermittedToEdit ).toBe(true);
    } );

    it( 'Method submitEmailTemplate SHOULD call submitEmailTemplateForHtml method WHEN format is Html', () => {
        // given
        underTest.format = EmailTemplateFormat.html;
        spyOn( underTest, 'submitEmailTemplateForHtml' ).and.stub();
        spyOn( underTest, 'submitEmailTemplateForRichText' ).and.stub();

        // when
        underTest.submitEmailTemplate();

        // then
        expect( underTest.submitEmailTemplateForHtml ).toHaveBeenCalled();
        expect( underTest.submitEmailTemplateForRichText ).not.toHaveBeenCalled();
    } );

    it( 'Method submitEmailTemplate SHOULD call submitEmailTemplateForRichText method WHEN format is Rich text', () => {
        // given
        underTest.format = EmailTemplateFormat.richText;
        spyOn( underTest, 'submitEmailTemplateForHtml' ).and.stub();
        spyOn( underTest, 'submitEmailTemplateForRichText' ).and.stub();

        // when
        underTest.submitEmailTemplate();

        // then
        expect( underTest.submitEmailTemplateForHtml ).not.toHaveBeenCalled();
        expect( underTest.submitEmailTemplateForRichText ).toHaveBeenCalled();
    } );

    it( 'Method submitEmailTemplateForRichText SHOULD update email template and redirect to detail page WHEN submit email template successfully', () => {
        // given
        underTest.subject = 'subject';
        underTest.body = 'body';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockExternalFileReaderService, 'read' ).and.returnValue( of( 'content' ) );
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.returnValue( of( true ) );
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.submitEmailTemplateForRichText();

        // then
        expect( mockEmailTemplateService.submitEmailTemplateBy ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method submitEmailTemplateForRichText SHOULD set correct error message and not redirect to detail page WHEN submit email template has been failed', () => {
        // given
        underTest.subject = 'subject';
        underTest.body = 'body';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockExternalFileReaderService, 'read' ).and.returnValue( of( 'content' ) );
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.submitEmailTemplateForRichText();

        // then
        expect( mockEmailTemplateService.submitEmailTemplateBy ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.errorMessage ).toBe( 'Failed to update the email. Please try again.' );
    });

    it( 'Method submitEmailTemplateForRichText SHOULD set correct error message and not redirect to detail page WHEN loading css has been failed', () => {
        // given
        underTest.subject = 'subject';
        underTest.body = 'body';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockExternalFileReaderService, 'read' ).and.returnValue( throwError( new Error() ) );
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.submitEmailTemplateForRichText();

        // then
        expect( mockEmailTemplateService.submitEmailTemplateBy ).not.toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.errorMessage ).toBe( 'Failed to read external stylesheets.' );
    });

    it( 'Method submitEmailTemplateForHtml SHOULD update email template and redirect to detail page WHEN submit email template successfully', () => {
        // given
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.returnValue( of( true ) );
        spyOn(underTest, 'redirectToDetailPage').and.stub();

        // when
        underTest.submitEmailTemplateForHtml();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method submitEmailTemplateForHtml SHOULD not redirect to detail page and show error message WHEN failed to update email', () => {
        // given
        underTest.selectedOnboardingType = selectedOnboardingType;
        spyOn( mockEmailTemplateService, 'submitEmailTemplateBy' ).and.returnValue( throwError( new Error() ) );
        spyOn(underTest, 'redirectToDetailPage').and.stub();

        // when
        underTest.submitEmailTemplateForHtml();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.errorMessage ).toBe( 'Failed to update the email. Please try again.' );
    } );

    it( 'Method wrapBodyByRichTextEditorElement SHOULD return correct html WHEN called', () => {
        // given
        const title: string = 'title';
        const coreStyle = 'core.css';
        const snowThemesStyle = 'snow.css';
        const inputHtml: string = '<p>content</p>';
        const expectedHtml: string = `<html>
            <head>
                <meta charset="utf-8">
                <title>title</title>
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
        const actual: string = underTest.wrapBodyByRichTextEditorElement( coreStyle, snowThemesStyle, inputHtml, title );

        // then
        expect( actual ).toBe( expectedHtml );
    });

    it( 'Method validateBodyInnerText SHOULD set true for emailTemplateError bodyInner required WHEN getBodyInnerText returns empty', () => {
        // given
        spyOn( underTest, 'getBodyInnerText' ).and.returnValue( '' );

        // when
        underTest.validateBodyInnerText();

        // then
        expect( underTest.emailTemplateError.bodyInner.required ).toBeTruthy();
    } );

    it( 'Method validateBodyInnerText SHOULD set true for emailTemplateError bodyInner required WHEN getBodyInnerText returns space only', () => {
        // given
        spyOn( underTest, 'getBodyInnerText' ).and.returnValue( '    ' );

        // when
        underTest.validateBodyInnerText();

        // then
        expect( underTest.emailTemplateError.bodyInner.required ).toBeTruthy();
    } );

    it( 'Method validateBodyInnerText SHOULD set false for emailTemplateError bodyInner required WHEN getBodyInnerText returns characters', () => {
        // given
        spyOn( underTest, 'getBodyInnerText' ).and.returnValue( ' content' );

        // when
        underTest.validateBodyInnerText();

        // then
        expect( underTest.emailTemplateError.bodyInner.required ).toBeFalsy();
    } );

    it( 'Method validateSubjectLength SHOULD set false for emailTemplateError subject maxLength WHEN subject is empty', () => {
        // given
        underTest.subject = '';

        // when
        underTest.validateSubjectLength();

        // then
        expect( underTest.emailTemplateError.subject.maxLength ).toBeFalsy();
    } );

    it( 'Method validateSubjectLength SHOULD set false for emailTemplateError subject maxLength WHEN subject is not empty and not larger than allowed length', () => {
        // given
        underTest.subject = 'not empty';

        // when
        underTest.validateSubjectLength();

        // then
        expect( underTest.emailTemplateError.subject.maxLength ).toBeFalsy();
    } );

    it( 'Method validateSubjectLength SHOULD set correct emailTemplateError WHEN subject length is larger than allowed length', () => {
        // given
        underTest.maxSubjectLength = 5;
        underTest.subject = '123456';

        // when
        underTest.validateSubjectLength();

        // then
        expect( underTest.emailTemplateError.subject.maxLength ).toBeTruthy();
    } );

    it( 'Method validateBodyLength SHOULD set false for emailTemplateError body maxLength WHEN body is empty', () => {
        // given
        underTest.body = '';

        // when
        underTest.validateBodyLength();

        // then
        expect( underTest.emailTemplateError.body.maxLength ).toBeFalsy();
    } );

    it( 'Method validateBodyLength SHOULD set false for emailTemplateError body maxLength WHEN body is not empty and not larger than allowed length', () => {
        // given
        underTest.body = 'content';

        // when
        underTest.validateBodyLength();

        // then
        expect( underTest.emailTemplateError.body.maxLength ).toBeFalsy();
    } );

    it( 'Method validateBodyLength SHOULD set true for emailTemplateError body maxLength WHEN body length is larger than allowed', () => {
        // given
        underTest.maxBodyLength = 5;
        underTest.body = '123456';

        // when
        underTest.validateBodyLength();

        // then
        expect( underTest.emailTemplateError.body.maxLength ).toBeTruthy();
    } );

    it( 'Method getBodyInnerText SHOULD return correct content WHEN finding element found', () => {
        // given
        const htmlElement: HTMLElement = document.createElement( 'div' );
        htmlElement.innerHTML = 'content';
        const expectedHtml: string = 'content';

        spyOn( document, 'querySelector' ).and.returnValue( htmlElement );

        // when
        const actual: string = underTest.getBodyInnerText();

        // then
        expect( expectedHtml ).toBe( actual );
    } );

    it( 'Method getBodyInnerText SHOULD return empty WHEN finding element not found', () => {
        // given
        spyOn( document, 'querySelector' ).and.returnValue( null );

        // when
        const actual: string = underTest.getBodyInnerText();

        // then
        expect( '' ).toBe( actual );
    } );

    it( 'Method handleConfirmationToSwitchToRichText SHOULD not change format back to html again WHEN isConfirmed is true', () => {
        // give
        underTest.confirmationPopupAllowed = true;
        const isConfirmed: boolean = true;
        underTest.format = EmailTemplateFormat.html;

        // when
        underTest.handleConfirmationToSwitchToRichText( isConfirmed );

        // then
        expect( underTest.format ).toBe( EmailTemplateFormat.richText );
        expect( underTest.valueHolder ).toBe( EmailTemplateFormat.richText );
        expect( underTest.confirmationPopupAllowed ).toBe( false );
    } );

    it( 'Method handleConfirmationToSwitchToRichText SHOULD change format back to html again WHEN isConfirmed is false', () => {
        // give
        underTest.confirmationPopupAllowed = true;
        const isConfirmed: boolean = false;
        underTest.format = EmailTemplateFormat.richText;

        // when
        underTest.handleConfirmationToSwitchToRichText( isConfirmed );

        // then
        expect( underTest.format ).toBe( EmailTemplateFormat.html );
        expect( underTest.valueHolder ).toBe( '' );
        expect( underTest.confirmationPopupAllowed ).toBe( false );
    } );

    it( 'Method initializeFormatChangePopupConfiguration SHOULD call initializeFormatChangePopupConfiguration method WHEN called', () => {
        // when
        underTest.initializeFormatChangePopupConfiguration();

        // then
        expect( underTest.formatChangePopupConfiguration.title ).toBe( "Confirmation" );
        expect( underTest.formatChangePopupConfiguration.message ).toBe( `Part or all of the styles will be lost if the format is changed from "HTML" to "Rich Text". <p>Do you want to continue?</p>` );
        expect( underTest.formatChangePopupConfiguration.actionConfirmationButtonName ).toBe( "Yes" );
        expect( underTest.formatChangePopupConfiguration.actionCancellationButtonName ).toBe( "No" );
        expect( underTest.formatChangePopupConfiguration.actionConfirmationButtonClass ).toBe( 'text-center-xs buttons-xs w30-xs' );
    } );
});
import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from "@angular/router";
import {
    BasePublisherOnboardingEmailComponent,
    CountryService,
    EmailTemplate,
    EmailTemplateService,
    EmailType,
    PermissionService
} from '../../../app';
import {
    childSpecificEditorClassName,
    EmailTemplateFormat,
} from "../../../app/shared/constants";
import { SanitizeHtmlPipe } from "../../../app/shared/pipes/common/sanitize-html.pipe";


class MockCountryService {
    getStaffCountryCode() {
    }
}

class MockEmailTemplateService {
    getEmailTemplateBy( countryCode: string, onboardingType: EmailType ) {
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return null;
    }
}

class MockRouter {
    navigate( url: string ) {
    }
}

class MockActivatedRoute {

}

class MockSanitizeHtmlPipe {
    transform() {
    }
}

describe( 'BasePublisherOnboardingEmailComponent test', () => {
    let underTest: BasePublisherOnboardingEmailComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const publisherOnboardingWelcome = EmailType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = EmailType[ EmailType.PUBLISHER_ONBOARDING_WELCOME.toString() ];

    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SanitizeHtmlPipe, useValue: mockSanitizeHtmlPipe }
            ]
        });
    });

    beforeEach( inject( [ CountryService, EmailTemplateService, PermissionService, Router, ActivatedRoute, SanitizeHtmlPipe ],
        ( countryService: CountryService,
          emailTemplateService: EmailTemplateService,
          permissionService: PermissionService,
          router: Router, route: ActivatedRoute, sanitizeHtmlPipe: SanitizeHtmlPipe ) => {
            underTest = new BasePublisherOnboardingEmailComponent( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe );
        } ) );

    it( 'Method ngOnInit SHOULD call hasPermission and setContents and not call redirectToDetailPage method WHEN user has permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'setContents' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.setContents ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD not call setContents and call redirectToDetailPage WHEN user does not have permission and is not detail page', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'setContents' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();
        underTest.isDetailsPage = false;

        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.setContents ).not.toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD call setContents and not call redirectToDetailPage WHEN user does not have permission and is detail page', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'setContents' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage' ).and.stub();
        underTest.isDetailsPage = true;

        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.setContents ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD keep countryCode and call getEmailTemplate WHEN country code is set', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        underTest.selectedCountryCode = countryCodeIndonesia;
        spyOn( underTest, 'getEmailTemplate' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.getEmailTemplate ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( true );
    });

    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplate WHEN country code is not set', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.of( staffCountryCodeSingapore ) );
        spyOn( underTest, 'getEmailTemplate' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.selectedOnboardingType ).toBe( publisherOnboardingWelcome );
        expect( underTest.isLoading ).toBe( true );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getEmailTemplate ).toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD set true on failed WHEN country code is not set and error occurred', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'getEmailTemplate' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.selectedOnboardingType ).toBe( publisherOnboardingWelcome );
        expect( underTest.isLoading ).toBe( false );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getEmailTemplate ).not.toHaveBeenCalled();
    });

    it( 'Method getEmailTemplate SHOULD set correct details WHEN publisher onboarding email was found', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        const expectedDeliveryEnabled = true;
        const expectedSubject = "expectedSubject";
        const expectedFormat = EmailTemplateFormat.richText;
        const expectedBody = "expectedBody";
        const expectedCss = "expectedCss";
        const expectedCombineCssAndHtml = "expectedCssexpectedBody";
        const publisherOnboardingEmail: EmailTemplate = new EmailTemplate( expectedDeliveryEnabled, expectedSubject, expectedBody, expectedFormat );
        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );
        spyOn( mockSanitizeHtmlPipe, 'transform' ).and.stub();
        spyOn( underTest, 'stripEditorElement' ).and.returnValue( expectedBody );
        spyOn( underTest, 'stripCssByQuillEditor' ).and.returnValue( expectedCss );
        spyOn( underTest, 'combineCssAndHtml' ).and.returnValue( expectedCombineCssAndHtml );
        spyOn( underTest, 'setIframeHeight' ).and.stub();

        // when
        underTest.getEmailTemplate();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.isDeliveryEnabled ).toBe( expectedDeliveryEnabled );
        expect( underTest.subject ).toBe( expectedSubject );
        expect( underTest.format ).toBe( EmailTemplateFormat.richText );
        expect( underTest.body ).toBe( expectedBody );
        expect( underTest.isLoading ).toBe( false );

        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.stripEditorElement ).toHaveBeenCalledWith( expectedBody );
        expect( underTest.stripCssByQuillEditor ).toHaveBeenCalledWith( expectedBody );
        expect( underTest.combineCssAndHtml ).toHaveBeenCalledWith( expectedCss );
        expect( underTest.setIframeHeight ).toHaveBeenCalled();
    } );

    it( 'Method getEmailTemplate SHOULD true on failed WHEN error occurred', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( mockSanitizeHtmlPipe, 'transform' ).and.stub();
        spyOn( underTest, 'stripEditorElement' ).and.stub();
        spyOn( underTest, 'stripCssByQuillEditor' ).and.stub();
        spyOn( underTest, 'combineCssAndHtml' ).and.stub();

        // when
        underTest.getEmailTemplate();

        // then
        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.parentErrorMessage ).toBe( 'Failed to show the email. Please try again.' );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.stripEditorElement ).not.toHaveBeenCalled();
        expect( underTest.stripCssByQuillEditor ).not.toHaveBeenCalled();
        expect( underTest.combineCssAndHtml ).not.toHaveBeenCalled();
    });

    it( 'Method stripEditorElement SHOULD return html string that does not contain editor element WHEN it contains specific editor class name', () => {
        // given
        const inputHtml: string = `<div class="ql-container ql-snow" ><div class="${childSpecificEditorClassName}"><p>content</p></div></div><link rel="stylesheet" href="core"><link rel="stylesheet" href="snow">`;
        const expectedOutputHtml: string = '<p>content</p>';

        // when
        const actual: string = underTest.stripEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputHtml );
    });

    it( 'Method stripEditorElement SHOULD return html string itself WHEN it does not contain specific editor class name', () => {
        // given
        const inputHtml: string = `<p>content1</p><p>content2</p>`;
        const expectedOutputHtml: string = '<p>content1</p><p>content2</p>';

        // when
        const actual: string = underTest.stripEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputHtml );
    });

    it( 'Method stripCssByQuillEditor SHOULD return correct css WHEN style tag exists and contains quill editor specific classes', () => {
        // given
        const inputHtml: string = `<html>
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
        const expectedOutputCss: string = `h1{font-size: 15px}h2{font-size: 10px}`;

        // when
        const actual: string = underTest.stripCssByQuillEditor( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputCss );
    } );

    it( 'Method stripCssByQuillEditor SHOULD return empty WHEN style tag exists but does not contain quill editor specific classes', () => {
        // given
        const inputHtml: string = `<html>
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
        const expectedOutputCss: string = "";

        // when
        const actual: string = underTest.stripCssByQuillEditor( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputCss );
    } );

    it( 'Method stripCssByQuillEditor SHOULD return empty WHEN style tag does not exists', () => {
        // given
        const inputHtml: string = `<html>
            <head>
                <meta charset="utf-8">
            </head>
            <body>
                <div style="border-width: 0">
                  <div >html</div>
                </div>
            </body>
        </html>`;
        const expectedOutputCss: string = "";

        // when
        const actual: string = underTest.stripCssByQuillEditor( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputCss );
    } );

    it( 'Method combineCssAndHtml SHOULD return correct result WHEN input style source is not empty', () => {
        // given
        underTest.body = 'bodyHtml';
        const styleSource: string = 'h1{font-size: 15px}';
        const expected: string = `<style>${styleSource}</style>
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
        underTest.body = 'bodyHtml';
        const styleSource: string = '';
        const expected: string = `bodyHtml`;

        // when
        const actual = underTest.combineCssAndHtml( styleSource );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method setIframeHeight should set correct previewIframeHeight WHEN body is not empty', () => {
        // given
        underTest.body = 'body';
        const expectedHeight: number = 500;

        // when
        underTest.setIframeHeight();

        // then
        expect( underTest.previewIframeHeight ).toBe( expectedHeight );
    } );

    it( 'Method setIframeHeight should set zero for previewIframeHeight WHEN body is empty', () => {
        // given
        underTest.body = '';
        const expectedHeight: number = 0;

        // when
        underTest.setIframeHeight();

        // then
        expect( underTest.previewIframeHeight ).toBe( expectedHeight );
    } );

});

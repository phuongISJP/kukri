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
    ChildSpecificEditorClassName,
    EditorCoreCSSFileUrl,
    EditorSnowThemeCSSFileUrl, ParentsSpecificEditorClassNames
} from "../../../app/shared/constants/email-template/common";


class MockCountryService {
    getStaffCountryCode() { }
}

class MockEmailTemplateService {
    getEmailTemplateBy( countryCode: string, onboardingType: EmailType ) { }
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

describe( 'BasePublisherOnboardingEmailComponent test', () => {
    let underTest: BasePublisherOnboardingEmailComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const publisherOnboardingWelcome = EmailType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = EmailType[EmailType.PUBLISHER_ONBOARDING_WELCOME.toString()];

    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        } );
    });

    beforeEach( inject( [ CountryService, EmailTemplateService, PermissionService, Router, ActivatedRoute ],
        ( countryService: CountryService,
          emailTemplateService: EmailTemplateService,
          permissionService: PermissionService,
          router: Router, route: ActivatedRoute ) => {
            underTest = new BasePublisherOnboardingEmailComponent( countryService, emailTemplateService, permissionService, router, route );
        } ) );

        it( 'Method ngOnInit SHOULD call hasPermission and setContents and not call redirectToDetailPage method WHEN user has permission', () => {
            // given
            spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( true ) );
            spyOn(underTest, 'setContents').and.stub();
            spyOn( underTest, 'redirectToDetailPage').and.stub();

            // when
            underTest.ngOnInit();

            // then
            expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
            expect( underTest.setContents ).toHaveBeenCalled();
            expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
        } );

    it( 'Method ngOnInit SHOULD not call setContents and call redirectToDetailPage WHEN user does not have permission and is not detail page', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'setContents' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage').and.stub();
        underTest.isDetailsPage = false;

        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.setContents ).not.toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call setContents and not call redirectToDetailPage WHEN user does not have permission and is detail page', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'setContents' ).and.stub();
        spyOn( underTest, 'redirectToDetailPage').and.stub();
        underTest.isDetailsPage = true;

        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.setContents ).toHaveBeenCalled();
        expect( underTest.redirectToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplateBy WHEN country code is set', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        underTest.selectedCountryCode = countryCodeIndonesia;
        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.getEmailTemplateBy ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( true );
    });

    it( 'Method setContents SHOULD set correct countryCode and call getEmailTemplateBy WHEN country code is not set', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.of( staffCountryCodeSingapore ) );
        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.selectedOnboardingType ).toBe( publisherOnboardingWelcome );
        expect( underTest.isLoading ).toBe( true );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getEmailTemplateBy ).toHaveBeenCalled();
    });

    it( 'Method setContents SHOULD set true on failed WHEN country code is not set and error occured', () => {
        // given
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'getEmailTemplateBy' ).and.stub();

        // when
        underTest.setContents();

        // then
        expect( underTest.selectedOnboardingType ).toBe( publisherOnboardingWelcome );
        expect( underTest.isLoading ).toBe( false );

        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.getEmailTemplateBy ).not.toHaveBeenCalled();
    });

    it( 'Method getEmailTemplateBy SHOULD set correct details WHEN publisher onboarding email was found', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        const deliveryEnabled = true;
        const subject = "subject";
        const body = "body";
        const publisherOnboardingEmail: EmailTemplate = new EmailTemplate( deliveryEnabled, subject, body );
        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );

        // when
        underTest.getEmailTemplateBy();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.isDeliveryEnabled ).toBe( deliveryEnabled );
        expect( underTest.subject ).toBe( subject );
        expect( underTest.body ).toBe( body );
        expect( underTest.isLoading ).toBe( false );

        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
    });

    it( 'Method getEmailTemplateBy SHOULD true on failed WHEN error occurred', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getEmailTemplateBy();

        // then
        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.parentErrorMessage ).toBe( 'Failed to show the email. Please try again.' );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method convertDOMToString SHOULD return correct string WHEN called', () => {
        // given
        let divTag: HTMLElement = document.createElement( 'div' );
        divTag.innerText = 'content';
        const expected: string = '<div>content</div><link href="core"><link href="snow">';
        spyOn( underTest, 'generateCssTagBy' ).and.callFake( ( param ) => {
            if ( param == EditorCoreCSSFileUrl ) {
                const tag: HTMLElement = document.createElement( 'link' );
                tag.setAttribute( 'href', 'core' );
                return tag;
            } else if ( param == EditorSnowThemeCSSFileUrl ) {
                const tag: HTMLElement = document.createElement( 'link' );
                tag.setAttribute( 'href', 'snow' );
                return tag;
            }
        } );

        // when
        let actual: string = underTest.convertDOMToString( divTag );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method generateCssTagBy SHOULD return correct css tag WHEN called', () => {
        //  given
        const expectedCssUrl: string = 'http://local.host';
        const expectedRel: string = 'stylesheet';

        // when
        let actual: HTMLElement = underTest.generateCssTagBy( expectedCssUrl );

        // then
        expect( actual.getAttribute( 'href' ) ).toBe( expectedCssUrl );
        expect( actual.getAttribute( 'rel' ) ).toBe( expectedRel );
    } );

    it( 'Method generateDivTagBy SHOULD return correct div tag WHEN called', () => {
        //  given
        const expectedClassName: string = 'class-name';

        // when
        let actual: HTMLElement = underTest.generateDivTagBy( expectedClassName );

        // then
        expect( actual.getAttribute( 'class' ) ).toBe( expectedClassName );
    } );

    it( 'Method stripEditorElement SHOULD return html string that does not contain editor element WHEN it contains specific editor class name', () => {
        // given
        const inputHtml: string = `<div class="ql-container ql-snow" ><div class="${ChildSpecificEditorClassName}"><p>content</p></div></div><link rel="stylesheet" href="core"><link rel="stylesheet" href="snow">`;
        const expectedOutputHtml: string = '<p>content</p>';

        // when
        let actual: string = underTest.stripEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputHtml );
    } );

    it( 'Method stripEditorElement SHOULD return html string itself WHEN it does not contain specific editor class name', () => {
        // given
        const inputHtml: string = `<p>content1</p><p>content2</p>`;
        const expectedOutputHtml: string = '<p>content1</p><p>content2</p>';

        // when
        let actual: string = underTest.stripEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedOutputHtml );
    } );

    it( 'Method wrapBodyByEditorElement SHOULD return correct html WHEN called', () => {
        // given
        const inputHtml: string = '<p>content</p>';
        const expectedHtml: string = 'output html';
        spyOn( underTest, 'generateDivTagBy' ).and.callFake( () => {
            return document.createElement( 'div' );
        } );
        spyOn( underTest, 'convertDOMToString' ).and.returnValue( expectedHtml );

        // when
        let actual: string = underTest.wrapBodyByEditorElement( inputHtml );

        // then
        expect( actual ).toBe( expectedHtml );
        expect( underTest.generateDivTagBy ).toHaveBeenCalledWith( ChildSpecificEditorClassName );
        expect( underTest.generateDivTagBy ).toHaveBeenCalledWith( ParentsSpecificEditorClassNames );
    } );
} );

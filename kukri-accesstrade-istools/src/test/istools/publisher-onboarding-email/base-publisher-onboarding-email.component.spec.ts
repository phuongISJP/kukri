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
    editorCoreCSSFileUrl,
    editorSnowThemeCSSFileUrl, parentSpecificEditorClassNames
} from "../../../app/shared/constants/email-template/common";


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

describe( 'BasePublisherOnboardingEmailComponent test', () => {
    let underTest: BasePublisherOnboardingEmailComponent;
    const countryCodeIndonesia = "ID";
    const staffCountryCodeSingapore = "SG";
    const publisherOnboardingWelcome = EmailType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = EmailType[ EmailType.PUBLISHER_ONBOARDING_WELCOME.toString() ];

    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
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

        const deliveryEnabled = true;
        const subject = "subject";
        const body = "body";
        const publisherOnboardingEmail: EmailTemplate = new EmailTemplate( deliveryEnabled, subject, body );
        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.of( publisherOnboardingEmail ) );

        // when
        underTest.getEmailTemplate();

        // then
        expect( underTest.selectedCountryCode ).toBe( staffCountryCodeSingapore );
        expect( underTest.isDeliveryEnabled ).toBe( deliveryEnabled );
        expect( underTest.subject ).toBe( subject );
        expect( underTest.body ).toBe( body );
        expect( underTest.isLoading ).toBe( false );

        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
    });

    it( 'Method getEmailTemplate SHOULD true on failed WHEN error occurred', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getEmailTemplate();

        // then
        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.parentErrorMessage ).toBe( 'Failed to show the email. Please try again.' );
        expect( underTest.isLoading ).toBe( false );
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
});

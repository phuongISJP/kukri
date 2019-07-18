import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { Router } from "@angular/router";
import {
    BasePublisherOnboardingEmailComponent,
    CountryService,
    EmailTemplate,
    EmailTemplateService,
    EmailType,
    PermissionService
} from '../../../app';


class MockCountryService {
    getStaffCountryCode() { }
}

class MockEmailTemplateService {
    getEmailTemplateBy( countryCode: string, onboardingType: EmailType ) { }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

class MockRouter {
    navigate( url: string ) {
    }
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

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
            ]
        } );
    });

    beforeEach( inject( [ CountryService, EmailTemplateService, PermissionService ],
        ( countryService: CountryService,
          emailTemplateService: EmailTemplateService,
          permissionService: PermissionService,
          router: Router ) => {
            underTest = new BasePublisherOnboardingEmailComponent( countryService, emailTemplateService, permissionService, router );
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

    it( 'Method getEmailTemplateBy SHOULD true on failed WHEN error occured', () => {
        // given
        underTest.selectedCountryCode = staffCountryCodeSingapore;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        spyOn( mockEmailTemplateService, 'getEmailTemplateBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.getEmailTemplateBy();

        // then
        expect( mockEmailTemplateService.getEmailTemplateBy ).toHaveBeenCalledWith( staffCountryCodeSingapore, selectedOnboardingType );
        expect( underTest.errorMessage ).toBe( 'Failed to show the email. Please try again.' );
        expect( underTest.isLoading ).toBe( false );
    });
});

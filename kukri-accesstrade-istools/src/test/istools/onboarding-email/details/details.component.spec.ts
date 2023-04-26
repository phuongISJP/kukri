import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { ActivatedRoute, Router } from "@angular/router";
import {
    CountryService,
    EmailTemplateService,
    EmailType,
    PermissionService,
    TestingEmail
} from '../../../../app';
import { SanitizeHtmlPipe } from "../../../../app/shared/pipes";
import { DetailsComponent } from '../../../../app/istools/onboarding-email/details/details.component';
import { HttpResponse } from '@angular/common/http';

class MockCountryService {
};

class MockEmailTemplateService {
    updateEmailTemplateDeliveryBy( countryCode: string, onboardingTypeId: EmailType, isDelivery: boolean ) { };
    sendTestingEmail( countryCode: string, onboardingTypeId: EmailType ) { };
};

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
};

class MockRouter {
};

class MockActivatedRoute {
};

class MockSanitizeHtmlPipe {
    transform() {
    }
};

describe( 'DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const countryCode = "ID";
    const publisherOnboardingWelcome = EmailType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = EmailType[EmailType.PUBLISHER_ONBOARDING_WELCOME.toString()];
    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();
    const mockSanitizeHtmlPipe = new MockSanitizeHtmlPipe();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();


    beforeEach(() => {
        TestBed.configureTestingModule({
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

    beforeEach( inject( [CountryService, EmailTemplateService, PermissionService, Router, ActivatedRoute, SanitizeHtmlPipe],
        ( countryService: CountryService, emailTemplateService: EmailTemplateService,
                permissionService: PermissionService, router: Router, route: ActivatedRoute, sanitizeHtmlPipe: SanitizeHtmlPipe ) => {
            underTest = new DetailsComponent( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe );
    }) );

    it( 'Method updateDelivery SHOULD update publisher onboarding email delivery WHEN delivery was enabled successfully', () => {
        // given
        const isDeliveryEnabled = true;
        const event = { target: { checked: isDeliveryEnabled } };
        const isDeliveryUpdated = true;
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( of( isDeliveryUpdated ) );
        spyOn( underTest, 'createSuccessMessage' ).and.stub();

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockEmailTemplateService.updateEmailTemplateDeliveryBy ).toHaveBeenCalledWith( countryCode,
                selectedOnboardingType, isDeliveryEnabled );
        expect( underTest.createSuccessMessage ).toHaveBeenCalledWith( isDeliveryEnabled );
    });

    it( 'Method updateDelivery SHOULD update publisher onboarding email delivery WHEN delivery was disabled successfully', () => {
        // given
        const isDeliveryEnabled = false;
        const event = { target: { checked: isDeliveryEnabled } };
        const isDeliveryUpdated = true;
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( of( isDeliveryUpdated ) );
        spyOn( underTest, 'createSuccessMessage' ).and.stub();

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockEmailTemplateService.updateEmailTemplateDeliveryBy ).toHaveBeenCalledWith( countryCode,
                selectedOnboardingType, isDeliveryEnabled );
        expect( underTest.createSuccessMessage ).toHaveBeenCalledWith( isDeliveryEnabled );
    });

    it( 'Method updateDelivery SHOULD set correct failed message WHEN error occurred', () => {
        // given
        const isDeliveryEnabled = true;
        const event = { target: { checked: isDeliveryEnabled } };
        const localizationDeliveryUpdatedFailedMessage: string = 'Failed to update delivery settings. Please try again.';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( throwError( new Error( 'error' ) ) );
        spyOn( underTest, 'createSuccessMessage' ).and.stub();

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockEmailTemplateService.updateEmailTemplateDeliveryBy ).toHaveBeenCalledWith( countryCode,
                selectedOnboardingType, isDeliveryEnabled );
        expect( underTest.errorMessage ).toBe( localizationDeliveryUpdatedFailedMessage );
        expect( underTest.createSuccessMessage ).not.toHaveBeenCalled();
    });

    it( 'Method createSuccessMessage SHOULD set correct success message WHEN delivery is enabled', () => {
        // given
        const expected = 'Welcome email delivery is enabled.';
        const isDeliveryEnabled = true;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        // when
        underTest.createSuccessMessage( isDeliveryEnabled );

        // then
        expect( underTest.successMessage ).toBe( expected );
    });

    it( 'Method createSuccessMessage SHOULD set correct success message WHEN delivery is disabled', () => {
        // given
        const expected = 'Welcome email delivery is disabled.';
        const isDeliveryEnabled = false;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        // when
        underTest.createSuccessMessage( isDeliveryEnabled );

        // then
        expect( underTest.successMessage ).toBe( expected );
    });

    it( 'Method sendTestingMail SHOULD set error message WHEN sending email occur error.', () => {
        // given
        const errorMessage: string = 'Failed to send the testing email.';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockEmailTemplateService, 'sendTestingEmail' ).and.returnValue( throwError( new Error( 'error' ) ) );
        spyOn( underTest, 'setSuccessMessage' ).and.stub();
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.sendTestingMail();

        // then
        expect( underTest.setErrorMessage ).toHaveBeenCalledWith( errorMessage );
        expect( underTest.setSuccessMessage ).not.toHaveBeenCalled();
    });

    it( 'Method sendTestingMail SHOULD set successful message with sent email address WHEN sending email successfully.', () => {
        // given
        const successMessage: string = 'A testing email has been sent to support-sg@accesstrade.global successfully.';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        const httpResponse: HttpResponse<any> = new HttpResponse({ body: { emailAddress:'support-sg@accesstrade.global' } } );
        spyOn( mockEmailTemplateService, 'sendTestingEmail' ).and.returnValue( of( httpResponse ) );
        spyOn( underTest, 'setSuccessMessage' ).and.stub();
        spyOn( underTest, 'setErrorMessage' ).and.stub();

        // when
        underTest.sendTestingMail();

        // then
        expect( underTest.setSuccessMessage ).toHaveBeenCalledWith( successMessage );
        expect( underTest.setErrorMessage ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD not hasPermission WHEN staff does not has permission to show', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        
        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.isPermittedToShow ).toBe(false);
    } );

    it( 'Method ngOnInit SHOULD hasPermission WHEN staff does not has permission to show', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        
        // when
        underTest.ngOnInit();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
        expect( underTest.isPermittedToShow ).toBe(true);
    } );
});

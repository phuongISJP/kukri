import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { DetailsComponent } from '../../../../app/istools/publisher-onboarding-email/details/details.component';
import { CountryService, EmailType, EmailTemplateService, PermissionService } from '../../../../app';
import { ActivatedRoute, Router } from "@angular/router";

class MockCountryService {

}

class MockEmailTemplateService {
    updateEmailTemplateDeliveryBy( countryCode: string, onboardingTypeId: EmailType, isDelivery: boolean ) { }
};

class MockPermissionService {
}

class MockRouter {
}
class MockActivatedRoute {

}

describe( 'DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const countryCode = "ID";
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
        });
    });

    beforeEach( inject( [CountryService, EmailTemplateService, PermissionService, Router, ActivatedRoute],
        ( countryService: CountryService, emailTemplateService: EmailTemplateService,
                permissionService: PermissionService, router: Router, route: ActivatedRoute ) => {
            underTest = new DetailsComponent( countryService, emailTemplateService, permissionService, router, route );
    }) );

    it( 'Method updateDelivery SHOULD update publisher onboarding email delivery WHEN delivery was enabled successfully', () => {
        // given
        const isDeliveryEnabled = true;
        const event = { target: { checked: isDeliveryEnabled } };
        const isDeliveryUpdated = true;
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( Observable.of( isDeliveryUpdated ) );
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
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( Observable.of( isDeliveryUpdated ) );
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
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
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
});

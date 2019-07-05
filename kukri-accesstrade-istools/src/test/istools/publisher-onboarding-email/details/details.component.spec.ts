import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { DetailsComponent } from '../../../../app/istools/publisher-onboarding-email/details/details.component';
import {
    LocalizationService,
    EmailTemplateType,
    EmailTemplateService,
    PermissionService
} from '../../../../app';

class MockEmailTemplateService {
    updateEmailTemplateDeliveryBy( countryCode: string, onboardingTypeId: EmailTemplateType, isDelivery: boolean ) { }
};

class MockLocalizationService {
    localize( message: string ) { }

    localizeWithParameters( localizationString: string, parameters? ) { }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

describe( 'DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const countryCode = "ID";
    const publisherOnboardingWelcome = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    const mockLocalizationService = new MockLocalizationService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();

    let mockLocalizationServiceParameter: LocalizationService;
    let mockEmailTemplateServiceParameter: EmailTemplateService;
    let mockPermissionServiceParameter: PermissionService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        });
    });

    beforeEach( inject( [LocalizationService, EmailTemplateService, PermissionService],
        ( localizationService: LocalizationService, emailTemplateService: EmailTemplateService,
                permissionService: PermissionService ) => {
            mockLocalizationServiceParameter = localizationService;
            mockEmailTemplateServiceParameter = emailTemplateService;
            mockPermissionServiceParameter = permissionService;
            underTest = new DetailsComponent( localizationService, emailTemplateService, permissionService );
    }) );

    it( 'Method constructor SHOULD call hasPermission WHEN called ', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( true ) );

        // when
        underTest = new DetailsComponent( mockLocalizationServiceParameter, mockEmailTemplateServiceParameter, mockPermissionServiceParameter );

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
    } );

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
                publisherOnboardingWelcome, isDeliveryEnabled );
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
                publisherOnboardingWelcome, isDeliveryEnabled );
        expect( underTest.createSuccessMessage ).toHaveBeenCalledWith( isDeliveryEnabled );
    });

    it( 'Method updateDelivery SHOULD set correct failed message WHEN error occured', () => {
        // given
        const isDeliveryEnabled = true;
        const event = { target: { checked: isDeliveryEnabled } };
        const localizationDeliveryUpdatedFailedMessage: string = 'Failed to update delivery settings.';
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockEmailTemplateService, 'updateEmailTemplateDeliveryBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'createSuccessMessage' ).and.stub();

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockEmailTemplateService.updateEmailTemplateDeliveryBy ).toHaveBeenCalledWith( countryCode,
                publisherOnboardingWelcome, isDeliveryEnabled );
        expect( underTest.failedMessage ).toBe( localizationDeliveryUpdatedFailedMessage );
        expect( underTest.createSuccessMessage ).not.toHaveBeenCalled();
    });

    it( 'Method createSuccessMessage SHOULD set correct success message WHEN delivert is enabled', () => {
        // given
        const deliveryState = 'enabled'
        const expected = 'Welcome email delivery is enabled.';
        const isDeliveryEnabled = true;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockLocalizationService, 'localize' ).and.stub();
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( Observable.of( expected ) );

        // when
        underTest.createSuccessMessage( isDeliveryEnabled );

        // then
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( publisherOnboardingWelcome.toString() );
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( deliveryState );
        expect( underTest.successMessage ).toBe( expected );
    });

    it( 'Method createSuccessMessage SHOULD set correct success message WHEN delivert is disabled', () => {
        // given
        const deliveryState = 'disabled'
        const expected = 'Welcome email delivery is disabled.';
        const isDeliveryEnabled = false;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;
        spyOn( mockLocalizationService, 'localize' ).and.stub();
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( Observable.of( expected ) );

        // when
        underTest.createSuccessMessage( isDeliveryEnabled );

        // then
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( publisherOnboardingWelcome.toString() );
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( deliveryState );
        expect( underTest.successMessage ).toBe( expected );
    });
});

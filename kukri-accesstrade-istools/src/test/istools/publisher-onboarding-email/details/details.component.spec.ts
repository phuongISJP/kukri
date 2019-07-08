import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { DetailsComponent } from '../../../../app/istools/publisher-onboarding-email/details/details.component';
import {
    CountryService,
    EmailTemplateType,
    EmailTemplateService,
    PermissionService
} from '../../../../app';

class MockCountryService {

}

class MockEmailTemplateService {
    updateEmailTemplateDeliveryBy( countryCode: string, onboardingTypeId: EmailTemplateType, isDelivery: boolean ) { }
};

class MockPermissionService {
    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

describe( 'DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const countryCode = "ID";
    const publisherOnboardingWelcome = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    const selectedOnboardingType = EmailTemplateType[EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME.toString()];
    const mockCountryService = new MockCountryService();
    const mockEmailTemplateService = new MockEmailTemplateService();
    const mockPermissionService = new MockPermissionService();

    let mockCountryServiceParameter: CountryService;
    let mockEmailTemplateServiceParameter: EmailTemplateService;
    let mockPermissionServiceParameter: PermissionService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailTemplateService, useValue: mockEmailTemplateService },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        });
    });

    beforeEach( inject( [CountryService, EmailTemplateService, PermissionService],
        ( countryService: CountryService, emailTemplateService: EmailTemplateService,
                permissionService: PermissionService ) => {
            mockEmailTemplateServiceParameter = emailTemplateService;
            mockPermissionServiceParameter = permissionService;
            underTest = new DetailsComponent( countryService, emailTemplateService, permissionService );
    }) );

    it( 'Method constructor SHOULD call hasPermission WHEN called ', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( Observable.of( true ) );

        // when
        underTest = new DetailsComponent( mockCountryServiceParameter, mockEmailTemplateServiceParameter, mockPermissionServiceParameter );

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call hasPermission WHEN called ', () => {
        // given
        spyOn( underTest, 'setContents' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setContents ).toHaveBeenCalled();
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
                selectedOnboardingType, isDeliveryEnabled );
        expect( underTest.failedMessage ).toBe( localizationDeliveryUpdatedFailedMessage );
        expect( underTest.createSuccessMessage ).not.toHaveBeenCalled();
    });

    it( 'Method createSuccessMessage SHOULD set correct success message WHEN delivert is enabled', () => {
        // given
        const expected = 'Welcome email delivery is enabled.';
        const isDeliveryEnabled = true;
        underTest.selectedOnboardingType = publisherOnboardingWelcome;

        // when
        underTest.createSuccessMessage( isDeliveryEnabled );

        // then
        expect( underTest.successMessage ).toBe( expected );
    });

    it( 'Method createSuccessMessage SHOULD set correct success message WHEN delivert is disabled', () => {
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

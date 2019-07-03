import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { DetailsComponent } from '../../../../app/istools/publisher-onboarding-email/details/details.component';
import {
    LocalizationService,
    PublisherOnboardingEmailType,
    PublisherOnboardingEmailService
} from '../../../../app';

class MockPublisherOnboardingEmailService {
    updateOnboardingEmailDeliveryBy( countryCode: string, onboardingTypeId: PublisherOnboardingEmailType, isDelivery: boolean ): Observable<boolean> {
        return Observable.of( true );
    }
};

class MockLocalizationService {
    localize( message: string ): string {
        return null;
    }
}

describe( 'DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const countryCode = "ID";
    const onboardingType = PublisherOnboardingEmailType.PUBLISHER_ONBOARDING_WELCOME;
    const mockLocalizationService = new MockLocalizationService();
    const mockPublisherOnboardingEmailService = new MockPublisherOnboardingEmailService();
    
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: PublisherOnboardingEmailService, useValue: mockPublisherOnboardingEmailService }
            ]
        });
    });

    beforeEach( inject( [LocalizationService, PublisherOnboardingEmailService],
        ( localizationService: LocalizationService, publisherOnboardingEmailService: PublisherOnboardingEmailService ) => {
            underTest = new DetailsComponent( localizationService, publisherOnboardingEmailService );
    }) );

    it( 'Method updateDelivery SHOULD update publisher onboarding email delivery WHEN delivery was enabled successfully', () => {
        // given
        const isDeliveryEnabled = true;
        const event = { target: { checked: isDeliveryEnabled } };
        const isDeliveryUpdated = true;
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = onboardingType;
        spyOn( mockPublisherOnboardingEmailService, 'updateOnboardingEmailDeliveryBy' ).and.returnValue( Observable.of( isDeliveryUpdated ) );
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( 'Welcome' );

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockPublisherOnboardingEmailService.updateOnboardingEmailDeliveryBy ).toHaveBeenCalledWith( countryCode,
            onboardingType, isDeliveryEnabled );
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( onboardingType.toString() );
        expect( underTest.deliveryUpdateMessage ).toBe( 'Welcome email delivery is enabled.' );
        expect( underTest.isDeliveryUpdateFailed ).toBe( false );
    });

    it( 'Method updateDelivery SHOULD update publisher onboarding email delivery WHEN delivery was disabled successfully', () => {
        // given
        const isDeliveryEnabled = false;
        const event = { target: { checked: isDeliveryEnabled } };
        const isDeliveryUpdated = true;
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = onboardingType;
        spyOn( mockPublisherOnboardingEmailService, 'updateOnboardingEmailDeliveryBy' ).and.returnValue( Observable.of( isDeliveryUpdated ) );
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( 'Welcome' );

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockPublisherOnboardingEmailService.updateOnboardingEmailDeliveryBy ).toHaveBeenCalledWith( countryCode,
            onboardingType, isDeliveryEnabled );
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( onboardingType.toString() );
        expect( underTest.deliveryUpdateMessage ).toBe( 'Welcome email delivery is disabled.' );
        expect( underTest.isDeliveryUpdateFailed ).toBe( false );
    });

    it( 'Method updateDelivery SHOULD set true to delivery update failed WHEN error occured', () => {
        // given
        const isDeliveryEnabled = true;
        const event = { target: { checked: isDeliveryEnabled } };
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = onboardingType;
        spyOn( mockPublisherOnboardingEmailService, 'updateOnboardingEmailDeliveryBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( mockLocalizationService, 'localize' ).and.stub();

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockPublisherOnboardingEmailService.updateOnboardingEmailDeliveryBy ).toHaveBeenCalledWith( countryCode,
            onboardingType, isDeliveryEnabled );
        expect( mockLocalizationService.localize ).not.toHaveBeenCalled();
        expect( underTest.deliveryUpdateMessage ).toBe( '' );
        expect( underTest.isDeliveryUpdateFailed ).toBe( true );
    });
});

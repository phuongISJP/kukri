import { inject, TestBed, async } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { DetailsComponent } from '../../../../app/istools/publisher-onboarding-email/details/details.component';
import {
    PublisherOnboardingEmailType,
    PublisherOnboardingEmailService
} from '../../../../app';

class MockPublisherOnboardingEmailService {
    updateOnboardingEmailDeliveryBy( countryCode: string, onboardingTypeId: PublisherOnboardingEmailType, isDelivery: boolean ): Observable<boolean> {
        return Observable.of( true );
    }
};

describe( 'DetailsComponent test', () => {
    let underTest: DetailsComponent;
    const countryCode = "ID";
    const onboardingType = PublisherOnboardingEmailType.Welcome;
    const mockPublisherOnboardingEmailService = new MockPublisherOnboardingEmailService();
    
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: PublisherOnboardingEmailService, useValue: mockPublisherOnboardingEmailService }
            ]
        });
    });

    beforeEach( inject( [PublisherOnboardingEmailService],
        ( publisherOnboardingEmailService: PublisherOnboardingEmailService ) => {
            underTest = new DetailsComponent( publisherOnboardingEmailService );
    }) );

    it( 'Method updateDelivery SHOULD update publisher onboarding email delivery WHEN delivery was updated successfully', () => {
        // given
        const isDelivery = true;
        const event = { target: { checked: isDelivery } };
        const isDeliveryUpdated = true;
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = onboardingType;
        spyOn( mockPublisherOnboardingEmailService, 'updateOnboardingEmailDeliveryBy' ).and.returnValue( Observable.of( isDeliveryUpdated ) );

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockPublisherOnboardingEmailService.updateOnboardingEmailDeliveryBy ).toHaveBeenCalledWith( countryCode,
            onboardingType, isDelivery );
        expect( underTest.isDeliveryUpdated ).toBe( true );
        expect( underTest.isDeliveryUpdateFailed ).toBe( false );
    });

    it( 'Method updateDelivery SHOULD set true to delivery update failed WHEN error occured', () => {
        // given
        const isDelivery = true;
        const event = { target: { checked: isDelivery } };
        underTest.selectedCountryCode = countryCode;
        underTest.selectedOnboardingType = onboardingType;
        spyOn( mockPublisherOnboardingEmailService, 'updateOnboardingEmailDeliveryBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.updateDelivery( event );

        // then
        expect( mockPublisherOnboardingEmailService.updateOnboardingEmailDeliveryBy ).toHaveBeenCalledWith( countryCode,
            onboardingType, isDelivery );
        expect( underTest.isDeliveryUpdated ).toBe( false );
        expect( underTest.isDeliveryUpdateFailed ).toBe( true );
    });
});

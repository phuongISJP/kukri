import {
    PublisherOnboardingEmailType
} from '../../constants';

export class PublisherOnboardingEmailUpdateDelivery {

    public readonly countryCode: string;
    public readonly onboardingType: PublisherOnboardingEmailType;
    public readonly deliveryEnabled: boolean;

    public constructor( countryCode: string, onboardingType: PublisherOnboardingEmailType, deliveryEnabled: boolean ) {
        this.countryCode = countryCode;
        this.onboardingType = onboardingType;
        this.deliveryEnabled = deliveryEnabled;
    }
}
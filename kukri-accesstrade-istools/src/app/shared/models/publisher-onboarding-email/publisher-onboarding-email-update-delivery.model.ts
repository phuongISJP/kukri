import {
    PublisherOnboardingEmailType
} from '../../constants';

export class PublisherOnboardingEmailUpdateDelivery {

    public countryCode: string;
    public onboardingTypeId: PublisherOnboardingEmailType;
    public isDelivery: boolean;

    public constructor( countryCode: string, onboardingTypeId: PublisherOnboardingEmailType, isDelivery: boolean ) {
        this.countryCode = countryCode;
        this.onboardingTypeId = onboardingTypeId;
        this.isDelivery = isDelivery;
    }
}
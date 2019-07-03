import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import {
    PublisherOnboardingEmailType
} from '../../constants';
import { apiParamSeparator } from '../../constants';
import { PublisherOnboardingEmail, PublisherOnboardingEmailUpdateDelivery } from '../../models';

@Injectable()
export class PublisherOnboardingEmailService {

    constructor( private apiService: ApiService ) { }

    getPublisherOnboardingEmailBy( countryCode: string, onboardingType: PublisherOnboardingEmailType ): Observable<PublisherOnboardingEmail> {
        let parameters: string[] = [
            `countryCode=${countryCode}`,
            `onboardingType=${onboardingType}`];
        return this.apiService.getData( `/v1/staff/publisher-onboarding-email?${parameters.join( apiParamSeparator )}` );
    }

    updateOnboardingEmailDeliveryBy( countryCode: string, onboardingType: PublisherOnboardingEmailType, isDeliveryEnabled: boolean ): Observable<boolean> {
        let updateDelivery: PublisherOnboardingEmailUpdateDelivery =
            new PublisherOnboardingEmailUpdateDelivery( countryCode, onboardingType, isDeliveryEnabled );
        return this.apiService.putDataAndExtractResult( '/v1/staff/publisher-onboarding-email/update/delivery', updateDelivery );
    }
}
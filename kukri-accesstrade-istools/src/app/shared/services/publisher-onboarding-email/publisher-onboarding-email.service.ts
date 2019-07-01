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

    getPublisherOnboardingEmailBy( countryCode: string, onboardingTypeId: PublisherOnboardingEmailType ): Observable<PublisherOnboardingEmail> {
        let parameters: string[] = [
            `countryCode=${countryCode}`,
            `onboardingTypeId=${onboardingTypeId}`];
        return this.apiService.getData( `/v1/staff/publisher-onboarding-email?${parameters.join( apiParamSeparator )}` );
    }

    updateOnboardingEmailDeliveryBy( countryCode: string, onboardingTypeId: PublisherOnboardingEmailType, isDelivery: boolean ): Observable<boolean> {
        let updateDelivery: PublisherOnboardingEmailUpdateDelivery =
            new PublisherOnboardingEmailUpdateDelivery( countryCode, onboardingTypeId, isDelivery );
        return this.apiService.putDataAndExtractResult( '/v1/staff/publisher-onboarding-email/update/delivery', updateDelivery );
    }
}
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { ApiService } from '../common';
import { CompanyDetails } from "../../models/about-us/company-details.model";
import { FaqDetails } from "../../models/faq/faq-details.model";
import { MinimumPaymentDetails } from "../../models/payments/minimum-payment-details.model";
import { PublisherRegistrationCampaignDetails } from "../../models/sign-up/publisher-registration-campaign-details.model";

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) { }

    getActiveCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries/active' );
    }

    getCompanyDetails(): Observable<CompanyDetails> {
        return this.apiService.getData( '/v1/countries/company' );
    }

    getCurrency(): Observable<string> {
        return this.apiService.getPlainText( '/v1/countries/currency' );
    }

    getFaqDetails(): Observable<FaqDetails> {
        return this.apiService.getData( '/v1/countries/faq-details' );
    }

    getMinimumPaymentDetails(): Observable<MinimumPaymentDetails> {
        return this.apiService.getData( '/v1/countries/minimum-payment-details' );
    }
    
    isLegacyPublisherIdentificationDataEnabled(): Observable<boolean> {
        return this.apiService.getData('/v1/countries/is-legacy-publisher-identification-data-enabled');
    }

    getZoneId(): Observable<String> {
        return this.apiService.getPlainText( '/v1/countries/zone-id' );
    }

    getPublisherCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/country/country-code' );
    }

    getPublisherRegistrationCampaignDetails( countryCode: string ): Observable<PublisherRegistrationCampaignDetails> {
        return this.apiService.getDataAndExtractDataWithoutJwt( `/countries/publisher-registration-campaign-details?countryCode=${countryCode}` );
    }
}
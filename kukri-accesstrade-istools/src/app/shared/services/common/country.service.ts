import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../../models';
import { PendingForMerchantPaymentConfiguration  } from '../../models/campaign-closure/pending-for-merchant-payment-configurations.model';
import { MerchantPaymentApprovedEnableConfiguration } from '../../models/campaign-closure/merchant-payment-approved-ennable-configurations.model';
import { ApiService } from "./api.service";

@Injectable()
export class CountryService {
    constructor( private apiService: ApiService ) {
    }

    getCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries' );
    }

    getStaffCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/staff/country/country-code' );
    }

    getActiveCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries/active' );
    }

    getPermittedCountries(): Observable<Country[]> {
        return this.apiService.getData( '/v1/countries/permitted' );
    }

    getGlobalCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/staff/country/global-country-code' );
    }

    getCurrency(countryCode: string): Observable<string> {
        return this.apiService.getPlainText( `/v1/countries/currency/${countryCode}` );
    }

    getPendingForMerchantPayment(): Observable<PendingForMerchantPaymentConfiguration[]> {
        return this.apiService.getData('/v1/staff/countries/find-pending-for-merchant-payment-configurations');
    }

    getMerchantPaymentApprovedEnableConfiguration(): Observable<MerchantPaymentApprovedEnableConfiguration[]> {
        return this.apiService.getData( '/v1/staff/countries/find-merchant-payment-approved-enable-configurations' );
    }
}
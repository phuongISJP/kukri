import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { Country, CountryDetail } from '../../models';
import { ApiService } from '../common';
import { CompanyDetails } from "../../models/about-us/company-details.model";
import { FaqDetails } from "../../models/faq/faq-details.model";
import { MinimumPaymentDetails } from "../../models/payments/minimum-payment-details.model";
import { localStorageName } from '../../../shared/constants';

@Injectable()
export class CountryService {
    publisherCountryCode: BehaviorSubject<string> = new BehaviorSubject<string>( '' );
    publisherCountryCode$: Observable<string> = this.publisherCountryCode.asObservable();
    constructor( private apiService: ApiService ) { }

    getCountries(): Observable<Country[]> {
        return this.apiService.getDataAndExtractDataWithoutJwt( '/countries' );
    }

    getActiveCountries(): Observable<CountryDetail[]> {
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
        return this.apiService.getData( '/v1/countries/is-legacy-publisher-identification-data-enabled' );
    }

    isSuperPointEnabled(): Observable<boolean> {
        return this.apiService.getData( '/v1/countries/is-super-point-enabled' );
    }

    isUrlAccessibleValidationEnabled(): Observable<boolean> {
        return this.apiService.getData( '/v1/countries/is-url-accessible-validation-enabled' );
    }

    isPendingFormerchantPayment(): Observable<boolean> {
        return this.apiService.getData( '/v1/countries/is-pending-for-merchant-payment' );
    }

    isMerchantPaymentApprovedEnable(): Observable<boolean> {
        return this.apiService.getData( '/v1/countries/is-merchant-payment-approved-enabled' );
    }

    getZoneId(): Observable<String> {
        let localStorageZoneId: string = localStorage.getItem( localStorageName.zoneId );
        if ( localStorageZoneId ) {
            return of( localStorageZoneId );
        }
        return this.apiService.getPlainText( '/v1/countries/zone-id' ).pipe(
                map( (zoneId: string) => {
                    localStorage.setItem( localStorageName.zoneId, zoneId );
                    return zoneId;
                } )
        );
    }

    getPublisherCountryCode(): Observable<string> {
        return this.apiService.getPlainText( '/v1/publishers/me/country/country-code' ).pipe(
            map((countryCode: string) => {
                this.publisherCountryCode.next(countryCode);
                return countryCode;
            })
        );
    }
}
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "../common";
import { RegisterConversionWithClickIdConditions, PaymentTaxMassUpdateConditions } from "../../models";

@Injectable()
export class ConversionService {
    constructor( private apiService: ApiService ) { }

    registerConversionsWithClickId( conditions: RegisterConversionWithClickIdConditions ): Observable<boolean> {
        let formData = new FormData();
        formData.append( 'campaignId', conditions.selectedCampaignId.toString() );
        formData.append( 'campaignName', conditions.selectedCampaignName );
        formData.append( 'countryCode', conditions.selectedCountryCode );
        formData.append( 'confirmationDate', conditions.selectedConfirmationDate );
        formData.append( 'file', conditions.uploadedFile );
        return this.apiService.postFormDataAndExtractResult( '/v1/staff/conversion/with-click-id', formData );
    }

    paymentTaxMassUpdate( conditions: PaymentTaxMassUpdateConditions ): Observable<boolean> {
        let formData = new FormData();
        formData.append( 'file', conditions.uploadedFile );
        return this.apiService.postFormDataAndExtractResult( '/v1/staff/payment/tax-mass/csv', formData );
    }
}

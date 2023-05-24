import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "../common";
import { RegisterConversionWithClickIdConditions, PaymentTaxMassUpdateConditions } from "../../models";
import { RegisterConversionCsvConditions } from "../../models/conversion/register-conversion-csv-conditions.model";
import { UpdateTotalPriceConditions } from "../../models/conversion/update-total-price.model";

@Injectable()
export class ConversionService {
    constructor(private apiService: ApiService) { }

    registerConversionsWithClickId(conditions: RegisterConversionWithClickIdConditions): Observable<boolean> {

        let formData = new FormData();
        formData.append('campaignId', conditions.selectedCampaignId.toString());
        formData.append('campaignName', conditions.selectedCampaignName);
        formData.append('countryCode', conditions.selectedCountryCode);
        formData.append('confirmationDate', conditions.selectedConfirmationDate);
        formData.append('file', conditions.uploadedFile);
        return this.apiService.postFormDataAndExtractResult('/v1/staff/conversion/with-click-id', formData);
    }

    updateTotalPrice(conditions: UpdateTotalPriceConditions): Observable<any> {
        let formData = new FormData();
        formData.append('file', conditions.uploadedFile);
        return this.apiService.putDataDragDrop('/v1/staff/conversion', formData);
    }

    registerConversionsCsv( conditions: RegisterConversionCsvConditions ): Observable<boolean> {
        const formData = new FormData();
        formData.append( 'confirmationDate', conditions.selectedConfirmationDate );
        formData.append( 'file', conditions.uploadedFile );
        return this.apiService.postFormDataAndExtractResult( '/v1/staff/conversion/csv', formData );
    }

    paymentTaxMassUpdate( conditions: PaymentTaxMassUpdateConditions ): Observable<any> {
        let formData = new FormData();
        formData.append( 'file', conditions.uploadedFile );
        return this.apiService.postFormDataAndExtractResult( '/v1/staff/payment/tax-mass/csv', formData );
    }

    updateRankSetting(): Observable<any> {
        return this.apiService.putDataAndGetResponseStatus( '/v1/staff/conversion/automatic-update-rank-setting/calculate', '' );
    }
}

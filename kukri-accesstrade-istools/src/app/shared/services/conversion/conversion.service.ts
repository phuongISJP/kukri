import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "../common";
import { RegisterConversionWithClickIdConditions } from "../../models";
import { UpdateTotalPriceConditions } from "../../models/conversion/update-total-price.model";

@Injectable()
export class ConversionService {
    constructor( private apiService: ApiService) { }

    registerConversionsWithClickId( conditions: RegisterConversionWithClickIdConditions ): Observable<boolean> {

        let formData = new FormData();
        formData.append( 'campaignId', conditions.selectedCampaignId.toString() );
        formData.append( 'campaignName', conditions.selectedCampaignName );
        formData.append( 'countryCode', conditions.selectedCountryCode );
        formData.append( 'confirmationDate', conditions.selectedConfirmationDate );
        formData.append( 'file', conditions.uploadedFile );
        console.log(' formData click ID', formData);
        return this.apiService.postFormDataAndExtractResult( '/v1/staff/conversion/with-click-id', formData );
    }
    updateTotalPrice( conditions: UpdateTotalPriceConditions ): Observable<any> {
        let formData = new FormData();
        formData.append( 'file', conditions.uploadedFile );
        return this.apiService.putDataDragDrop( '/v1/staff/conversion', formData );
    }
}

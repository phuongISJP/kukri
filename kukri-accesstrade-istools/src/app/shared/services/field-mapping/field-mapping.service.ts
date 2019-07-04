import { Injectable } from "@angular/core";
import { ApiService } from "../common/api.service";
import { Observable } from "rxjs/Observable";
import { CampaignConversionFieldMappings as CampaignConversionFieldMappings } from "../../models/integration/appsflyer/field-mapping-details";

@Injectable()
export class FieldMappingService {

    constructor( private apiService: ApiService ) {

    }

    public getFieldMappings( campaignId: number ): Observable<CampaignConversionFieldMappings> {
        return this.apiService.getData( `/v1/staff/campaigns/${campaignId}/field-mappings` );
    }

    public upsert( campaignId: number, mappings: CampaignConversionFieldMappings ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/staff/campaigns/field-mappings/upsert`, { campaignId, mappings } );
    }
}
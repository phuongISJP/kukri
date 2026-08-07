import { Injectable } from "@angular/core";
import { ApiService } from "../common/api.service";
import { Observable } from "rxjs";
import { CampaignConversionFieldMappings as CampaignConversionFieldMappings } from "../../models/integration/appsflyer/field-mapping-details";
import { CampaignConversionBranchCodeMapping } from "../../models/integration/appsflyer/branch-code-mapping";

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

    public getBranchCodeMapping( campaignId: number ): Observable<CampaignConversionBranchCodeMapping> {
        return this.apiService.getData( `/v1/staff/campaigns/${campaignId}/branch-code-mapping` );
    }

    public upsertBranchCodeMapping( campaignId: number, branchCodeMapping: CampaignConversionBranchCodeMapping ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/staff/campaigns/branch-code-mapping/upsert`, { campaignId, branchCodeMapping } );
    }

    public deleteBranchCodeMapping( campaignId: number ): Observable<boolean> {
        return this.apiService.deleteData( `/v1/staff/campaigns/${campaignId}/branch-code-mapping` );
    }
}

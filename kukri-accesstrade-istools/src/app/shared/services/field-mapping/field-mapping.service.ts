import { Injectable } from "@angular/core";
import { ApiService } from "../common/api.service";
import { Observable } from "rxjs/Observable";
import { FieldMappingSetting } from "../../models/integration/appsflyer/field-mapping-details";

@Injectable()
export class FieldMappingService {

    constructor( private apiService: ApiService ) {

    }

    public getFieldMappingSetting( campaignId: number ): Observable<FieldMappingSetting> {
        return this.apiService.getData( `/v1/integration/field-mapping/${campaignId}` );
    }

    public getDefaultFieldMappingSetting(): Observable<FieldMappingSetting> {
        return this.apiService.getData( `/v1/integration/field-mapping/default` );
    }
}
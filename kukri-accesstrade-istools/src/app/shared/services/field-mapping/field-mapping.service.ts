import { Injectable } from "@angular/core";
import { ApiService } from "../common/api.service";
import { Observable } from "rxjs/Observable";
import { FieldMappingSettingItem } from "../../models/integration/appsflyer/field-mapping-details";

@Injectable()
export class FieldMappingService {

    constructor( private apiService: ApiService ) {

    }

    public getFieldMappingSetting( campaignId: number ): Observable<FieldMappingSettingItem[]> {
        return this.apiService.getData( `/v1/integration/field-mapping/${campaignId}` );
    }

    public getFieldMappingSettingDefault(): Observable<FieldMappingSettingItem[]> {
        return this.apiService.getData( `/v1/integration/field-mapping/default` );
    }
}
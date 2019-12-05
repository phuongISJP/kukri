import { Injectable } from "@angular/core";
import { sitePath, siteTypesPath, nonEmptySiteTypesPath, apiParamSeparator } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";
import { Item } from '../../models';

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class SiteService {
    constructor(private apiService: ApiService){}

    /**
     * Get sites from Gurkha API
     * @returns {Observable<any>}
     */
    getSites( inputCondition: string ): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}` ];
        return this.apiService.getData( sitePath + `?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Get site types from Gurkha API
     * @returns {Observable<Item[]>}
     */
    getSiteTypes(): Observable<Item[]> {
        return this.apiService.getData( siteTypesPath );
    }

    /**
     * Get non empty site types from Gurkha API
     * @returns {Observable<Item[]>}
     */
    getNonEmptySiteTypes(): Observable<Item[]> {
        return this.apiService.getData( nonEmptySiteTypesPath );
    }
}
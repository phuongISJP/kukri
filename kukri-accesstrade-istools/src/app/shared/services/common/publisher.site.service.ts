import { Injectable } from "@angular/core";
import { sitePath, apiParamSeparator } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class PublisherSiteService {
    sitePath = sitePath;
    constructor(private apiService: ApiService){}

    /**
     * Get publisher sites from Gurkha API
     * @returns {Observable<any>}
     */
    getPublisherSites(inputCondition: string): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        return this.apiService.getData( sitePath + `?${parameters.join( apiParamSeparator )}` );
    }
}
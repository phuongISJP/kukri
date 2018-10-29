import { Injectable } from "@angular/core";
import { publisherPath, apiParamSeparator } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class PublisherAccountService {
    publisherPath = publisherPath;
    constructor(private apiService: ApiService){}

    /**
     * Get publisher accounts from Gurkha API
     * @returns {Observable<any>}
     */
    getPublisherAccounts( inputCondition: string ): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        return this.apiService.getData( publisherPath + `?${parameters.join( apiParamSeparator )}` );
    }
}
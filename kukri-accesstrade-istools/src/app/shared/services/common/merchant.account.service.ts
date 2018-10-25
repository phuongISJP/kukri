import { Injectable } from "@angular/core";
import { merchantPath, apiParamSeparator } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";

/**
 * Created by Anthony Ferreras.
 */
@Injectable()
export class MerchantAccountService {
    merchantPath = merchantPath;
    constructor(private apiService: ApiService){}

    /**
     * Get merchant accounts from Gurkha API
     * @returns {Observable<any>}
     */
    getMerchantAccounts( inputCondition: string ): Observable<any> {
        let parameters: string[] = [
            `searchKeyword=${inputCondition}`];
        return this.apiService.getData( merchantPath + `?${parameters.join( apiParamSeparator )}` );
    }
}
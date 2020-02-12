import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { Observable } from "rxjs";
/**
 * Created by Dahuin Choi.
 */
@Injectable()
export class StaffAccountService {
    constructor(private apiService: ApiService) { }

    /**
    * Get login staff email and id from Gurkha API.
    * @returns {Observable<string>}
    */
    getLoginStaffEmail(): Observable<string> {
        return this.apiService.getPlainText('/v1/staff/account/email');
    }
}
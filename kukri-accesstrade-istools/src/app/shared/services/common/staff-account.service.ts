import { ApiService } from "./api.service";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

/**
 * Created by Dahuin Choi.
 */
@Injectable()
export class StaffAccountService {
    constructor( private apiService: ApiService ) { }

    /**
    * Get login staff email from Gurkha API.
    * @returns {Observable<string>}
    */
    getEmail(): Observable<string> {
        return this.apiService.getPlainText( '/v1/staff/account/email' );
    }
}
import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { Observable } from "rxjs/Observable";

/**
 * Created by n_go
 */
@Injectable()
export class PermissionService {

    constructor( private apiService: ApiService ) {
    }

    isAllCountryDataAccessPermitted(): Observable<boolean> {
        return this.apiService.getPlainText("/v1/staff/permission/is-all-country-data-access-permitted");
    }
}
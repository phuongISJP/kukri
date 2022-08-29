import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { Observable } from "rxjs";

@Injectable()
export class PermissionService {

    constructor( private apiService: ApiService ) {
    }

    isAllCountryDataAccessPermitted(): Observable<boolean> {
        return this.apiService.getData( "/v1/staff/permission/is-all-country-data-access-permitted" );
    }

    hasPermission( permissionName: string ): Observable<any> {
        return this.apiService.getData( `/v1/staff/permission/check/${permissionName}` );
    }
    hasTaxMassUpdatePermission(): Observable<any> {
        return this.apiService.getData( `/v1/staff/permission/check/payment:payment_tax_mass_update` );
    }
}

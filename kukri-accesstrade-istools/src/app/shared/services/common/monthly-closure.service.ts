import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { Observable } from "rxjs";
import { ClosureTargetMonth } from '../../models';

/**
 * Created by Dahuin Choi.
 */
@Injectable()
export class MonthlyClosureService {
    constructor( private apiService: ApiService ) { }

    /**
    * Gets target months from Gurkha API.
    * @returns {Observable<ClosureTargetMonth[]>}
    */
    getClosedMonths(): Observable<ClosureTargetMonth[]> {
        return this.apiService.getData( '/v1/staff/monthly-closure/closed-months' );
    }
}
import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { Observable } from "rxjs";

/**
 * Created by Ngo Van Nguyen.
 */
@Injectable()
export class MonthlyClosureService {
    constructor( private apiService: ApiService ) { }

    /**
    * Finds the month before close month.
    * @returns {Observable<string>}
    */
    findTheMonthBeforeClosedMonth(): Observable<string> {
        return this.apiService.getData( '/v1/publishers/me/monthly-closing/the-month-before-closed-month' );
    }
}
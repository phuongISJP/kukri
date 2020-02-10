import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from "./api.service";

/**
 * Created by Saw YinWaiMon.
 */
@Injectable()
export class EmailService {
    constructor( private apiService: ApiService ) {
    }

    findLoginStaffEmail(): Observable<string> {
        return this.apiService.getPlainText( '/v1/staff/email' );
    } 
}
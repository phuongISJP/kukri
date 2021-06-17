import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common/api.service';

@Injectable()
export class ShorterUrlService {

    constructor( private apiService: ApiService ) { }

    findShorterUrl( originalUrl: string, campaignId: number ): Observable<string> {
        return this.apiService.getPlainText( `/v1/url/shorter?originalUrl=${originalUrl}&campaignId=${campaignId}` );
    }
}

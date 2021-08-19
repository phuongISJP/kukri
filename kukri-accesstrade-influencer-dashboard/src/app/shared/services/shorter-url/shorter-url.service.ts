import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common/api.service';

@Injectable()
export class ShorterUrlService {

    constructor( private apiService: ApiService ) { }

    findShorterUrl( originalUrl: string, campaignId: number ): Observable<string> {
        return this.apiService.getPlainText( `/v1/url/shorter?originalUrl=${this.encodeURIComponent(originalUrl)}&campaignId=${campaignId}` );
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent(str: string) {
        return encodeURIComponent(str).replace(/[- _.!~*'()]/g, c => '%' + c.charCodeAt(0).toString(16));
    }
}

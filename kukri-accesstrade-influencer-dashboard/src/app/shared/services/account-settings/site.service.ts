import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { Site } from '../../models';
import { localStorageName } from '../../constants';

@Injectable()
export class SiteService {
    constructor( private apiService: ApiService ) { }

    getSite( siteId: number ): Observable<Site> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}` );
    }

    getCurrentSiteId(): number {
        let currentSiteId: string = localStorage.getItem( localStorageName.currentSiteId );
    
        return Number(currentSiteId);
    }
}
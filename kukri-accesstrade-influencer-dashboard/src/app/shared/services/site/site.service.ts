import { Injectable, Optional } from '@angular/core';
import { Observable, of } from 'rxjs';

import { ApiService } from '../common';
import { Site } from '../../models';
import { localStorageName, socialMediaType } from '../../constants';

@Injectable()
export class SiteService {
    constructor( private apiService: ApiService ) { }

    getSite( siteId: number ): Observable<Site> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}` );
    }

    listSites(): Observable<Site[]> {
        return this.apiService.getData( '/v1/publishers/me/sites' );
    }

    getCurrentSiteId(): string {
        return localStorage.getItem( localStorageName.currentSiteId );
    }

    setCurrentSiteId( currentSiteId: number ): void {
        localStorage.setItem( localStorageName.currentSiteId, currentSiteId.toString() );
    }

    upsertSite( site: Site ): Observable<Site> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', site );
    }

    deleteSite( siteId: number ): Observable<boolean> {
        return this.apiService.deleteData( `/v1/publishers/me/sites/${siteId}` );
    }
}
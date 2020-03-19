import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService, LocalizationService } from '../common';
import { Site } from '../../models';
import { localStorageName } from '../../constants';

@Injectable()
export class SiteService {
    constructor( private apiService: ApiService, private localizationService: LocalizationService ) { }

    getSite( siteId: number ): Observable<Site> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}` );
    }
}
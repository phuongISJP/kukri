import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { publisherAgencyPath } from "../../constants/";
import { Item } from '../../models';
import { ApiService } from "./api.service";

/**
 * Created by Tetsuya Mizutani.
 */
@Injectable()
export class PublisherAgencyService {
    publisherAgencyPath = publisherAgencyPath;
    constructor( private apiService: ApiService ) {}

    /**
     * Get publisher agencies from Gurkha API.
     * @returns {Observable<Item[]>}
     */
    getPublisherAgencies(): Observable<Item[]> {
        return this.apiService.getData( publisherAgencyPath );
    }
}

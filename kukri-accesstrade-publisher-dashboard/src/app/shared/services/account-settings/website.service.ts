import { Injectable } from '@angular/core';
import { Http, Headers, RequestOptions, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map'
 
import { ApiService } from '../common';
import { Website } from '../../models';
 
@Injectable()
export class WebsiteService {
    constructor( private http: Http, private apiService: ApiService) { }
 
    getWebsites(): Observable<Website[]> {
        return this.apiService.getData('/v1/publishers/me/sites');
    }
}
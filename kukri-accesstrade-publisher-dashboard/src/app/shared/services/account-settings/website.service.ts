import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { Website, SubId, SubIdGroup } from '../../models';
 
@Injectable()
export class WebsiteService {
    constructor( private http: Http, private apiService: ApiService) { }
 
    listWebsite(): Observable<Website[]> {
        return this.apiService.getData('/v1/publishers/me/sites');
    }
    
    getWebsite(websiteId: number): Observable<Website> {
        return this.apiService.getData(`/v1/publishers/me/sites/${websiteId}`);
    }
    
    createWebsite(website: Website): Observable<any> {
        return this.apiService.postDataAndExtractData('/v1/publishers/me/sites', website);
    }
    
    updateWebsite(website: Website): Observable<boolean> {
        return this.apiService.postDataAndExtractResult('/v1/publishers/me/sites', website);
    }
    
    deleteWebsite(websiteId: number): Observable<boolean> {
        return this.apiService.deleteData(`/v1/publishers/me/sites/${websiteId}`);
    }
    
    listSubId(websiteId: number): Observable<SubIdGroup> {
        return this.apiService.getData(`/v1/publishers/me/sites/${websiteId}/subids`);
    }
    
    updateSubId(websiteId: number, subIdGroup: SubIdGroup): Observable<boolean> {
        return this.apiService.putDataAndExtractResult(`/v1/publishers/me/sites/${websiteId}/subids`, subIdGroup);
    }
    
    generateTrackingUrl(subIds: SubId[], baseTrackingUrl: string): string {
        let trackingUrl: string = baseTrackingUrl;
        
        for ( let i: number = 0; i < subIds.length; i++ ) {
            if (subIds[i].name) {
                trackingUrl = trackingUrl + `&${subIds[i].name}=${subIds[i].value ? subIds[i].value : ''}`;
            }
        }
        
        return trackingUrl
    }
}
import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { Website, SubId, SubIdGroup, Postback, PostbackParameter } from '../../models';

@Injectable()
export class WebsiteService {
    constructor( private http: Http, private apiService: ApiService ) { }

    listWebsite(): Observable<Website[]> {
        return this.apiService.getData( '/v1/publishers/me/sites' );
    }

    getWebsite( websiteId: number ): Observable<Website> {
        return this.apiService.getData( `/v1/publishers/me/sites/${websiteId}` );
    }

    createWebsite( website: Website ): Observable<Website> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', website );
    }

    updateWebsite( website: Website ): Observable<Website> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', website );
    }

    deleteWebsite( websiteId: number ): Observable<boolean> {
        return this.apiService.deleteData( `/v1/publishers/me/sites/${websiteId}` );
    }

    listSubIds( websiteId: number ): Observable<SubIdGroup> {
        return this.apiService.getData( `/v1/publishers/me/sites/${websiteId}/subids` );
    }

    updateSubIds( websiteId: number, subIdGroup: SubIdGroup ): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( `/v1/publishers/me/sites/${websiteId}/subids`, subIdGroup );
    }

    getPostback( websiteId: number ): Observable<Postback> {
        return this.apiService.getData( `/v1/publishers/me/sites/${websiteId}/postback` );
    }

    updatePostback( websiteId: number, postback: Postback ): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( `/v1/publishers/me/sites/${websiteId}/postback`, postback );
    }

    generatePostbackUrl( postbackParameters: PostbackParameter[], basePostbackUrl: string ): string {
        let postbackUrl: string = basePostbackUrl;

        for ( let i: number = 0; i < postbackParameters.length; i++ ) {
            if ( postbackParameters[i].name ) {
                postbackUrl = this.updateQueryStringParameter(postbackUrl, postbackParameters[i].name, postbackParameters[i].value);
            }
        }

        return postbackUrl;
    }

    generateTrackingUrl( subIds: SubId[], baseTrackingUrl: string ): string {
        let trackingUrl: string = baseTrackingUrl;

        for ( let i: number = 0; i < subIds.length; i++ ) {
            if ( subIds[i].name ) {
                trackingUrl = this.updateQueryStringParameter(trackingUrl, subIds[i].name, subIds[i].value);
            }
        }

        return trackingUrl;
    }

    private updateQueryStringParameter( uri: string, key: string, value: string ) {
        let regExp: RegExp = new RegExp( "([?&])" + key + "=.*?(&|$)", "i" );
        let separator: string = uri.indexOf( '?' ) !== -1 ? "&" : "?";
        if ( uri.match( regExp ) ) {
            return uri.replace( regExp, '$1' + key + "=" + value + '$2' );
        } else {
            return uri + separator + key + "=" + value;
        }
    }
}
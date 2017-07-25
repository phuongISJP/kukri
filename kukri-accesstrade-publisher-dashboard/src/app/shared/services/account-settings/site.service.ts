import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { Site, SubId, SubIdGroup, Postback, PostbackParameter, Item, ItemGroup } from '../../models';
import { localStorageName, siteCategoriesPath } from '../../constants';
import { Subscription } from "rxjs/Subscription";

@Injectable()
export class SiteService {
    constructor( private http: Http, private apiService: ApiService ) { }

    listSites(): Observable<Site[]> {
        return this.apiService.getData( '/v1/publishers/me/sites' );
    }

    getSite( siteId: number ): Observable<Site> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}` );
    }

    createSite( site: Site ): Observable<Site> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', site );
    }

    updateSite( site: Site ): Observable<Site> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', site );
    }

    deleteSite( siteId: number ): Observable<boolean> {
        return this.apiService.deleteData( `/v1/publishers/me/sites/${siteId}` );
    }
    
    getCurrentSiteId(): number {
        let currentSiteId: string = localStorage.getItem( localStorageName.currentSiteId );
    
        return Number(currentSiteId);
    }
    
    setCurrentSiteId(currentSiteId: number): void {
        localStorage.setItem( localStorageName.currentSiteId, currentSiteId.toString() );
    }

    listSubIds( siteId: number ): Observable<SubIdGroup> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/subids` );
    }

    updateSubIds( siteId: number, subIdGroup: SubIdGroup ): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( `/v1/publishers/me/sites/${siteId}/subids`, subIdGroup );
    }

    getPostback( siteId: number ): Observable<Postback> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/postback` );
    }

    updatePostback( siteId: number, postback: Postback ): Observable<boolean> {
        return this.apiService.putDataAndExtractResult( `/v1/publishers/me/sites/${siteId}/postback`, postback );
    }
    
    listPostbackConversionDataTypes(): Observable<Item[]> {
        return this.apiService.getData( `/v1/postback/conversiondata/types` );
    }

    generatePostbackUrl( postbackParameters: PostbackParameter[], basePostbackUrl: string ): string {
        let postbackUrl: string = basePostbackUrl;

        for ( let i: number = 0; i < postbackParameters.length; i++ ) {
            if ( postbackParameters[i].name && postbackParameters[i].value ) {
                postbackUrl = this.updateQueryStringParameter(postbackUrl, postbackParameters[i].name, postbackParameters[i].value);
            }
        }

        return postbackUrl;
    }

    generateTrackingUrl( subIds: SubId[], baseTrackingUrl: string ): string {
        let trackingUrl: string = baseTrackingUrl;

        for ( let i: number = 0; i < subIds.length; i++ ) {
            if ( subIds[i].name && subIds[i].value ) {
                trackingUrl = this.updateQueryStringParameter(trackingUrl, subIds[i].name, subIds[i].value);
            }
        }

        return trackingUrl;
    }

    private updateQueryStringParameter( uri: string, key: string, value: string ) {
        if ( !uri ) {
            return '';
        }
    
        let regExp: RegExp = new RegExp( "([?&])" + key + "=.*?(&|$)", "i" );
        let separator: string = uri.indexOf( '?' ) !== -1 ? "&" : "?";
        
        if ( uri.match( regExp ) ) {
            return uri.replace( regExp, '$1' + key + "=" + value + '$2' );
        } else {
            return uri + separator + key + "=" + value;
        }
    }

    /**
     * Get site categories from Gurkha API
     * @returns {Observable<any>}
     */
    getRawSiteCategories(): Observable<any> {
        return this.apiService.getData( siteCategoriesPath );
    }

    /**
     *  modify siteCategories structure that get from API to new structure that fit with multiple selector component
     * @param rawSiteCategories
     * @returns {ItemGroup[]}
     */
    modifyStructureToGetWellWithMultiSelector( rawSiteCategories: Object ): ItemGroup[] {
        let siteCategories: ItemGroup[] = [];
        for ( let siteCategoryKey in rawSiteCategories ) {
            siteCategories[ siteCategoryKey ] = new ItemGroup;
            siteCategories[ siteCategoryKey ].value = rawSiteCategories[ siteCategoryKey ][ "id" ];
            siteCategories[ siteCategoryKey ].name = rawSiteCategories[ siteCategoryKey ][ "name" ];
            siteCategories[ siteCategoryKey ].items = [];
            for ( let subCategoriesKey in rawSiteCategories[ siteCategoryKey ][ "subCategories" ] ) {
                siteCategories[ siteCategoryKey ].items[ subCategoriesKey ] = new Item;
                siteCategories[ siteCategoryKey ].items[ subCategoriesKey ].value = rawSiteCategories[ siteCategoryKey ][ "subCategories" ][ subCategoriesKey ][ "id" ];
                siteCategories[ siteCategoryKey ].items[ subCategoriesKey ].name = rawSiteCategories[ siteCategoryKey ][ "subCategories" ][ subCategoriesKey ][ "name" ];
            }
        }
        return siteCategories;
    }

}
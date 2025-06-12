import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';

import { ApiService, LocalizationService } from '../common';
import {
    Item,
    Postback,
    PostbackParameter,
    PostbackSubId,
    Site,
    SmartLinkTagKeyDetailsModel,
    SubId,
    SubIdGroup
} from '../../models';
import { localStorageName, postbackParameterTypeName } from '../../constants';
import {
    siteStatus
} from '../../../shared';

@Injectable()
export class SiteService {
    sites = new BehaviorSubject<Site[]>(null);
    currentSites = this.sites.asObservable();
    sitesIsEmpty = new BehaviorSubject<boolean>( true );
    sitesIsEmpty$ = this.sitesIsEmpty.asObservable();
    siteDetails = new BehaviorSubject<Site>(null);
    siteDetails$ = this.siteDetails.asObservable();

    constructor( private apiService: ApiService, private localizationService: LocalizationService ) { }

    listSites(): Observable<Site[]> {
        return this.apiService.getData( '/v1/publishers/me/sites' );
    }

    getSite( siteId: number ): Observable<Site> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}` );
    }

    createSite( site: Site ): Observable<Site> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', site );
    }

    upsertProperty( site: Site ): Observable<Site> {
        return this.apiService.putDataAndExtractData( '/v1/publishers/me/sites', site );
    }

    deleteSite( siteId: number ): Observable<boolean> {
        return this.apiService.deleteData( `/v1/publishers/me/sites/${siteId}` );
    }

    getCurrentSiteId(): number {
        let currentSiteId: string = localStorage.getItem(localStorageName.currentSiteId);
        if (!currentSiteId) {
            const currentSites = this.sites.getValue();
            if (currentSites && currentSites.length > 0) {
                const approvedSite = currentSites.find(site => site.status === siteStatus.approved);
                if (approvedSite) {
                    this.setCurrentSiteId(approvedSite.id);
                    currentSiteId = approvedSite.id.toString();
                }
            }
        }
        return Number(currentSiteId) || 0;
    }

    setCurrentSiteId(currentSiteId: number): void {
        localStorage.setItem( localStorageName.currentSiteId, currentSiteId.toString() );
    }

    listSubIds( siteId: number ): Observable<SubIdGroup> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/subids` );
    }

    listPostbackSubIds(): Observable<PostbackSubId> {
        return this.apiService.getData( `/v1/postback/sub-ids` );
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
                let postbackParameterValue: string = postbackParameters[i].value;
                if ( postbackParameterTypeName.fixed != postbackParameters[i].type ) {
                    postbackParameterValue = `{${this.localizationService.localize( postbackParameterValue )}}`;
                }
                postbackUrl = this.updateQueryStringParameter( postbackUrl, postbackParameters[i].name, postbackParameterValue );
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

    getSmartLinkTagKey( siteId: number ): Observable<SmartLinkTagKeyDetailsModel> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/smart-link-tag-key` )
    }

    generateSmartLinkTagKey( siteId: number ): Observable<SmartLinkTagKeyDetailsModel> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/generate-smart-link-tag-key` )
    }

    isAccessibleUrl( siteUrl: string ): Observable<boolean> {
        return this.apiService.getDataAndExtractDataWithoutJwt(`/accessible/site/url?siteUrl=${siteUrl}`);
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

    /** Stores the sites in the sites BehaviorSubject */
    setSites( sites: Site[] ): void {
        const safeSites = sites || [];
        this.sites.next( safeSites );
        this.sitesIsEmpty.next( safeSites.length == 0 );
    }
}


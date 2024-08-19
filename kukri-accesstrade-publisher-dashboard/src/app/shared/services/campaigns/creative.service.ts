import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { BehaviorSubject, Observable } from 'rxjs';

import { ApiService } from '../common';
import {
    Campaign,
    TextLink,
    SeoContent,
    BannerGroup,
    CustomCreative,
    ItemGroup,
    AcceptedUrls,
    ProductFeed,
    QuickLink, CustomCreativeData, CustomCreativeLinksSearchCondition
} from '../../models';
import { OriginalCreativeDetails } from '../../models/campaigns/creatives/original-creative-details.model';

@Injectable()
export class CreativeService {
    constructor( private http: Http, private apiService: ApiService ) { }
    selectedProductFeed: BehaviorSubject<ProductFeed> = new BehaviorSubject<ProductFeed>( null );
    selectedProductFeed$: Observable<ProductFeed> = this.selectedProductFeed.asObservable();

    setProductFeed( productFeed: ProductFeed ) {
        this.selectedProductFeed.next( productFeed );
    }

    currentPageCustomCreatives: BehaviorSubject<CustomCreativeData> = new BehaviorSubject<CustomCreativeData>( {
        totalItems: 0,
        content: [],
    } );
    currentPageCustomCreatives$: Observable<CustomCreativeData> = this.currentPageCustomCreatives.asObservable();

    listCreativeSummaries( siteId: number, campaignId: number ): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/creatives/summaries?siteId=${siteId}` );
    }

    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/text` );
    }

    listBanners( siteId: number, campaignId: number ): Observable<BannerGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/image` );
    }

    listCustomCreatives( siteId: number, campaignId: number, conditions?: CustomCreativeLinksSearchCondition ): Observable<CustomCreativeData> {
        let params = '';
        if ( conditions.page  && conditions.limit ) {
            params += `?page=${ conditions.page }&limit=${ conditions.limit }`;
        }
        if ( conditions.fromDate ) {
            params += params ? '&' : '?';
            params += `fromDate=${ conditions.fromDate }`;
        }
        if ( conditions.toDate ) {
            params += params ? '&' : '?';
            params += `toDate=${ conditions.toDate }`;
        }
        if ( conditions.keyword ) {
            params += params ? '&' : '?';
            params += `keyword=${ conditions.keyword }`;
        }
        return this.apiService.getData( `/v1/publishers/me/sites/${ siteId }/campaigns/${ campaignId }/creatives/custom` + params );
    }

    listOriginalCreatives( siteId: number, campaignId: number ): Observable<OriginalCreativeDetails[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/original` );
    }

    generateCustomCreative( siteId: number, campaignId: number, customCreative: CustomCreative ): Observable<{isStatusOk: boolean, data: CustomCreative}> {
        return this.apiService.postDataAndExtractDataWithStatus( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/custom`, customCreative );
    }
    generateCustomCreatives( siteId: number, campaignId: number, customCreative: CustomCreative ): Observable<any> {
        return this.apiService.postDataAndExtractResultWithEvent( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/multiple-custom`, customCreative );
    }

    getCustomCreativeAcceptedUrls( siteId: number, campaignId: number ): Observable<AcceptedUrls> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/custom/acceptedurls`);
    }

    listSeoContents( siteId: number, campaignId: number ): Observable<SeoContent[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/seocontents` );
    }

    requestSeoContentsApproval( siteId: number, campaignId: number[], url: string ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/seocontents`,
            {
                "url": url
            }
        );
    }

    listCreativeAvailabilities( siteId: number, campaignId: number ): Observable<Campaign> {
        return this.apiService.getData( `/v1/campaigns/${campaignId}/creatives/special/availability?siteId=${siteId}` );
    }

    getProductFeeds( siteId: number, campaignId: number ): Observable<ProductFeed[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/productfeed/urls` );
    }

    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/quicklink` );
    }

    getImageOfCreative( creativeId: number): Observable<any> {
        return this.apiService.getPlainText( `/v1/publishers/me/sites/campaigns/creatives/image?creativeId=${creativeId}` );
    }

    getCustomCreativeEnabledCampaigns( siteId: number): Observable<any> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/affiliated/custom-creative-enabled-campaigns` );
    }
}

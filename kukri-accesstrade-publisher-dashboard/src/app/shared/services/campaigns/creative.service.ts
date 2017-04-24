import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';

import { ApiService } from '../common';
import { TextLink, SeoContent, BannerGroup, ItemGroup, ProductFeed } from '../../models';

@Injectable()
export class CreativeService {
    constructor( private http: Http, private apiService: ApiService ) { }

    listCreativeSummaries( siteId: number, campaignId: number ): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/creatives/summaries?siteId=${siteId}` );
    }

    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/text` );
    }
    
    listBanners( siteId: number, campaignId: number ): Observable<BannerGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/creatives/image` );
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
    
    getProductFeedUrl( siteId: number, campaignId: number): Observable<ProductFeed> {
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/${campaignId}/productfeed/url` );
    }
}
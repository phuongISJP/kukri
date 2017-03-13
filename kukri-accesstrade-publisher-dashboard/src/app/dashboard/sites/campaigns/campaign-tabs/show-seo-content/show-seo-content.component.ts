import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService, SiteService } from '../../../../../shared/services';
import { SeoContent } from '../../../../../shared/models';

@Component( {
    templateUrl: 'show-seo-content.component.html'
})

export class ShowSeoContentComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    isRequested: boolean = false;
    campaignId: number;
    seoContentsUrl: string = '';
    copiedSeoContent: SeoContent = new SeoContent();
    seoContents: SeoContent[] = [];

    constructor( private campaignService: CampaignService, private siteService: SiteService, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.parent.params
            .flatMap( params => {
                this.campaignId = parseInt( params['campaignId'] );
                return this.campaignService.listSeoContents( this.siteService.getCurrentSiteId(), this.campaignId );
            })
            .subscribe(( seoContents: SeoContent[] ) => {
                this.seoContents = seoContents;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedSeoContent: SeoContent ) {
        this.isFailed = false;
        this.isCopied = false;
        
        if ( isCopied ) {
            this.copiedSeoContent = copiedSeoContent;
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }
    
    requestApproval() {
        this.isLoading = true;
        this.isRequested = false;
        this.isFailed = false;
        
        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [this.campaignId];

        this.campaignService.requestSeoContentsApproval(siteId, selectedCampaignIds, this.seoContentsUrl).subscribe(
            ( isRequested: boolean ) => {
                if (isRequested) {
                    this.isRequested = isRequested;
                    this.ngOnInit();
                } else {
                    this.isFailed = true; 
                    this.isLoading = false; 
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}
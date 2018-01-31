import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CreativeService, SiteService } from '../../../../../shared/services';
import { SeoContent } from '../../../../../shared/models';
import { TranslateService } from 'ng2-translate';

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
    alertSwitch: boolean = false;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.creativeService.listSeoContents( this.siteService.getCurrentSiteId(), this.campaignId )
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
        this.alertSwitch = !this.alertSwitch;
        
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
        this.alertSwitch = !this.alertSwitch;
        
        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [this.campaignId];

        this.creativeService.requestSeoContentsApproval(siteId, selectedCampaignIds, this.seoContentsUrl).subscribe(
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
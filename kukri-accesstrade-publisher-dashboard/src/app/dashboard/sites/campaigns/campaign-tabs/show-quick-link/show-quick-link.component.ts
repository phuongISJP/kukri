import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuickLink } from '../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../shared/services';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'show-quick-link.component.html'
})

export class ShowQuickLinkComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    campaignId: number;
    quickLinkUrl: string;
    alertSwitch: boolean = true;

    constructor( 
            private route: ActivatedRoute, 
            private creativeService: CreativeService, 
            private siteService: SiteService, 
            private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;
        
        this.creativeService.getQuickLink(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( quickLink: QuickLink ) => {
                this.quickLinkUrl = quickLink.affiliateLink;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }
    
    onCopy( isCopied: boolean ) {
        this.isFailed = false;
        this.isCopied = false;
        this.alertSwitch = !this.alertSwitch;

        if ( isCopied ) {
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }
}
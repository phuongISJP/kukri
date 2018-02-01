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
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    campaignId: number;
    quickLinkUrl: string;
    alertSwitch: boolean = true;

    constructor( private creativeService: CreativeService,
                 private siteService: SiteService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        
        this.creativeService.getQuickLink(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( quickLink: QuickLink ) => {
                this.quickLinkUrl = quickLink.affiliateLink;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }
    
    onCopy( isCopied: boolean ) {
        this.alertSwitch = !this.alertSwitch;

        if ( isCopied ) {
            this.showCopiedAlert();
        } else {
            this.showFailedAlert();
        }
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showCopiedAlert(){
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
}
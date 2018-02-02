import { Component } from '@angular/core';
import { CreativeService, SiteService } from '../../../../../shared/services';
import { SeoContent } from '../../../../../shared/models';

@Component( {
    templateUrl: 'show-seo-content.component.html'
})

export class ShowSeoContentComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertRequestedSwitch: boolean;
    campaignId: number;
    seoContentsUrl: string = '';
    copiedSeoContent: SeoContent = new SeoContent();
    seoContents: SeoContent[] = [];

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.creativeService.listSeoContents( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( seoContents: SeoContent[] ) => {
                this.seoContents = seoContents;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedSeoContent: SeoContent ) {
        if ( isCopied ) {
            this.copiedSeoContent = copiedSeoContent;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }
    
    requestApproval() {
        this.isLoading = true;

        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [this.campaignId];

        this.creativeService.requestSeoContentsApproval( siteId, selectedCampaignIds, this.seoContentsUrl ).subscribe(
            ( isRequested: boolean ) => {
                if ( isRequested ) {
                    this.showRequestedAlert();
                    this.ngOnInit();
                } else {
                    this.showFailedAlert();
                    this.isLoading = false;
                }
            },
            error => {
                this.showFailedAlert();
                this.isLoading = false;
            }
        );
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showCopiedFailedAlert(){
        this.alertCopiedFailedSwitch = !this.alertCopiedFailedSwitch;
    }

    private showCopiedSuccessAlert(){
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }

    private showRequestedAlert(){
        this.alertRequestedSwitch = !this.alertRequestedSwitch;
    }
}
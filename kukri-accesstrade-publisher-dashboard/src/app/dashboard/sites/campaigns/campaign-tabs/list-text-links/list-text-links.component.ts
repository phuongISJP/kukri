import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService, SiteService } from '../../../../../shared/services';
import { TextLink } from '../../../../../shared/models';

@Component( {
    templateUrl: 'list-text-links.component.html',
    providers: [CampaignService]
})

export class ListTextLinksComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean;
    copiedTextLink: TextLink = new TextLink();
    campaignId: number;
    textLinks: TextLink[] = [];

    constructor( private campaignService: CampaignService, private siteService: SiteService, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.parent.params
            .flatMap( params => {
                this.campaignId = parseInt( params['campaignId'] );
                return this.campaignService.listTextLinks( this.siteService.getCurrentSiteId(), this.campaignId );
            })
            .subscribe(( textLinks: TextLink[] ) => {
                this.textLinks = textLinks;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedTextLink: TextLink ) {
        this.isFailed = false;
        this.isCopied = false;
        
        if ( isCopied ) {
            this.copiedTextLink = copiedTextLink;
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }
}
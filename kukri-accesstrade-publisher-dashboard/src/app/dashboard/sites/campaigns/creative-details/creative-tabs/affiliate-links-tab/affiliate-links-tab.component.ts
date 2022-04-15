import {
    Component,
    Input,
    OnInit,
    ViewEncapsulation
} from '@angular/core';
import { Banner, CreativeLinks, CustomCreative, QuickLink } from '../../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../../shared/services';

@Component({
    selector: 'app-creative-affiliate-links-tab',
    templateUrl: './affiliate-links-tab.component.html',
    styleUrls: [ './affiliate-links-tab.component.css' ],
    encapsulation: ViewEncapsulation.None
})
export class AffiliateLinksTabComponent implements OnInit {

    @Input() creative: Banner;
    @Input() campaignId: number;

    isLoading: boolean = false;
    isFailed: boolean = false;
    creativeBoxWidth: number;
    // creativeLinks: CreativeLinks;
    creativeLinks: CustomCreative = new CustomCreative();

    
    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
console.log('AffiliateLinksTabComponent');
console.log(this.creative);
console.log(this.campaignId);
        this.isLoading = true;
console.log(document.getElementById( 'creative-links-block' ));
console.log('getQuickLink');
        this.creativeService.getQuickLink( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe( ( quickLink: QuickLink ) => {
console.log('QuickLink is ');
console.log(quickLink.affiliateLink);
                // this.createCreativeLinks( this.creative, quickLink.affiliateLink );
                this.createCustomCreative( this.creative, quickLink.affiliateLink );
console.log(this.creativeLinks);
                // this.creativeBoxWidth = document.getElementById( 'creative-links' ).clientWidth - 16;
                this.creativeBoxWidth = 800;
console.log(this.creativeBoxWidth);
                // this.creativeBoxWidth = document.getElementById( 'creative-links' ).clientWidth - 16;
                this.isLoading = false;
console.log('After getting QuickLink');
            }, error => {
console.log('Error!');
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    createCustomCreative( creative: Banner, quickLinkUrl: string ) {
        this.creativeLinks = new CustomCreative();
        // this.creativeLinks.affiliateLink = quickLinkUrl ? quickLinkUrl : creative.affiliateLink;
        this.creativeLinks.affiliateLink = quickLinkUrl;
        // this.customCreative.textLink
        this.creativeLinks.imageLink = creative.imageLink;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
console.log('createCreativeLinks end');
    }
/*
    createCreativeLinks( creative: Banner, quickLinkUrl: string ) {
        this.creativeLinks = new CreativeLinks();
        // this.creativeLinks.title = selectedBannerGroup.name;
        this.creativeLinks.imageLink = creative.imageLink;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
console.log('quickLinkUrl');
console.log(quickLinkUrl);
        this.creativeLinks.affiliateLink = quickLinkUrl;
        // this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
console.log('createCreativeLinks end');
    }
*/
}

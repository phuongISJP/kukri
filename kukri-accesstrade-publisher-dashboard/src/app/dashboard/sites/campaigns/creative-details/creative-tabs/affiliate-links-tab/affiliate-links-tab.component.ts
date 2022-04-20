import {
    Component,
    Input,
    OnInit,
    ViewEncapsulation
} from '@angular/core';
import { CreativeLinks, CustomCreative, QuickLink } from '../../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../../shared/services';

@Component({
    selector: 'app-creative-affiliate-links-tab',
    templateUrl: './affiliate-links-tab.component.html',
    styleUrls: [ './affiliate-links-tab.component.css' ],
    encapsulation: ViewEncapsulation.None
})
export class AffiliateLinksTabComponent implements OnInit {

    @Input() creative: CreativeLinks;
    @Input() campaignId: number;

    isLoading: boolean = false;
    isFailed: boolean = false;
    creativeBoxWidth: number;
    creativeLinks: CustomCreative;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.creativeService.getQuickLink( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe( ( quickLink: QuickLink ) => {
                this.createCustomCreative( this.creative, quickLink.affiliateLink );
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    createCustomCreative( creative: CreativeLinks, quickLinkUrl: string ) {
        this.creativeLinks = new CustomCreative();
        this.creativeLinks.affiliateLink = quickLinkUrl ? quickLinkUrl : creative.affiliateLink;
        this.creativeLinks.imageLink = creative.imageLink;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
    }
}

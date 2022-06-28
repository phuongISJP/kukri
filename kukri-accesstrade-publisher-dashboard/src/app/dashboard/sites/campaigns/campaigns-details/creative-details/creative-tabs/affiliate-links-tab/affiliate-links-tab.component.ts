import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import {
    Banner,
    CustomCreative
} from '../../../../../../../shared/models';

@Component({
    selector: 'app-creative-affiliate-links-tab',
    templateUrl: './affiliate-links-tab.component.html',
    styleUrls: [ './affiliate-links-tab.component.css' ],
    encapsulation: ViewEncapsulation.None
})
export class AffiliateLinksTabComponent implements OnInit {
    creative: Banner = null;

    @Input( 'creative' )
    set setCreative( creative: Banner ) {
        this.creative = creative;
        console.log("affiliate-links-tab.component", this.creative);
        this.createCustomCreative(this.creative);
    }

    creativeBoxWidth: number;
    creativeLinks: CustomCreative;

    constructor() { }

    ngOnInit() {
        //this.createCustomCreative( this.creative );
    }

    createCustomCreative( creative: Banner ) {
        this.creativeLinks = new CustomCreative();
        this.creativeLinks.affiliateLink = creative.affiliateLink;
        this.creativeLinks.imageLink = creative.imageLink;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
    }
}

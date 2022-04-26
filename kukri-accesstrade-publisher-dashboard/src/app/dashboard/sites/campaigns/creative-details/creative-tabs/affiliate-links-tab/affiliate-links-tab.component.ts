import {
    Component,
    Input,
    OnChanges,
    OnInit,
    SimpleChanges,
    ViewEncapsulation
} from '@angular/core';
import { Banner, CustomCreative } from '../../../../../../shared/models';

@Component({
    selector: 'app-creative-affiliate-links-tab',
    templateUrl: './affiliate-links-tab.component.html',
    styleUrls: [ './affiliate-links-tab.component.css' ],
    encapsulation: ViewEncapsulation.None
})
export class AffiliateLinksTabComponent implements OnInit, OnChanges {

    @Input() creative: Banner;

    creativeBoxWidth: number;
    creativeLinks: CustomCreative = new CustomCreative();

    constructor() { }

    ngOnInit() {
        this.createCustomCreative( this.creative );
    }

    ngOnChanges( changes: SimpleChanges ) {
        if( changes.creative ) {
            this.createCustomCreative( changes.creative.currentValue );
        }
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

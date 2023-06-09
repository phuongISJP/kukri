import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { CreativeLinks, CustomCreative, SubId } from '../../../../../../../shared/models';
import { localStorageName, LocalStorageService } from "../../../../../../../shared";

@Component({
    selector: 'app-creative-affiliate-links-tab',
    templateUrl: './affiliate-links-tab.component.html',
    styleUrls: [ './affiliate-links-tab.component.css' ]
})
export class AffiliateLinksTabComponent implements OnInit, OnChanges {
    @Input() creative: CreativeLinks;

    creativeBoxWidth: number;
    creativeLinks: CustomCreative;
    subIds: SubId[];
    QUICK_LINKS: string = 'Quick Link';

    constructor(
        private localStorageService: LocalStorageService,
    ) { }

    ngOnInit() {
        this.createCustomCreative( this.creative );
        this.subIds = JSON.parse(this.localStorageService.getStringItem(localStorageName.subIds));
    }

    ngOnChanges() {
        this.createCustomCreative( this.creative )
    }

    createCustomCreative( creative: CreativeLinks ) {
        this.creativeLinks = new CustomCreative();
        this.creativeLinks.affiliateLink = creative.affiliateLink;
        this.creativeLinks.imageLink = creative.imageLink;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
    }
}

import { Component, Input, OnInit } from '@angular/core';
import {
    CreativeLinks,
    creativeType,
    CustomCreative,
    ItemGroup
} from '../../../../../../shared';

@Component( {
    selector: 'app-creative-tabs',
    templateUrl: './creative-tabs.component.html',
    styleUrls: ['./creative-tabs.component.css']
} )
export class CreativeTabsComponent implements OnInit {
    creativeLinks: CreativeLinks;
    @Input( 'creative' )
    set setCreativeLinks( creativeLinks: CreativeLinks ) {
        this.creativeLinks = creativeLinks;
        this.ngOnInit();
    }
    @Input() isScrollable = true;
    @Input() campaignId: number;
    @Input() isQuickLink = false;
    @Input() isCustomCreativeAvailable = false;

    newCustomCreative: CustomCreative = new CustomCreative();

    isLoading = false;
    selectedTab = 0;

    ngOnInit() {
        if ( this.isCustomCreativeAvailable ) {
            this.newCustomCreative.landingUrl = this.creativeLinks.landingUrl;
            if ( this.creativeLinks.creativeType == creativeType.image ) {
                this.newCustomCreative.imageUrl = this.creativeLinks.imageUrl;
            } else if ( this.creativeLinks.creativeType == creativeType.text ) {
                this.newCustomCreative.anchorText = this.creativeLinks.title;
            }
        } else {
            this.newCustomCreative.selectedOriginalCreative = new ItemGroup( this.creativeLinks.title, this.creativeLinks.landingUrl );
        }
        this.newCustomCreative.isQuickLink = this.isQuickLink;
    }
}

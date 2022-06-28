import { Component, Input, ViewEncapsulation } from '@angular/core';
import {
    Banner,
    CreativeLinks,
    CustomCreative,
    ItemGroup
} from '../../../../../../shared/models';
import { creativeType } from '../../../../../../shared/constants';

@Component( {
    selector: 'app-creative-tabs',
    templateUrl: './creative-tabs.component.html',
    styleUrls: ['./creative-tabs.component.css'],
    encapsulation: ViewEncapsulation.None
} )
export class CreativeTabsComponent {

    @Input() creative: Banner;

    creativeLinks: CreativeLinks;
    @Input( 'creativeLinks' )
    set setCreativeLinks( creativeLinks: CreativeLinks ) {
        this.creativeLinks = creativeLinks;
        console.log(this.creativeLinks);
        this.ngOnInit()
    }

    @Input() campaignId: number;
    @Input() isQuickLink: boolean = false;
    @Input() isCustomCreativeAvailable: boolean = false;

    newCustomCreative: CustomCreative = new CustomCreative();

    isLoading: boolean = false;

    constructor() {
    }

    ngOnInit() {
        if ( this.isCustomCreativeAvailable ) {
            this.newCustomCreative.landingUrl = this.creativeLinks.landingUrl;
            if ( this.creativeLinks.creativeType == creativeType.image ) {
                this.newCustomCreative.imageUrl = this.creativeLinks.imageUrl;
            } else if ( this.creativeLinks.creativeType == creativeType.text ) {
                this.newCustomCreative.anchorText = this.creativeLinks.title;
            }
        }
        else {
            this.newCustomCreative.selectedOriginalCreative = new ItemGroup( this.creativeLinks.title, this.creativeLinks.landingUrl );
        }
        this.newCustomCreative.isQuickLink = this.isQuickLink;
    }
}

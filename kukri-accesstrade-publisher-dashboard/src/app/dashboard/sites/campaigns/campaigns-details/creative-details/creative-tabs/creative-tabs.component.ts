import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CreativeLinks, CustomCreative, Item, ItemGroup } from '../../../../../../shared/models';
import { creativeType } from '../../../../../../shared/constants';

@Component({
  selector: 'app-creative-tabs',
  templateUrl: './creative-tabs.component.html',
  styleUrls: ['./creative-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CreativeTabsComponent {

    @Input() creative: CreativeLinks;
    @Input() campaignId: number;
    @Input() isQuickLink: boolean = false;
    @Input() isCustomCreativeAvailable: boolean= false;

    newCustomCreative: CustomCreative = new CustomCreative();

    isLoading : boolean = false;
    constructor() { }

    ngOnInit() {
        if(this.isCustomCreativeAvailable){
            this.newCustomCreative.landingUrl = this.creative.landingUrl;
            if ( this.creative.creativeType == creativeType.image ) {
                this.newCustomCreative.imageUrl = this.creative.imageUrl;
            } else if ( this.creative.creativeType == creativeType.text ) {
                this.newCustomCreative.anchorText = this.creative.title;
            }
        }
        else{
            this.newCustomCreative.selectedOriginalCreative = new ItemGroup( this.creative.title, this.creative.landingUrl );
        }
        this.newCustomCreative.isQuickLink = this.isQuickLink;
    }

    changeTab(): void {
    }
}

import { Component, Input, OnInit, ViewEncapsulation, Output, EventEmitter} from '@angular/core';
import { Banner, BannerGroup, Campaign, ShowCreative } from '../../../../../../shared/models';
import { CreativeService, SiteService} from '../../../../../../shared/services';
import { creativeType } from '../../../../../../shared/constants';

@Component({
    selector: 'app-creatives-tab',
    templateUrl: './creatives-tab.component.html',
    styleUrls: ['./creatives-tab.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class CreativesTabComponent implements OnInit {

    @Input() campaign: Campaign;
    @Output() showCreativeDetails = new EventEmitter();
    @Input() isCustomCreativeAvailable: boolean= false;

    isLoading: boolean = false;
    isFailed: boolean = false;
    creativeGroups: BannerGroup[];
    selectedCreatives: Banner[];
    creativeGroupSizes: string[] = [];
    creativeTypeImage: number = creativeType.image;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService
    ) { }

    ngOnInit() {
        this.isLoading = true;
        this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaign.id ).subscribe(
            ( creativeGroups: BannerGroup[] ) => {
                this.isLoading = false;
                this.creativeGroups = creativeGroups;
                this.selectedCreatives = this.creativeGroups.map(
                    creativeGroup =>
                        creativeGroup.creatives.find(c => c.imageUrl === creativeGroup.imageUrl )
                            || creativeGroup.creatives[0]
                );
                this.getCreativeGroupSizes( this.creativeGroups );
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    getCreativeGroupSizes( creativeGroups: BannerGroup[] ) {
        creativeGroups.forEach(
            creativeGroup => {
                const creativeSizes: string[] =
                    creativeGroup.creatives.map( creative =>
                        creative.width + ' x ' + creative.height );
                this.creativeGroupSizes.push( creativeSizes.join( ' · ' ) );
            }
        );
    }

    showDetails( creativeType: number, creative: any ) {
        this.showCreativeDetails.emit( new ShowCreative( this.campaign.id, this.campaign.campaignStatus, creativeType, creative, this.isCustomCreativeAvailable, false ) );
    }
}

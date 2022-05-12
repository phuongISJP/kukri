import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { Banner, BannerGroup, Campaign } from '../../../../../../shared/models';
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
    @Input() campaignStatus: string;

    isLoading: boolean = false;
    creativeGroups: BannerGroup[];
    selectedCreatives: Banner[];
    creativeGroupSizesForPc: string[] = [];
    creativeGroupSizesForMobile: string[] = [];
    creativeImageSizeMaxLengthForMobileDisplay: number = 1;
    creativeImageSizeMaxLengthForPcDisplay: number = 10;
    creativeTypeImage: number = creativeType.image;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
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
                this.isLoading = false;
            } );
    }

    getCreativeGroupSizes( creativeGroups: BannerGroup[] ) {
        creativeGroups.forEach(
            creativeGroup => {
                const creativeSizes: string[] =
                    creativeGroup.creatives.map( creative =>
                        creative.width + ' x ' + creative.height );
                this.creativeGroupSizesForPc.push( this.getCreativeSize( creativeSizes, this.creativeImageSizeMaxLengthForPcDisplay ) );
                this.creativeGroupSizesForMobile.push( this.getCreativeSize( creativeSizes, this.creativeImageSizeMaxLengthForMobileDisplay ) );
            }
        );
    }

    getCreativeSize( creativeSizes: string[], maxIndex: number ): string {
        let creativeSize: string = '';
        const sizes: string[] = creativeSizes.filter( (size, index) => index < maxIndex );
        for ( let i = 0; i < sizes.length; i++ ) {
            creativeSize += sizes[i];
            if ( (i + 1) < sizes.length ) {
                creativeSize += " · ";
            }
        }
        return creativeSize;
    }
}

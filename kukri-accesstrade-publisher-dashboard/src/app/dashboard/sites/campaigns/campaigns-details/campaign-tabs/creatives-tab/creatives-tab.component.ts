import { Component, Input, OnInit } from '@angular/core';
import { Banner, BannerGroup, Campaign } from '../../../../../../shared/models';
import { CreativeService, SiteService} from '../../../../../../shared/services';
import { creativeType } from '../../../../../../shared/constants';

@Component({
  selector: 'app-creatives-tab',
  templateUrl: './creatives-tab.component.html',
  styleUrls: ['./creatives-tab.component.css']
})
export class CreativesTabComponent implements OnInit {

    @Input() campaign: Campaign;
    @Input() campaignStatus: string;

    isLoading: boolean = false;
    creativeGroups: BannerGroup[];
    selectedCreatives: Banner[];
    creativeGroupSizes: string[] = [];
    creativeGroupSizesForPc: string[] = [];
    creativeGroupSizesForMobile: string[] = [];
    creativeImageSizeMaxLengthForMobileDisplay: number = 1;
    creativeImageSizeMaxLengthForPcDisplay: number = 5;
    creativeTypeImage: number = creativeType.image;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
    ) { }

    ngOnInit() {
        this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaign.id ).subscribe(
            ( creativeGroups: BannerGroup[] ) => {
                this.creativeGroups = creativeGroups;
                this.selectedCreatives = this.creativeGroups.map(
                    creativeGroup =>
                        creativeGroup.creatives.find(c => c.imageUrl === creativeGroup.imageUrl )
                            || creativeGroup.creatives[0]
                );
                this.getCreativeGroupSizes( this.creativeGroups );
                this.isLoading = false;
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
            creativeSize += sizes[i]
            if ( (i + 1) < sizes.length ) {
                creativeSize += " · ";
            }
        }
        if ( maxIndex < creativeSizes.length ) {
            creativeSize += " ..."
        }
        return creativeSize;
    }
}

import { Component, Input } from '@angular/core';
import { Campaign, Item, ItemGroup, Reward, BrandBidding } from '../../../../../../shared/models';
import { affiliationStatus, rewardType } from '../../../../../../shared/constants';
import { CampaignService, SiteService } from '../../../../../../shared/services';
import { campaignStatus } from "../../../../../../shared/constants";

@Component({
  selector: 'app-details-tab',
  templateUrl: './details-tab.component.html',
  styleUrls: ['./details-tab.component.css']
})
export class DetailsTabComponent {

    @Input() campaign: Campaign;
    @Input() campaignStatus: String;

    noImagePath = 'assets/images/no-image.png';
    isAffiliated = false;
    quickLinkUrl: string;
    
    currencyCode ='IDR';

    trafficRestrictions = [];
    targetDevices =[new Item( 'Desktop', 'APPROVED' ), new Item( 'Android', 'APPROVED' ),new Item( 'Iphone', 'APPROVED' ), new Item( 'Ipad', 'REJECTED' ),new Item( 'PC', 'REJECTED' )];

    isBrandBiddingDetectionEnabled = true;
    brandBiddingDetection = new Item( 'Brand Bidding', 'REJECTED' );

    isCampaignTerminated = false;
    subCategories = [new Item( 'Sports / Gadgets / Fashion', 1 )];
    subRewards = ['Sports(~2%)','Gadget(0.5%)', 'Fashion(2%)', 'Fashion1(2%)','Sports1(~2%)','Gadget1(0.5%)'];

    isLoading: boolean = false;
    isFailed: boolean = false;
    isShowBrandBiddingDetection: boolean = false;

    constructor(
        private campaignService: CampaignService
        , private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        console.log(this.campaign.selfConversion);
        this.updateTrafficRestriction();
        if ( this.campaign.campaignStatus !== campaignStatus.terminated ) {
            this.campaignService.getBrandBiddingKeyordsBy( this.campaign.id )
                .subscribe(( brandBidding: BrandBidding ) => {
                    this.isShowBrandBiddingDetection = true;
                    this.isLoading = false;
                }, error => {
                    this.isLoading = false;
                    this.isFailed = true;
                });
        }

    }
    
    updateTrafficRestriction(){
        if ( this.campaign.selfConversion === 'ALLOWED' ) {
            this.trafficRestrictions.push( new Item( 'Self Conversion', 'APPROVED' ) )
        }
        else {
            this.trafficRestrictions.push( new Item( 'Self Conversion', 'REJECTED' ) )
        }
        
        if ( this.campaign.pointBack === true ) {
            this.trafficRestrictions.push( new Item( 'Incentive Traffic', 'APPROVED' ) )
        }
        else {
            this.trafficRestrictions.push( new Item( 'Incentive Traffic', 'REJECTED' ) )
        }
    }
}

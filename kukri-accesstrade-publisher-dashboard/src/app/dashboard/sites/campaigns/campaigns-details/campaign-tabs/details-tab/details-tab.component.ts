import { Component, Input } from '@angular/core';
import { Campaign, Item, ItemGroup, Reward } from '../../../../../../shared/models';
import { affiliationStatus, rewardType } from '../../../../../../shared/constants';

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
    conversionWindow = '7 days after the affiliate link is clicked';
    validationTerm = '10 days after the action';
    requiredAction = 'Visitors/visitors must click on the banner and make a purchase at the web publisher as a condition for getting a reward.';
    rejectCondition=`Please note that commissions will not be awarded on orders that you originally referred but was completed using codes from our Rewards program. These are codes that start with three letters followed by three or four numbers. It's important to ensure that you do not include any codes from our Rewards program on your site and to make it clear to your users to use only the available offers on your site.`;

    trafficRestrictions = [new Item( 'Self Conversion', 'APPROVED' ), new Item( 'Incentive Traffic', 'APPROVED' )];
    targetDevices =[new Item( 'Desktop', 'APPROVED' ), new Item( 'Android', 'APPROVED' ),new Item( 'Iphone', 'APPROVED' ), new Item( 'Ipad', 'REJECTED' ),new Item( 'PC', 'REJECTED' )];
    targetCountries =[ 'Thailand', 'Singapore', 'Malaysia', 'Indonesia','Vietnam', 'Japan'];

    isBrandBiddingDetectionEnabled = true;
    brandBiddingDetection = new Item( 'Brand Bidding', 'REJECTED' );

    isCampaignTerminated = false;
    subCategories = [new Item( 'Sports / Gadgets / Fashion', 1 )];
    subRewards = ['Sports(~2%)','Gadget(0.5%)', 'Fashion(2%)', 'Fashion1(2%)','Sports1(~2%)','Gadget1(0.5%)'];
    constructor() { }

    ngOnInit() {
    }
}

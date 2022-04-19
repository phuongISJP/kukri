import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Item, ItemGroup, Reward } from 'src/app';
import { Campaign } from '../../../../shared/models';
import { affiliationStatus, campaignTabName, rewardType } from '../../../../shared/constants';
import { CampaignService, SiteService } from '../../../../shared/services';

@Component({
  selector: 'app-campaigns-details',
  templateUrl: './campaigns-details.component.html',
  styleUrls: ['./campaigns-details.component.css']
})
export class CampaignsDetailsComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;
    campaign: Campaign ;
    noImagePath = 'assets/images/no-image.png';
    quickLinkUrl: string;
    affiliationStatuses: any = affiliationStatus;
    datePipeDateFormat: string = 'MMM DD';
    originTab: string = '';
    campaignId: number;
    campaignTab: string = '';
    isDisplayCampaignDetails = true;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected siteService: SiteService ) { }

    ngOnInit() {

        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.campaignId = params['id'];
            this.originTab = params['tab'];
            if ( this.campaignId ) {
                this.campaignService.getCampaignDetails( this.siteService.getCurrentSiteId(), this.campaignId )
                    .subscribe(( campaign: Campaign ) => {
                        this.campaign = campaign;
                        this.isLoading = false;
                    }, error => {
                        this.updateDefaultCampaignDetails();
                        this.isFailed = true;
                        this.isLoading = false;
                    });
            }
        });
    }

    updateDefaultCampaignDetails() {
        this.campaign = new Campaign( 10, 'Time to plan your blissful end-of-year retreat! 🌴 Check out our special hotel and resort deals' );
        this.campaign.imageUrl = 'https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/d34ab169b70c9dcd35e62896010cd9ff/logo_20211013075302.png';
        this.campaign.categories = [new Item( 'Travel & Leisure', 1 )];
        this.campaign.affiliatedDate = new Date( '2018-01-01' );
        this.campaign.appliedDate = new Date( '2018-02-09' );
        this.campaign.rejectedDate = new Date( '2018-06-06' );
        this.campaign.startDate = new Date( '2018-06-06' );
        this.campaign.endDate = new Date( '2018-06-06' );
        this.campaign.type = "CPC";
        this.campaign.categories = [new Item( 'E-commece', 1 )];
        this.campaign.url = 'https://www.interspace.ne.jp/';
        this.quickLinkUrl = 'https://st-tracker-id.asean-accesstrade.net/00690d000001?test=&test2=';
        this.campaign.displayDescription = this.getCampaignDescription();
        this.campaign.defaultRewards = [new Reward( 'id', 'Sales', 2, null, rewardType.cpaSales, 'customerType', 'Existing', false )]
        this.campaign.currency = 'IDR;'
        this.campaign.affiliationStatus = affiliationStatus.approved;
        this.updateTab();

        this.route.params.subscribe( params => {
            let campaignId: number = parseInt(params['id']);
            this.campaign.id = campaignId;
        });
    }
 
    getCampaignDescription() {
        return `Airasia Food is now in Thailand too. Enjoy FREE MEALS+ FREE DELIVERY at Airasia Food Thailand. FREE X2 when ordering airasia food


🌈 x1 : Up to 50% off on food orders 
🌈 x2 : Up to THB 100 on-top discount 
👉🏻 Enjoy THB 50 on-top discount (min. spend THB 200). Use code EAT50 
👉🏻 Enjoy THB 100 on-top discount (min. spend THB 400). Use code EAT100 

What's more? Free delivery on all orders within a radius of 6 km. (No code needed. No min. spend) 

🛵 ⏰ From 17 -30 Sep 2021 only! Don't miss out!

Order now, tasty food is waiting for you! *T&Cs apply

Airasia food is now available in Din Daeng, Chatuchak, Ladprao, Huai Khwang, Ratchathawi, Phaya Thai, Watthana and will expand to all BKK areas soon

Commission Rate : 6.3% Required action: purchase & payment completed. Reject condition: Incomplete payment. Order canceled, returned or refunded 

 *Brand bidding is prohibited. 
**Incentive traffic is accepted 
***Since Airasia is a global campaign, the amount shown in the system depends on the exchange rate of referred currency at the occurred date of transaction.`;
    }

    onCopyLink() {
    }

    share( affiliateLink: string ) {
    }

    updateTab() {
        this.route.params.subscribe( params => {
            this.originTab = params['tab'];
            console.log(this.originTab);
            if ( this.originTab == campaignTabName.recommended || this.originTab == campaignTabName.available || this.originTab == campaignTabName.terminated ) {
                this.campaign.affiliationStatus = affiliationStatus.unaffiliated;
            }
            if ( this.originTab == campaignTabName.affiliated ) {
                this.campaign.affiliationStatus = affiliationStatus.approved;
            }
            if ( this.originTab == campaignTabName.applied ) {
                this.campaign.affiliationStatus = affiliationStatus.applying;
            }

            if ( this.originTab == campaignTabName.terminated ) {
                this.campaign.affiliationStatus = affiliationStatus.rejected;
            }
      });
  }
}

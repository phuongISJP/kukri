import {
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService,
    SelectedCampaign
} from '../../../../shared';
import {
    TutorialContainingPageBaseComponent
} from '../../../tutorial-containing-page-base';

export class CampaignSearchBaseComponent extends TutorialContainingPageBaseComponent {
    currencyCode: string;
    noImagePath = 'assets/images/no-image.png';

    constructor( protected campaignTabService: CampaignTabService,
                 protected localStorageService: LocalStorageService,
                 protected publisherAccountService: PublisherAccountService ) {
        super( localStorageService );
    }

    showCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false, isCjAffiliateCampaign: boolean = false ): void {
        const selectedCampaign = new SelectedCampaign( id, name, tab, isAffiliated, isCjAffiliateCampaign );
        this.campaignTabService.selectCampaign( selectedCampaign );
    }

    setCurrency(): void {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }
}

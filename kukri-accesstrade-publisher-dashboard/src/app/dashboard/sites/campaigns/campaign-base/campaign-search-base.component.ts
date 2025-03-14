import {
    CampaignTabService,
    LocalStorageService,
    SelectedCampaign
} from '../../../../shared';
import {
    TutorialContainingPageBaseComponent
} from '../../../tutorial-containing-page-base';

export class CampaignSearchBaseComponent extends TutorialContainingPageBaseComponent {
    currencyCode: string;
    noImagePath = 'assets/images/no-image.png';

    constructor( protected campaignTabService: CampaignTabService,
                 protected localStorageService: LocalStorageService ) {
        super( localStorageService );
    }

    showCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false, isCjAffiliateCampaign: boolean = false ): void {
        const selectedCampaign = new SelectedCampaign( id, name, tab, isAffiliated, isCjAffiliateCampaign );
        this.campaignTabService.selectCampaign( selectedCampaign );
    }
}

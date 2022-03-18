import {
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService
} from '../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../tutorial-containing-page-base/tutorial-containing-page-base.component";

export class CampaignSearchBaseComponent extends TutorialContainingPageBaseComponent {
    currencyCode: string;
    noImagePath = 'assets/images/no-image.png';

    constructor( protected campaignTabService: CampaignTabService, 
            protected localStorageService: LocalStorageService,
            protected publisherAccountService: PublisherAccountService ) {
        super(localStorageService);
    }

    ngOnInit() { alert("CampaignSearchBaseComponent"); };

    showCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false, isCjAffiliateCampaign: boolean = false ): void {
        this.campaignTabService.selectCampaign( id, name, tab, isAffiliated, isCjAffiliateCampaign );
    }

    setCurrency(): void {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }
}
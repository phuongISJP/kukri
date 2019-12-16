import {
    CampaignTabService,
    CountryService,
    LocalStorageService
} from '../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../tutorial-containing-page-base/tutorial-containing-page-base.component";

export class CampaignSearchBaseComponent extends TutorialContainingPageBaseComponent {
    currencyCode: string;
    noImagePath = 'assets/images/no-image.png';

    constructor( protected campaignTabService: CampaignTabService, 
            protected countryService: CountryService , 
            protected localStorageService: LocalStorageService) {
        super(localStorageService);
    }

    ngOnInit() { };

    showCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false ): void {
        this.campaignTabService.selectCampaign( id, name, tab, isAffiliated );
    }

    setCurrency(): void {
        this.countryService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }
}
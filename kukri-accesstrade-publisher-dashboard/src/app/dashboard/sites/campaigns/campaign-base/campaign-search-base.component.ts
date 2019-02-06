import {
    CampaignTabService,
    CountryService
} from '../../../../shared/services';

export class CampaignSearchBaseComponent {
    currencyCode: string;

    constructor( protected campaignTabService: CampaignTabService, protected countryService: CountryService ) {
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
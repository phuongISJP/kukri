import { forkJoin } from "rxjs";
import { env } from "../../../environments/environment";
import {
    campaignElementId,
    dateMediumFormat,
    hasCampaignChildren
} from '../../shared/constants';
import {
    CampaignService,
    CountryService,
    MomentService,
    MonthlyClosureService,
    StaffAccountService
} from '../../shared/services';
import {
    Country,
    ClosureTargetMonth,
    Item
} from '../../shared/models';

export class BaseUpdateComponent {
    campaignElementId: string = campaignElementId;
    dateMediumFormat: String = dateMediumFormat;
    hasCampaignChildren: boolean = hasCampaignChildren;
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;

    campaignsForSelector: Item[] = [];
    closedMonths: ClosureTargetMonth[] = [];
    countries: Country[] = [];
    selectedCountry: Country;
    selectedCampaignNames: Item[] = [];

    conditions: any = {};
    isLoading: boolean;
    isFailed: boolean;
    lastDayOfClosedTargetMonth: string = "";
    selectedCountryCode: string = "";
    selectedCampaign: Item;
    today: string = "";

    constructor( protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected monthlyClosureService: MonthlyClosureService,
        protected staffAccountService: StaffAccountService ) {
    }

    init(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        const loadClosingMonthIndex: number = 2;
        forkJoin( [this.countryService.getCountries(), this.countryService.getStaffCountryCode(), this.monthlyClosureService.getClosedMonths()] )
            .subscribe(
                ( responseData: any[] ) => {
                    this.countries = responseData[countriesIndex];
                    this.selectedCountryCode = responseData[countryCodeIndex];
                    this.closedMonths = responseData[loadClosingMonthIndex];
                    this.setLastDayOfClosedMonthBySelectedCountry();
                    this.loadCampaigns();
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            )
    }

    setLastDayOfClosedMonth(): void {
        this.monthlyClosureService.getClosedMonths().subscribe(
            ( closedMonth: ClosureTargetMonth[] ) => {
                this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate( closedMonth[0].targetMonth );
            },
            error => {
                this.isFailed = true;
            });
    }

    setLastDayOfClosedMonthBySelectedCountry(): void {
        const closedTargetMonth = this.closedMonths.filter( entry => entry.countryCode
            === this.selectedCountryCode );
        this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate( closedTargetMonth[0].targetMonth );
    }

    loadCampaigns(): void {
        this.campaignService.getCampaigns( '' ).subscribe( campaigns => {
            this.campaignsForSelector = campaigns;
        },
            error => {
                this.isFailed = true;
            });
    }

    onCampaignChanged( selectedCampaign: Item ): void {
        if ( selectedCampaign ) {
            this.conditions.selectedCampaignId = Number( selectedCampaign.value );
            this.conditions.selectedCampaignName = selectedCampaign.name;
        } else {
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
    }

    onCountryChanged(): void {
        this.setLastDayOfClosedMonthBySelectedCountry();
    }
}
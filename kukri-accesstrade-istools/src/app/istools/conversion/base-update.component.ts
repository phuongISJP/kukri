import { forkJoin } from "rxjs";
import { env } from "../../../environments/environment";
import {
    campaignElementId,
    dateMediumFormat,
    hasCampaignChildren,
    Permissions
} from '../../shared/constants';
import {
    CampaignService,
    CountryService,
    MomentService,
    MonthlyClosureService,
    PermissionService
} from '../../shared/services';
import {
    ClosureTargetMonth,
    Country,
    Item
} from '../../shared/models';

export class BaseUpdateComponent {
    campaignElementId: string = campaignElementId;
    dateMediumFormat: string = dateMediumFormat;
    hasCampaignChildren: boolean = hasCampaignChildren;
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    hasPermissionOfActionApproveCsv: boolean = false;

    campaignsForSelector: Item[] = [];
    closedMonths: ClosureTargetMonth[] = [];
    countries: Country[] = [];
    selectedCountry: Country;
    selectedCampaign: Item = null;
    selectedCampaignNames: Item[] = [];

    conditions: any = {};
    isLoading: boolean;
    isCampaignLoading: boolean;
    isFailed: boolean;
    lastDayOfClosedTargetMonth: string = "";
    selectedCountryCode: string = "";
    today: string = "";

    constructor( protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected monthlyClosureService: MonthlyClosureService,
        protected permissionService: PermissionService) {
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

    hasMassActionApproveCsvShowPermisson() {
        this.permissionService.hasPermission( Permissions.confirmedDateUpdateCsv ).subscribe(
            hasPermission => {
                this.hasPermissionOfActionApproveCsv = hasPermission;
            }
        );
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
        this.isCampaignLoading = true;
        this.campaignService.getCampaigns( '', this.selectedCountryCode )
            .subscribe( campaigns => {
                this.campaignsForSelector = campaigns;
                this.isCampaignLoading = false;
            },
            error => {
                    this.isFailed = true;
                    this.isCampaignLoading = false;
            });
    }

    onCampaignChanged( selectedCampaign: Item ): void {
        if ( selectedCampaign ) {
            this.selectedCampaign = selectedCampaign;
            this.conditions.selectedCampaignId = Number( selectedCampaign.value );
            this.conditions.selectedCampaignName = selectedCampaign.name;
        } else {
            this.selectedCampaign = null;
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
    }

    onCountryChanged(): void {
        this.selectedCampaign = null;
        this.setLastDayOfClosedMonthBySelectedCountry();
        this.loadCampaigns();
    }
}
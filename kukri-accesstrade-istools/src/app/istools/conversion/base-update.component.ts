import { forkJoin } from "rxjs";
import { env } from "../../../environments/environment";
import {
	campaignElementId,
	hasCampaignChildren,
	dateMediumFormat
} from '../../shared/constants';
import {
	CountryService,
	CampaignService,
	MonthlyClosureService,
	MomentService,
	StaffAccountService
} from '../../shared/services';
import {
	Country,
	Item,
	ClosureTargetMonth
} from '../../shared/models';

export class BaseUpdateComponent {
	dateMediumFormat: String = dateMediumFormat;
	isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
	campaignElementId: string = campaignElementId;
	hasCampaignChildren: boolean = hasCampaignChildren;

	countries: Country[] = [];
	selectedCountry: Country;
	selectedCampaignNames: Item[] = [];
	campaignsForSelector: Item[] = [];
	closedMonths: ClosureTargetMonth[] = [];

	conditions: any = {};
	isLoading: boolean;
	isFailed: boolean;
	selectedCountryCode: string = "";
	lastDayOfClosedTargetMonth: string = "";
	selectedCampaign: Item;
	today: string = "";

	constructor(
		protected countryService: CountryService,
		protected campaignService: CampaignService,
		protected monthlyClosureService: MonthlyClosureService,
		protected momentService: MomentService,
		protected staffAccountService: StaffAccountService) {
	}

	getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths(): void {
		this.isLoading = true;
		const countriesIndex: number = 0;
		const countryCodeIndex: number = 1;
		const loadClosingMonthIndex: number = 2;
		forkJoin([this.countryService.getCountries(), this.countryService.getStaffCountryCode(), this.monthlyClosureService.getClosedMonths()])
			.subscribe(
				(responseData: any[]) => {
					this.countries = responseData[countriesIndex];
					this.selectedCountryCode = responseData[countryCodeIndex];
					this.closedMonths = responseData[loadClosingMonthIndex];
					this.setLastDayOfClosedMonthBySelectedCountry();
					this.loadCampaigns(this.selectedCountryCode);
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
			(closedMonth: ClosureTargetMonth[]) => {
				this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate(closedMonth[0].targetMonth);
			},
			error => {
				this.isFailed = true;
			});
	}

	setLastDayOfClosedMonthBySelectedCountry(): void {
		const closedTargetMonth = this.closedMonths.filter(entry => entry.countryCode
			=== this.selectedCountryCode);
		this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate(closedTargetMonth[0].targetMonth);
	}

	loadCampaigns(countryCode: string): void {
		this.campaignService.getAllCampaignNameAndIds(countryCode)
			.subscribe(campaigns => {
				this.campaignsForSelector = campaigns;
			},
				error => {
					this.isFailed = true;
				});
	}

	onCampaignChanged(selectedCampaign: Item): void {
		if (selectedCampaign) {
			this.conditions.selectedCampaignId = Number(selectedCampaign.value);
			this.conditions.selectedCampaignName = selectedCampaign.name;
		} else {
			this.conditions.selectedCampaignId = null;
			this.conditions.selectedCampaignName = null;
		}
	}

	onCountryChanged(): void {
		this.setLastDayOfClosedMonthBySelectedCountry();
		this.loadCampaigns(this.selectedCountryCode);
	}

}
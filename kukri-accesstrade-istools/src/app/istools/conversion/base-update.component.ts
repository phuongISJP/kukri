import {
	Country,
	Item,
	ClosureTargetMonth
} from '../../shared/models';
import {
	campaignElementId,
	hasCampaignChildren
} from '../../shared/constants';
import {
	CountryService,
	CampaignService,
	MonthlyClosureService,
	MomentService,
	StaffAccountService
} from '../../shared/services';
import { env } from "../../../environments/environment";
import { forkJoin } from "rxjs";

export class BaseUpdateComponent {

	isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
	campaignElementId: string = campaignElementId;
	hasCampaignChildren: boolean = hasCampaignChildren;

	countries: Country[] = [];
	selectedCountry: Country;
	selectedCampaignNames: Item[] = [];
	campaignsForSelector: Item[] = [];
	closedMonths: ClosureTargetMonth[] = [];

	conditions: any;
	isLoading: boolean;
	isFailed: boolean;
	selectedCountryCode: string = "";
	lastDayOfClosedTargetMonth: string = "";
	selectedCampaign: Item;
	email: string = "";

	constructor(
		protected countryService: CountryService,
		protected campaignService: CampaignService,
		protected monthlyClosureService: MonthlyClosureService,
		protected momentService: MomentService,
		protected staffAccountService: StaffAccountService) {
	}

	getCountriesAndSetDefaultSelectedCountryCode(): void {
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
					this.setLastDayOfClosedMonthOfSelectedCountry();
					this.loadCampaigns();
					this.isLoading = false;
				},
				error => {
					this.isFailed = true;
					this.isLoading = false;
				}
			)
	}

	loadCampaigns(): void {
		this.campaignService.getAllCampaignNameAndIds(this.selectedCountryCode)
			.subscribe(campaigns => {
				this.campaignsForSelector = campaigns;
			},
				error => {
					this.isFailed = true;
				});
	}

	setLastDayOfClosedMonthOfSelectedCountry(): void {
		const closedTargetMonth = this.closedMonths.filter(entry => entry.countryCode
			=== this.selectedCountryCode);

		const finalDate = this.formatStringToMonth(closedTargetMonth[0].targetMonth);
		this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate(finalDate);
	}

	formatStringToMonth(originDate: string): string {
		return originDate.replace(/(.{4})/g, "$1-");
	}

	onCampaignChanged(selectedCampaign: Item) {
		if (selectedCampaign != null) {
			this.conditions.selectedCampaignId = Number(selectedCampaign.value);
			this.conditions.selectedCampaignName = selectedCampaign.name;
		} else {
			this.conditions.selectedCampaignId = null;
			this.conditions.selectedCampaignName = null;
		}
	}

	getStaffEmail() {
		this.staffAccountService.getLoginStaffEmail().subscribe(
			(staffEmail: string) => {
				this.email = staffEmail;
			},
			error => {
				this.isFailed = true;
			});
	}
}
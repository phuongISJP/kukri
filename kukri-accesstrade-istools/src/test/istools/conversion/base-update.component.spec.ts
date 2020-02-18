import { inject, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs'
import {
	CountryService,
	CampaignService,
	MonthlyClosureService,
	MomentService,
	StaffAccountService,
	Item,
	ClosureTargetMonth,
	BaseUpdateComponent,
	ItemGroup,
	ConversionMassApprovalConditions
} from '../../../app';

class MockCountryService {
	getCountries() {
	}

	getStaffCountryCode() {
	}
};

class MockCampaignService {
	getAllCampaignNameAndIds(countryCode: string): Item[] {
		return null;
	}
};

class MockMonthlyClosureService {
	getClosedMonths() {
	}
};

class MockMomentService {
	getEndDateOfMonthByGivenDate(targetMonth: string): string {
		return "";
	}
	getDateToday(): string {
		return '';
	}
};

class MockStaffAccountService {

};

const countries = [{ code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" }, { code: "MY", name: "Malaysia", zoneId: "Asia/Kuala_Lumpur" }];
const closedMonths: ClosureTargetMonth[] = [{ countryCode: "ID", targetMonth: "2019-01" }, { countryCode: "MY", targetMonth: "2019-06" }];

describe('BaseUpdateComponent Test', () => {
	let underTest: BaseUpdateComponent;
	const mockCountryService = new MockCountryService();
	const mockCampaignService = new MockCampaignService();
	const mockMonthlyClosureService = new MockMonthlyClosureService();
	const mockMomentService = new MockMomentService();
	const mockStaffAccountService = new MockStaffAccountService();

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [
				{ provide: CountryService, useValue: mockCountryService },
				{ provide: CampaignService, useValue: mockCampaignService },
				{ provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
				{ provide: MomentService, useValue: mockMomentService },
				{ provide: StaffAccountService, useValue: mockStaffAccountService },
			]
		});
	});

	beforeEach(inject([CountryService, CampaignService, MonthlyClosureService,
		MomentService, StaffAccountService],
		(countryService: CountryService,
			campaignService: CampaignService,
			monthlyClosureService: MonthlyClosureService,
			momentService: MomentService,
			staffAccountService: StaffAccountService) => {
			underTest = new BaseUpdateComponent(countryService, campaignService,
				monthlyClosureService, momentService, staffAccountService);
		}));

	it('Method getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
		// given
		underTest.isCountrySelectionEnabled = true;
		const countryCode: string = "countryCode";
		spyOn(mockCountryService, "getCountries").and.returnValue(of(countries));
		spyOn(mockCountryService, "getStaffCountryCode").and.returnValue(of(countryCode));
		spyOn(mockMonthlyClosureService, "getClosedMonths").and.returnValue(of(closedMonths));
		spyOn(underTest, 'setLastDayOfClosedMonthBySelectedCountry').and.stub();
		spyOn(underTest, 'loadCampaigns').and.stub();

		// when
		underTest.getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths();

		// then
		expect(underTest.selectedCountryCode).toBe("countryCode");
		expect(underTest.countries).toEqual(countries);
		expect(underTest.closedMonths).toEqual(closedMonths);
		expect(underTest.setLastDayOfClosedMonthBySelectedCountry).toHaveBeenCalled();
		expect(underTest.loadCampaigns).toHaveBeenCalled();
		expect(underTest.isFailed).toBeFalsy();
	});

	it("Method getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths SHOULD set correct values for some variables WHEN error occurs", () => {
		// given
		spyOn(mockCountryService, "getCountries").and.returnValue(countries);
		spyOn(mockCountryService, "getStaffCountryCode").and.returnValue(throwError(new Error()));
		spyOn(underTest, 'setLastDayOfClosedMonthBySelectedCountry').and.stub();
		spyOn(underTest, 'loadCampaigns').and.stub();

		// when
		underTest.getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths();

		// then
		expect(underTest.isFailed).toBeTruthy();
		expect(underTest.countries).toEqual([]);
		expect(underTest.selectedCountryCode).toBe("");
		expect(underTest.closedMonths).toEqual([]);
		expect(underTest.loadCampaigns).not.toHaveBeenCalled();
		expect(underTest.setLastDayOfClosedMonthBySelectedCountry).not.toHaveBeenCalled();
	});

	it('Method setLastDayOfClosedMonth SHOULD set lastDayOfClosedTargetMonth WHEN API call is successful', () => {
		// given
		const lastDayOfClosedTargetMonth: string = "2019-01-31";
		spyOn(mockMonthlyClosureService, 'getClosedMonths').and.returnValue(of(closedMonths));
		spyOn(mockMomentService, 'getEndDateOfMonthByGivenDate').and.returnValue(lastDayOfClosedTargetMonth);

		// when
		underTest.setLastDayOfClosedMonth()

		//then
		expect(mockMonthlyClosureService.getClosedMonths).toHaveBeenCalled();
		expect(mockMomentService.getEndDateOfMonthByGivenDate).toHaveBeenCalledWith("2019-01");
		expect(underTest.lastDayOfClosedTargetMonth).toBe(lastDayOfClosedTargetMonth);
		expect(underTest.isFailed).toBeFalsy();
	});

	it('Method setLastDayOfClosedMonth SHOULD set lastDayOfClosedTargetMonth WHEN error occurred and error instance is Error', () => {
		// given
		const error = new Error();
		spyOn(mockMonthlyClosureService, 'getClosedMonths').and.returnValue(throwError(error));

		// when
		underTest.setLastDayOfClosedMonth()

		//then
		expect(mockMonthlyClosureService.getClosedMonths).toHaveBeenCalled();
		expect(underTest.isFailed).toBeTruthy();
	});

	it('Method setLastDayOfClosedMonthBySelectedCountry SHOULD set correct lastDayOfClosedTargetMonth WHEN it called', () => {
		// given
		const lastDayOfClosedTargetMonth = "2019-01-31"
		underTest.selectedCountryCode = "ID";
		underTest.closedMonths = closedMonths;
		spyOn(mockMomentService, 'getEndDateOfMonthByGivenDate').and.returnValue(lastDayOfClosedTargetMonth);

		// when
		underTest.setLastDayOfClosedMonthBySelectedCountry();

		//then
		expect(mockMomentService.getEndDateOfMonthByGivenDate).toHaveBeenCalled();
		expect(underTest.lastDayOfClosedTargetMonth).toBe(lastDayOfClosedTargetMonth);
	});

	it('Method loadCampaigns SHOULD set campaignsForSelector campaigns WHEN API call is successful', () => {
		// given
		const countryCode: string = "countryCode";
		const campaigns: ItemGroup[] = [new ItemGroup('test', 1)];
		spyOn(mockCampaignService, 'getAllCampaignNameAndIds').and.returnValue(of(campaigns));

		// when
		underTest.loadCampaigns(countryCode);

		//then
		expect(mockCampaignService.getAllCampaignNameAndIds).toHaveBeenCalled();
		expect(underTest.campaignsForSelector).toBe(campaigns);
		expect(underTest.isFailed).toBeFalsy();
	});

	it('Method loadCampaigns SHOULD set campaignsForSelector campaigns WHEN error occurred and error instance is Error', () => {
		// given
		const countryCode: string = "countryCode";
		const error = new Error();
		spyOn(mockCampaignService, 'getAllCampaignNameAndIds').and.returnValue(throwError(error));

		// when
		underTest.loadCampaigns(countryCode);

		//then
		expect(mockCampaignService.getAllCampaignNameAndIds).toHaveBeenCalled();
		expect(underTest.isFailed).toBeTruthy();
	});

	it('Method onCampaignChanged SHOULD set correct selectedCampaign WHEN selectedCampaign is not null', () => {
		// given
		const selectedCampaign: Item = new Item('test', 1);
		underTest.conditions = new ConversionMassApprovalConditions();

		// when
		underTest.onCampaignChanged(selectedCampaign);

		//then
		expect(underTest.conditions.selectedCampaignId).toBe(1);
		expect(underTest.conditions.selectedCampaignName).toBe('test');
	});

	it('Method onCampaignChanged SHOULD set null WHEN selectedCampaign is null', () => {
		// given
		const selectedCampaign = null;
		underTest.conditions = new ConversionMassApprovalConditions();

		// when
		underTest.onCampaignChanged(selectedCampaign);

		//then
		expect(underTest.conditions.selectedCampaignId).toBeNull();
		expect(underTest.conditions.selectedCampaignName).toBeNull();
	});

	it('Method onCountryChanged SHOULD set correct methods WHEN it called', () => {
		// given
		underTest.selectedCountryCode = "countryCode";
		spyOn(underTest, 'setLastDayOfClosedMonthBySelectedCountry').and.stub();
		spyOn(underTest, 'loadCampaigns').and.stub();

		// when
		underTest.onCountryChanged();

		//then
		expect(underTest.setLastDayOfClosedMonthBySelectedCountry).toHaveBeenCalled();
		expect(underTest.loadCampaigns).toHaveBeenCalledWith("countryCode");
	});
});
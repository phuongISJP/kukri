import {
    AutoUpdateConversionCondition, AutoUpdateConversionRankCreatePayload, AutoUpdateConversionRankSettingDetails,
    AutoUpdateRankService,
    CampaignService, ConversionRank, ConversionRankHistories,
    CountryService,
    DateRangePickerService,
    Item,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService
} from "../../../../../app";
import {inject, TestBed} from "@angular/core/testing";
import {Observable, of} from "rxjs";
import {FormBuilder} from "@angular/forms";
import {MatDialogRef} from "@angular/material/dialog";
import {
    CreateNewSettingComponent
} from "../../../../../app/istools/conversion/auto-update-rank/create-new-setting/create-new-setting.component";

class MockCampaignService {
    getCampaigns(keyword: string, countryCode: string): Item[] {
        return null;
    }
}

class MockCountryService {
    getActiveCountries() {
    }

    getStaffCountryCode() {
    }
}

class MockMomentService {
    getEndDateOfMonthByGivenDate(targetMonth: string): string {
        return '';
    }

    getDateToday(): string {
        return '';
    }
}

class MockMonthlyClosureService {
    getClosedMonths() {
    }
}

class MockPermissionService {
    hasPermission() {
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of('');
    }

    localize(localizationString: string): Observable<string> {
        return of('');
    }
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

class MockDateRangePickerService {
}

class MockAutoUpdateRankService {

    createConversionRankSettings(payload: AutoUpdateConversionRankCreatePayload, zoneId: string): Observable<number> {
        return null;
    }

}

describe('CreateNewSettingComponent Test', () => {
    let underTest: CreateNewSettingComponent;
    const mockCountryService = new MockCountryService();
    const mockCampaignService = new MockCampaignService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockPermissionService = new MockPermissionService();
    const mockMomentService = new MockMomentService();
    const mockAutoUpdateRankService = new MockAutoUpdateRankService();
    const mockLocalizationService = new MockLocalizationService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const localizedString = 'localizedString';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: CampaignService, useValue: mockCampaignService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: MonthlyClosureService, useValue: mockMonthlyClosureService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: AutoUpdateRankService, useValue: mockAutoUpdateRankService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService},
            ]
        });
    });

    beforeEach(inject([CampaignService, CountryService, MomentService,
            MonthlyClosureService, PermissionService, AutoUpdateRankService, LocalizationService, StaffAccountService, DateRangePickerService],
        (
            campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService,
            autoUpdateRankService: AutoUpdateRankService,
            localizationService: LocalizationService,
            staffAccountService: StaffAccountService,
            dateRangePickerService: DateRangePickerService,
            formBuilder: FormBuilder,
            dialogRef: MatDialogRef<any>,
        ) => {
            underTest = new CreateNewSettingComponent(
                campaignService,
                countryService,
                momentService,
                monthlyClosureService,
                permissionService,
                localizationService,
                staffAccountService,
                dateRangePickerService,
                formBuilder,
                autoUpdateRankService,
                dialogRef
            );
        }));
});
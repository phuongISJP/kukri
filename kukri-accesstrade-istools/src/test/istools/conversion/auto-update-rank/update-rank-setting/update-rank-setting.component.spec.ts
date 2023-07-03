import {inject, TestBed} from "@angular/core/testing";
import {Observable, of} from "rxjs";
import {FormBuilder} from "@angular/forms";
import {MatDialogRef} from "@angular/material/dialog";
import {
    UpdateRankSettingComponent
} from "../../../../../app/istools/conversion/auto-update-rank/update-rank-setting/update-rank-setting.component";
import {
    AutoUpdateConversionCondition, AutoUpdateConversionRankSettingDetails, AutoUpdateRankService, CampaignService,
    ConversionRank,
    ConversionRankHistories, CountryService, DateRangePickerService,
    Item,
    LocalizationService, MomentService, MonthlyClosureService, PermissionService, StaffAccountService
} from "../../../../../app";
import {Router} from "@angular/router";

class MockRouter {
    navigate(): void { }
}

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

class MockFormBuilder {
    group() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }

    control() {
        return {
            valueChanges: of({}),
            patchValue: () => {
            },
        };
    }

    get() {

    }
}

class MockAutoUpdateRankService {
    getRankSettingsHistories(id: string): Observable<ConversionRankHistories[]> {
        return null;
    }

    getRankSettings(conditions: AutoUpdateConversionCondition,
                    zoneId: string): Observable<ConversionRank[]> {
        return null;
    }

    getConversionRankSettingDetails(id: string): Observable<AutoUpdateConversionRankSettingDetails> {
        return null;
    }

    updateStatusConversionRankSettings(payload: any): Observable<any> {
        return null;
    }

}
describe('UpdateRankSettingComponent Test', () => {
    let underTest: UpdateRankSettingComponent;
    const mockRouter =  new MockRouter();
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockAutoUpdateRankService = new MockAutoUpdateRankService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDateRangePickerService = new MockDateRangePickerService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: CampaignService, useValue: mockCampaignService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: MonthlyClosureService, useValue: mockMonthlyClosureService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: AutoUpdateRankService, useValue: mockAutoUpdateRankService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService},
            ]
        });
    });

    beforeEach(inject([CampaignService, CountryService, MomentService, MonthlyClosureService,
            PermissionService, StaffAccountService, AutoUpdateRankService, LocalizationService, DateRangePickerService],
        (
            dialogRef: MatDialogRef<any>,
            localizationService: LocalizationService,
            formBuilder: FormBuilder,
            router: Router,
            campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService,
            staffAccountService: StaffAccountService,
            autoUpdateRankService: AutoUpdateRankService,
            rankSettingDetail: AutoUpdateConversionRankSettingDetails,
            dateRangePickerService: DateRangePickerService
        ) => {
            underTest = new UpdateRankSettingComponent(
                campaignService,
                countryService,
                monthlyClosureService,
                permissionService,
                staffAccountService,
                dateRangePickerService,
                dialogRef,
                localizationService,
                formBuilder,
                router,
                momentService,
                autoUpdateRankService,
                rankSettingDetail
            );
        }));
});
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
} from '../../../../../app';
import {inject, TestBed} from '@angular/core/testing';
import {Observable, of} from 'rxjs';
import {UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup} from '@angular/forms';
import {MatDialogRef} from '@angular/material/dialog';
import {
    CreateNewSettingComponent
} from '../../../../../app/istools/conversion/auto-update-rank/create-new-setting/create-new-setting.component';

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

const mockFormArray = new UntypedFormArray([
    new UntypedFormGroup({
        greaterThanEqual: new UntypedFormControl(1),
        lessThan: new UntypedFormControl(2),
        rank: new UntypedFormControl(3)
    }),
    new UntypedFormGroup({
        greaterThanEqual: new UntypedFormControl(3),
        lessThan: new UntypedFormControl(6),
        rank: new UntypedFormControl(9)
    })
]);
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

    beforeEach(inject([CampaignService, CountryService, MomentService, MonthlyClosureService, PermissionService,
            AutoUpdateRankService, LocalizationService, StaffAccountService, DateRangePickerService],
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
            formBuilder: UntypedFormBuilder,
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
            underTest.createForm = new UntypedFormGroup({
                settingLevels: mockFormArray
            });
        }));
    it('Method handleCreate SHOULD call api to crate rank settings and show the success popup when not occurred error', () => {
        // given
        const zoneId = 'Asia/Jakarta';
        spyOn(underTest.createForm, 'markAllAsTouched').and.stub();
        spyOn(underTest, 'preparePayload').and.stub();
        spyOn(underTest, 'setInFormationPopupConfiguration').and.stub();
        spyOn(underTest, 'initForm').and.stub();
        spyOn(mockAutoUpdateRankService, 'createConversionRankSettings').and.returnValue(of(200));
        spyOn(underTest, 'findZoneId').and.returnValue(zoneId);
        // when
        underTest.handleCreate();

        // then
        expect(underTest.setInFormationPopupConfiguration).toHaveBeenCalledWith('Create Success',
            'The conversion rank settings have been created success');
        expect(underTest.initForm).toHaveBeenCalled();
    });

    it('Method handleCreate SHOULD call api to crate rank settings and show the error popup when occurred error', () => {
        // given
        const zoneId = 'Asia/Jakarta';
        spyOn(underTest.createForm, 'markAllAsTouched').and.stub();
        spyOn(underTest, 'preparePayload').and.stub();
        spyOn(underTest, 'setInFormationPopupConfiguration').and.stub();
        spyOn(underTest, 'initForm').and.stub();
        spyOn(mockAutoUpdateRankService, 'createConversionRankSettings').and.returnValue(of(500));
        spyOn(underTest, 'findZoneId').and.returnValue(zoneId);
        // when
        underTest.handleCreate();

        // then
        expect(underTest.setInFormationPopupConfiguration).toHaveBeenCalledWith('Create Fail',
            'Failed to create the conversion rank settings. Please try again.');
    });

    it('Method handleCancel SHOULD close the create popup when createForm is not dirty', () => {
        // given
        underTest.createForm.markAsPristine();
        spyOn(underTest, 'close').and.stub();
        spyOn(underTest, 'createCancelConfirmConfig').and.stub();
        // when
        underTest.handleCancel();

        // then
        expect(underTest.createCancelConfirmConfig).not.toHaveBeenCalled();
        expect(underTest.close).toHaveBeenCalled();
    });

    it('Method handleCancel SHOULD show confirm popup when createForm is dirty', () => {
        // given
        underTest.createForm.markAsDirty();
        spyOn(underTest, 'close').and.stub();
        spyOn(underTest, 'createCancelConfirmConfig').and.stub();
        // when
        underTest.handleCancel();

        // then
        expect(underTest.createCancelConfirmConfig).toHaveBeenCalled();
        expect(underTest.close).not.toHaveBeenCalled();
    });

    it('Method onInputChange SHOULD update the next rank setting WHEN changing lessThan field and exists the next rank setting', () => {
        // given
        const formControlName = 'lessThan';
        underTest.createForm = new UntypedFormGroup({
            settingLevels: new UntypedFormArray([
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(0),
                    lessThan: new UntypedFormControl(3),
                    rank: new UntypedFormControl(6)
                }),
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(0),
                    lessThan: new UntypedFormControl(6),
                    rank: new UntypedFormControl(6)
                })
            ]),
        });
        spyOn(underTest.settingLevels.controls[1].get('greaterThanEqual'), 'setValue');

        // when
        underTest.onInputChange(null, 0, formControlName);

        // then
        expect(underTest.settingLevels.controls[1].get('greaterThanEqual').setValue).toHaveBeenCalledWith(3);
    });

    it('Method validateRank SHOULD set error WHEN duplicate rank', () => {
        // given
        const rankSettings = [{rank: 6, greaterThanEqual: 0, lessThan: 3}, {rank: 6, greaterThanEqual: 0, lessThan: 3}];
        underTest.createForm = new UntypedFormGroup({
            settingLevels: new UntypedFormArray([
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(0),
                    lessThan: new UntypedFormControl(3),
                    rank: new UntypedFormControl(6)
                }),
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(3),
                    lessThan: new UntypedFormControl(6),
                    rank: new UntypedFormControl(6)
                })
            ]),
        });

        // when
        underTest.validateRank(rankSettings);

        // then
        expect(underTest.isDuplicateRank).toEqual(true);
    });

    it('Method validateRank SHOULD not set error WHEN not duplicate rank', () => {
        // given
        const rankSettings = [{rank: 6, greaterThanEqual: 0, lessThan: 3}, {rank: 7, greaterThanEqual: 0, lessThan: 3}];
        underTest.createForm = new UntypedFormGroup({
            settingLevels: new UntypedFormArray([
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(0),
                    lessThan: new UntypedFormControl(3),
                    rank: new UntypedFormControl(6)
                }),
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(3),
                    lessThan: new UntypedFormControl(6),
                    rank: new UntypedFormControl(7)
                })
            ]),
        });

        // when
        underTest.validateRank(rankSettings);

        // then
        expect(underTest.isDuplicateRank).toEqual(false);
    });

    it('Method validateLessThan SHOULD set error is null WHEN lessThan has the lastLessThanMustBeEmpty error', () => {
        // given
        underTest.createForm = new UntypedFormGroup({
            settingLevels: new UntypedFormArray([
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(0),
                    lessThan: new UntypedFormControl(3),
                    rank: new UntypedFormControl(6)
                }),
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(3),
                    lessThan: new UntypedFormControl(6),
                    rank: new UntypedFormControl(7)
                })
            ]),
        });
        underTest.settingLevels.at(0).get('lessThan').setErrors({lastLessThanMustBeEmpty: true});
        spyOn(underTest.settingLevels.at(0).get('lessThan'), 'setErrors');

        // when
        underTest.validateLessThan(3, 0);

        // then
        expect(underTest.settingLevels.at(0).get('lessThan').setErrors).toHaveBeenCalledWith(null);
    });

    it('Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        spyOn(underTest, 'init').and.stub();
        spyOn(underTest, 'initForm').and.stub();
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'initDateRangePicker').and.stub();
        spyOn(underTest, 'handleRankSettingsChange').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.init).toHaveBeenCalled();
        expect(underTest.initForm).toHaveBeenCalled();
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.initDateRangePicker).toHaveBeenCalled();
        expect(underTest.handleRankSettingsChange).toHaveBeenCalled();
    });

    it('Method removeControl SHOULD call method updateGreaterThanEqual when called', () => {
        // given
        spyOn(underTest, 'updateGreaterThanEqual').and.stub();

        // when
        underTest.removeControl(0);

        // then
        expect(underTest.updateGreaterThanEqual).toHaveBeenCalled();
    });

    it('Method updateGreaterThanEqual SHOULD update greaterThanEqual correctly when called', () => {
        // given
        underTest.createForm = new UntypedFormGroup({
            settingLevels: new UntypedFormArray([
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(0),
                    lessThan: new UntypedFormControl(3),
                    rank: new UntypedFormControl(6)
                }),
                new UntypedFormGroup({
                    greaterThanEqual: new UntypedFormControl(9),
                    lessThan: new UntypedFormControl(6),
                    rank: new UntypedFormControl(7)
                })
            ]),
        });

        // when
        underTest.updateGreaterThanEqual();

        // then
        expect(underTest.settingLevels.controls[1].get('greaterThanEqual').value).toEqual(3);
    });
});

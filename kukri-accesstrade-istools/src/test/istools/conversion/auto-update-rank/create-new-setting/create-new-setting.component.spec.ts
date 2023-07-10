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
import {FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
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

const mockFormArray = new FormArray([
    new FormGroup({
        greaterThanEqual: new FormControl(1),
        lessThan: new FormControl(2),
        rank: new FormControl(3)
    }),
    new FormGroup({
        greaterThanEqual: new FormControl(3),
        lessThan: new FormControl(6),
        rank: new FormControl(9)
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
            underTest.createForm = new FormGroup({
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
        const index = 0;
        const formControlName = 'lessThan';
        const formGroup = mockFormArray.at(0);

        const nextRankSetting = mockFormArray.at(1);
        spyOn(mockFormArray, 'at').and.returnValues(formGroup, nextRankSetting);
        spyOn(nextRankSetting.get('greaterThanEqual'), 'setValue');
        spyOn(formGroup, 'markAsDirty');

        // when
        underTest.onInputChange(null, 0, formControlName);

        // then
        expect(underTest.settingLevels.at).toHaveBeenCalledWith(index);
        expect(underTest.settingLevels.at).toHaveBeenCalledWith(index + 1);
        expect(nextRankSetting.get('greaterThanEqual').setValue).toHaveBeenCalledWith(2);
        expect(formGroup.markAsDirty).toHaveBeenCalled();
    });
});

import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    UpdateRankSettingComponent
} from '../../../../../app/istools/conversion/auto-update-rank/update-rank-setting/update-rank-setting.component';
import {
    AutoUpdateConversionRankSettingDetails,
    AutoUpdateConversionRankUpdatePayload,
    AutoUpdateRankService,
    calculationType,
    CampaignService,
    CountryService,
    DateRangePickerService,
    Item,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    RankSetting,
    StaffAccountService
} from '../../../../../app';
import { Router } from '@angular/router';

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

    updateConversionRankSettings( payload: AutoUpdateConversionRankUpdatePayload): Observable<any> {
        return null;
    }
}

class MockDialogRef {
    close(param: any) {}
}
const mockFormArray = new UntypedFormArray([
    new UntypedFormGroup({
        greaterThanEqual: new UntypedFormControl(0),
        lessThan: new UntypedFormControl(3),
        rank: new UntypedFormControl(6)
    })
]);

const mockRankSettingDetail: AutoUpdateConversionRankSettingDetails= {
    id: '64a122cc27e872108833fe93',
    fromDate: '2020-01-01',
    toDate: '2020-01-31',
    calculationType: 'Test',
    rankSettings: [new RankSetting(3, 6, 9)],
    campaignIds: [30, 33],
    resultIds: [3, 9],
    conversionStatuses: ['Pending', 'Approved']
};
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
    const mockDialogRef = new MockDialogRef();
    const mockFormBuilder = jasmine.createSpyObj('FormGroup', ['get', 'group']);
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
                {provide: MatDialogRef, useValue: mockDialogRef },
                {provide: UntypedFormBuilder, useValue: mockFormBuilder},
                { provide: MAT_DIALOG_DATA, useValue: mockRankSettingDetail },
                { provide: AutoUpdateConversionRankSettingDetails, useValue: mockRankSettingDetail }
            ]
        });
    });

    beforeEach(inject([CampaignService, CountryService, MonthlyClosureService, PermissionService,
            StaffAccountService, DateRangePickerService, MatDialogRef, LocalizationService, UntypedFormBuilder, Router, MomentService, AutoUpdateRankService, AutoUpdateConversionRankSettingDetails],
        (
            campaignService: CampaignService,
            countryService: CountryService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService,
            staffAccountService: StaffAccountService,
            dateRangePickerService: DateRangePickerService,
            dialogRef: MatDialogRef<any>,
            localizationService: LocalizationService,
            formBuilder: UntypedFormBuilder,
            router: Router,
            momentService: MomentService,
            autoUpdateRankService: AutoUpdateRankService,
            rankSettingDetail: AutoUpdateConversionRankSettingDetails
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
            underTest.editForm = new UntypedFormGroup({
                settingLevels: mockFormArray
            });
        }));

    it('Method updateRankSetting SHOULD call api to update rank settings WHEN not occurred error', () => {
        // given
        const response = {status: 200};
        spyOn(mockDialogRef, 'close').and.stub();

        // when
        spyOn(mockAutoUpdateRankService, 'updateConversionRankSettings').and.returnValue(of(response));
        underTest.updateRankSetting();

        // then
        expect(mockDialogRef.close).toHaveBeenCalledWith({id: underTest.rankSettingDetail.id});
    });

    it('Method updateRankSetting SHOULD show the error popup WHEN occurred error', () => {
        // given
        const response = {status: 500};
        spyOn(mockDialogRef, 'close').and.stub();
        spyOn(underTest, 'setInFormationPopupConfiguration').and.stub();
        spyOn(mockAutoUpdateRankService, 'updateConversionRankSettings').and.returnValue(of(response));
        // when
        underTest.updateRankSetting();

        // then
        expect(underTest.setInFormationPopupConfiguration)
            .toHaveBeenCalledWith('Update Fail', 'Failed to update the conversion rank settings. Please try again.');
    });

    it('Method campaignIds SHOULD return campaign ids separated by comma WHEN rankSettingDetail is defined', () => {
        // given
        const expected = '30, 33';

        // when
        const actual = underTest.campaignIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method resultIds SHOULD return result ids separated by comma WHEN rankSettingDetail is defined', () => {
        // given
        const expected = '3, 9';

        // when
        const actual = underTest.resultIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method conversionStatus SHOULD return conversion status separated by comma WHEN rankSettingDetail is defined', () => {
        // given
        const expected = 'Pending, Approved';

        // when
        const actual = underTest.conversionStatus;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method calculationType SHOULD return the Number of conversions type WHEN called', () => {
        // given
        underTest.rankSettingDetail.calculationType = calculationType.NUMBER_OF_CONVERSIONS;
        const expected = 'Number of conversions';

        // when
        const actual = underTest.calculationType;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method calculationType SHOULD return the Total commission type WHEN called', () => {
        // given
        underTest.rankSettingDetail.calculationType = calculationType.TOTAL_COMMISSION;
        const expected = 'Total commission';

        // when
        const actual = underTest.calculationType;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method calculationType SHOULD return the Total commission type WHEN called', () => {
        // given
        underTest.rankSettingDetail.calculationType = calculationType.PUBLISHER_COMMISSION;
        const expected = 'Publisher commission';

        // when
        const actual = underTest.calculationType;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method targetPublisherIds SHOULD return hyphen symbol WHEN targetPublisherIds is null', () => {
        // given
        const expected = '-';
        underTest.rankSettingDetail.targetPublisherIds = null;
        // when
        const actual = underTest.targetPublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method targetPublisherIds SHOULD return correct format WHEN targetPublisherIds is not null', () => {
        // given
        const expected = '2 entries';
        underTest.rankSettingDetail.targetPublisherIds = [1, 2];

        // when
        const actual = underTest.targetPublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method excludePublisherIds SHOULD return hyphen symbol WHEN excludePublisherIds is null', () => {
        // given
        const expected = '-';
        underTest.rankSettingDetail.excludePublisherIds = undefined;
        // when
        const actual = underTest.excludePublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method excludePublisherIds SHOULD return correct format WHEN excludePublisherIds is not null', () => {
        // given
        const expected = '2 entries';
        underTest.rankSettingDetail.excludePublisherIds = [1, 2];

        // when
        const actual = underTest.excludePublisherIds;

        // then
        expect(actual).toEqual(expected);
    });

    it('Method isChangedRankSettings SHOULD return false WHEN baseRankSettings is same updatedRankSettings', () => {
        // given
        underTest.rankSettingDetail.rankSettings = [{rank: 6, greaterThanEqual: 0, lessThan: 3}];

        // when
        const actual = underTest.isChangedRankSettings;

        // then
        expect(actual).toEqual(false);
    });

    it('Method isChangedRankSettings SHOULD return true WHEN baseRankSettings.rank is different updatedRankSettings.rank', () => {
        // given
        underTest.rankSettingDetail.rankSettings = [{rank: 3, greaterThanEqual: 0, lessThan: 3}];

        // when
        const actual = underTest.isChangedRankSettings;

        // then
        expect(actual).toEqual(true);
    });

    it('Method isChangedRankSettings SHOULD return true WHEN baseRankSettings.greaterThanEqual is different updatedRankSettings.greaterThanEqual', () => {
        // given
        underTest.rankSettingDetail.rankSettings = [{rank: 6, greaterThanEqual: 6, lessThan: 3}];

        // when
        const actual = underTest.isChangedRankSettings;

        // then
        expect(actual).toEqual(true);
    });

    it('Method isChangedRankSettings SHOULD return true WHEN baseRankSettings.lessThan is different updatedRankSettings.lessThan', () => {
        // given
        underTest.rankSettingDetail.rankSettings = [{rank: 6, greaterThanEqual: 0, lessThan: 9}];

        // when
        const actual = underTest.isChangedRankSettings;

        // then
        expect(actual).toEqual(true);
    });

    it('Method isChangedRankSettings SHOULD return true WHEN baseRankSettings.length is different updatedRankSettings.length', () => {
        // given
        underTest.rankSettingDetail.rankSettings = [{rank: 6, greaterThanEqual: 0, lessThan: 3}, {rank: 6, greaterThanEqual: 0, lessThan: 3}];

        // when
        const actual = underTest.isChangedRankSettings;

        // then
        expect(actual).toEqual(true);
    });

    it('Method validateRank SHOULD set error WHEN duplicate rank', () => {
        // given
        const rankSettings = [{rank: 6, greaterThanEqual: 0, lessThan: 3}, {rank: 6, greaterThanEqual: 0, lessThan: 3}];
        underTest.editForm = new UntypedFormGroup({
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
        underTest.editForm = new UntypedFormGroup({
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
        underTest.editForm = new UntypedFormGroup({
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

    it('Method updateGreaterThanEqual SHOULD update greaterThanEqual correctly when called', () => {
        // given
        underTest.editForm = new UntypedFormGroup({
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

import {
    BonusService,
    BonusSettingComponent,
    CountryService,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from "../../../../app";
import {inject, TestBed} from "@angular/core/testing";
import {MatDialog} from "@angular/material/dialog";

class MockBonusService {
}

class MockCountryService {
}

class MockMomentService {
}

class MockLocalizationService {
}

class MockFileService {
}

class MockPermissionService {
}

class MockStaffAccountService {
}

class MockDateRangePickerService {
}

describe('BonusSettingComponent Test', () => {
    let underTest: BonusSettingComponent;
    const mockBonusService = new MockBonusService();
    const mockFileService = new MockFileService();
    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MockMomentService();
    const mockPermissionService = new MockPermissionService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: BonusService, useValue: mockBonusService},
                {provide: FileService, useValue: mockFileService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService},
            ]
        });
    });

    beforeEach(inject([BonusService, FileService, CountryService, LocalizationService, MomentService, PermissionService, StaffAccountService, DateRangePickerService],
        (bonusService: BonusService,
         fileService: FileService,
         countryService: CountryService,
         localizationService: LocalizationService,
         momentService: MomentService,
         permissionService: PermissionService,
         staffAccountService: StaffAccountService,
         dateRangePickerService: DateRangePickerService,
         dialog: MatDialog
        ) => {
            underTest = new BonusSettingComponent(bonusService, fileService, countryService, localizationService, momentService, permissionService, staffAccountService, dateRangePickerService, dialog);
        }));
});

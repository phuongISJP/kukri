import {inject, TestBed} from "@angular/core/testing";
import {
    AlertService,
    BonusService,
    CountryService,
    CreateBonusSettingComponent,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from "../../../../../app";
import {MatDialogRef} from "@angular/material/dialog";

class MockBonusService {
}

class MockFileService {
}

class MockCountryService {
}

class MockLocalizationService {

}

class MockMomentService {
    longDateFormat: string = 'MMM DD, YYYY';
    slashDateFormat: string = 'YYYY/MM/DD';

    getDateToday() {
    }
}

class MockPermissionService {
}

class MockStaffAccountService {
}

class MockDateRangePickerService {
    generateDateSinglePickerOptions(date: string, previousPaymentDateAvailable: number, nextPaymentDateAvailable: number, dateFormat: string): any {
        return null;
    }
}

describe('CreateBonusSettingComponent Test', () => {
    let underTest: CreateBonusSettingComponent;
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

    beforeEach(inject([BonusService],
        (bonusService: BonusService,
         fileService: FileService,
         countryService: CountryService,
         localizationService: LocalizationService,
         momentService: MomentService,
         permissionService: PermissionService,
         staffAccountService: StaffAccountService,
         dateRangePickerService: DateRangePickerService,
         dialogRef: MatDialogRef<CreateBonusSettingComponent>,
         alertService: AlertService,
         data: any,
        ) => {
            underTest = new CreateBonusSettingComponent(bonusService, fileService, countryService, localizationService, momentService, permissionService, staffAccountService, dateRangePickerService, dialogRef, alertService, data);
        }));
});

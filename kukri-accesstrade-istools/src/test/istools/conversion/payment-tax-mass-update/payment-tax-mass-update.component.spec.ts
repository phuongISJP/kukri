import {inject, TestBed} from '@angular/core/testing';
import {Observable, of, throwError} from 'rxjs';
import {PaymentTaxMassUpdateComponent} from 'src/app/istools/conversion/payment-tax-mass-update/payment-tax-mass-update.component';
import {
    CampaignService,
    conversionPermissions,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    ConversionService,
    conversionUpdateMessages,
    CountryService, DateRangePickerService,
    defaultPopupActionsButtonName,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService,
} from '../../../../app';
import {ElementRef} from '@angular/core';


class MockCampaignService {
}

class MockConversionService {
    paymentTaxMassUpdate(param: any): Observable<any> {
        return null;
    }
}

class MockCountryService {
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of('');
    }
    localize( localizationString: string ): Observable<string> {
        return of( "" );
    }
}

class MockMomentService {
    getDateToday() {
    }
}

class MockMonthlyClosureService {
}

class MockPermissionService {
    hasPermission(params: string): Observable<any> {
        return of(null);
    }
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

class MockElementRef implements ElementRef {
    nativeElement = { 'value' : '' }
}

class MockDateRangePickerService {
}

describe('PaymentTaxMassUpdateComponent Test', () => {
    let underTest: PaymentTaxMassUpdateComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockConversionService = new MockConversionService();
    const mockLocalizationService = new MockLocalizationService();
    const localizedString = 'localizedString';
    const mockDateRangePickerService = new MockDateRangePickerService();
    const createMockFile = (fileName: string = 'fileName'): File => {
        const blob = new Blob([''], {type: 'text/html'});
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File> blob;
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: CampaignService, useValue: mockCampaignService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: MonthlyClosureService, useValue: mockMonthlyClosureService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: ConversionService, useValue: mockConversionService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService},
            ]
        });
    });

    beforeEach(inject([CampaignService, CountryService, MomentService, MonthlyClosureService,
            PermissionService, StaffAccountService, ConversionService, LocalizationService],
        (campaignService: CampaignService,
         countryService: CountryService,
         momentService: MomentService,
         monthlyClosureService: MonthlyClosureService,
         permissionService: PermissionService,
         staffAccountService: StaffAccountService,
         conversionService: ConversionService,
         localizationService: LocalizationService,
         dateRangePickerService: DateRangePickerService
         ) => {
            underTest = new PaymentTaxMassUpdateComponent(campaignService, countryService, momentService,
                monthlyClosureService, permissionService, staffAccountService, conversionService, localizationService, dateRangePickerService);
            underTest.uploadFileInput = new MockElementRef()
        }));


    it('Method ngOnInit SHOULD return correct data WHEN hasPermission is true', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission').and.returnValue(of(true));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.hasPermission).toBeTruthy();
    });

    it('Method ngOnInit SHOULD return correct data WHEN hasPermission is false', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission').and.returnValue(of(false));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.hasPermission).toBeFalsy();
        expect(underTest.errorMessage).toBe(conversionPermissions.noPermissions);
    });

    it('Method setSuccessPopupConfiguration SHOULD set correct updateSuccessPopupConfiguration WHEN called', () => {
        // when
        underTest.setSuccessPopupConfiguration();

        // then
        expect(underTest.successPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestAcceptedTitle);
        expect(underTest.successPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.successPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.successPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.successPopupConfiguration.messageWithInnerHtml).toBe(conversionUpdateMessages.registerSuccessMessage);
        expect(underTest.isShowSuccessPopup).toBeTruthy();
    });

    it('Method confirmProcess SHOULD call setSuccessPopupConfiguration method WHEN isConfirmed is true and success register', () => {
        // given
        spyOn(mockConversionService, 'paymentTaxMassUpdate').and.returnValue(of('Some thing'));
        spyOn(underTest, 'setSuccessPopupConfiguration').and.stub();

        // when
        underTest.confirmProcess(true);

        // then
        expect(mockConversionService.paymentTaxMassUpdate).toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.setSuccessPopupConfiguration).toHaveBeenCalled();
        expect(underTest.uploadFileInput.nativeElement.value).toBe('')
    });

    it('Method confirmProcess SHOULD call setSuccessPopupConfiguration method WHEN isConfirmed is true and error upload file', () => {
        // given
        underTest.errorMessage = conversionPermissions.errorUploadTaxMass;
        underTest.isFail = true;
        spyOn(mockConversionService, 'paymentTaxMassUpdate').and.returnValue(of(null));
        spyOn(underTest, 'setSuccessPopupConfiguration').and.stub();

        // when
        underTest.confirmProcess(false);

        // then
        expect(mockConversionService.paymentTaxMassUpdate).not.toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.setSuccessPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.errorMessage).toBe(conversionPermissions.errorUploadTaxMass);
        expect(underTest.isFail).toBeTruthy();
        expect(underTest.uploadFileInput.nativeElement.value).toBe('')
    });

    it('Method confirmProcess SHOULD not call any methods WHEN isConfirmed is false', () => {
        // given
        spyOn(mockConversionService, 'paymentTaxMassUpdate').and.returnValue(of(null));
        spyOn(underTest, 'setSuccessPopupConfiguration').and.stub();

        // when
        underTest.confirmProcess(false);

        // then
        expect(mockConversionService.paymentTaxMassUpdate).not.toHaveBeenCalled();
        expect(underTest.setSuccessPopupConfiguration).not.toHaveBeenCalled();
    });

    it('Method paymentTaxRegister SHOULD call setConfirmPopupConfiguration and email WHEN email exists', () => {
        // given
        const email = 'staff@email.com';
        const file = createMockFile();
        underTest.files = [file];
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(email));
        spyOn(underTest, 'setConfirmPopupConfiguration').and.stub();

        // when
        underTest.paymentTaxRegister();

        // then
        expect(underTest.email).toBe(email);
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setConfirmPopupConfiguration).toHaveBeenCalled();
        expect(underTest.conditions.uploadedFile).toBe(file);
    });

    it('Method paymentTaxRegister SHOULD call setEmailCheckPopupConfigurationBase method WHEN email does not exists', () => {
        // given
        const file = createMockFile();
        underTest.files = [file];
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(null));
        spyOn(underTest, 'setEmailCheckPopupConfigurationBase').and.stub();

        // when
        underTest.paymentTaxRegister();

        // then
        expect(underTest.email).toBe('');
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setEmailCheckPopupConfigurationBase).toHaveBeenCalled();
        expect(underTest.conditions.uploadedFile).toBe(file);
    });

    it('Method paymentTaxRegister SHOULD not call any methods WHEN error occurs', () => {
        // given
        const file = createMockFile();
        underTest.files = [file];
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(throwError(new Error()));
        spyOn(underTest, 'setConfirmPopupConfiguration').and.stub();
        spyOn(underTest, 'setEmailCheckPopupConfigurationBase').and.stub();

        // when
        underTest.paymentTaxRegister();

        // then
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setConfirmPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.setEmailCheckPopupConfigurationBase).not.toHaveBeenCalled();
        expect(underTest.conditions.uploadedFile).toBe(file);
    });

    it('Method setConfirmPopupConfiguration SHOULD set correct confirmPopupConfiguration WHEN called', () => {
        // given
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

        // when
        underTest.setConfirmPopupConfiguration();

        // then
        expect(underTest.confirmPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
        expect(underTest.confirmPopupConfiguration.actionConfirmationButtonName).toBe(conversionPopupActionsButtonName.confirmation);
        expect(underTest.confirmPopupConfiguration.actionCancellationButtonName).toBe(conversionPopupActionsButtonName.cancellation);
        expect(underTest.confirmPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.confirmPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowConfirmPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalled();
        expect(underTest.confirmPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });
});

import {inject, TestBed} from '@angular/core/testing';
import {Observable, of, throwError} from 'rxjs';
import {
    BonusService,
    bonusUpdateMessages,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    RegisterFixedBonusCsvConditions,
    StaffAccountService,
    bonusPermissions
} from '../../../../../app';
import {RegisterCsvComponent} from '../../../../../app/istools/bonus/fixed-bonus';
import {Response, ResponseOptions} from '@angular/http';

class MockFileService {
}

class MockCountryService {
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of('');
    }
}

class MockMomentService {
}

class MockPermissionService {
    hasPermission( permissionName: string ): Observable<any> {
        return of( null );
    }
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

class MockBonusService {
    registerFixedBonus(conditions: RegisterFixedBonusCsvConditions): Observable<boolean> {
        return null;
    }
}

class MockDateRangePickerService {
}

describe('RegisterCsvComponent', () => {
    let underTest: RegisterCsvComponent;
    const mockBonusService = new MockBonusService();
    const mockFileService = new MockFileService();
    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MockMomentService();
    const mockPermissionService = new MockPermissionService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const localizedString = 'localizedString';
    const createMockFile = (fileName: string = 'fileName'): File => {
        const blob = new Blob([''], {type: 'text/html'});
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File>blob;
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                RegisterCsvComponent,
                {provide: BonusService, useValue: mockBonusService},
                {provide: FileService, useValue: mockFileService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: PermissionService, useValue: mockPermissionService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService}
            ]
        });
    });

    beforeEach(inject([BonusService, FileService, CountryService, MomentService, LocalizationService, PermissionService, StaffAccountService],
        (bonusService: BonusService,
         fileService: FileService,
         countryService: CountryService,
         momentService: MomentService,
         localizationService: LocalizationService,
         permissionService: PermissionService,
         staffAccountService: StaffAccountService,
         dateRangePickerService: DateRangePickerService
        ) => {
            underTest = new RegisterCsvComponent(bonusService, fileService, countryService, localizationService, momentService,
                permissionService, staffAccountService, dateRangePickerService);
        }));


    it( 'Method ngOnInit SHOULD not call other methods WHEN staff does not has permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.errorMessage).toEqual(bonusPermissions.noPermission);
    } );

    it('Method confirmRegisterProcess SHOULD not call any methods WHEN isConfirmed is false', () => {
        // given
        spyOn(mockBonusService, 'registerFixedBonus').and.returnValue(of('update result'));
        spyOn(underTest, 'setRegisterSuccessPopupConfiguration').and.stub();
        spyOn(underTest, 'setRegisterFailPopupConfiguration').and.stub();

        // when
        underTest.confirmRegisterProcess(false);

        // then
        expect(mockBonusService.registerFixedBonus).not.toHaveBeenCalled();
        expect(underTest.setRegisterSuccessPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.setRegisterFailPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.isShowRegisterConfirmPopup).toBeFalsy();
    });

    it('Method confirmRegisterProcess SHOULD call setRegisterSuccessPopupConfiguration method WHEN isConfirmed is true and success register', () => {
        // given
        spyOn(mockBonusService, 'registerFixedBonus').withArgs(underTest.conditions).and.returnValue(of('update result'));
        spyOn(underTest, 'setRegisterSuccessPopupConfiguration').and.stub();
        spyOn(underTest, 'setRegisterFailPopupConfiguration').and.stub();

        // when
        underTest.confirmRegisterProcess(true);

        // then
        expect(mockBonusService.registerFixedBonus).toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.setRegisterSuccessPopupConfiguration).toHaveBeenCalled();
        expect(underTest.setRegisterFailPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.isShowRegisterConfirmPopup).toBeFalsy();
        expect(underTest.files).toEqual([]);

    });

    it('Method confirmRegisterProcess SHOULD call setRegisterFailPopupConfiguration method WHEN isConfirmed is true and error occurs', () => {
        // given
        spyOn(mockBonusService, 'registerFixedBonus').withArgs(underTest.conditions).and.returnValue(throwError('error'));
        spyOn(underTest, 'setRegisterSuccessPopupConfiguration').and.stub();
        spyOn(underTest, 'setRegisterFailPopupConfiguration').and.stub();

        // when
        underTest.confirmRegisterProcess(true);

        // then
        expect(underTest.isShowRegisterConfirmPopup).toBeFalsy();
        expect(underTest.isShowRegisterFailPopup).toBeTruthy();
        expect(mockBonusService.registerFixedBonus).toHaveBeenCalledWith(underTest.conditions);
        expect(underTest.setRegisterSuccessPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.setRegisterFailPopupConfiguration).toHaveBeenCalled();
        expect(underTest.files).toEqual([]);
    });

    it('Method handleRegister SHOULD call setRegisterConfirmPopupConfiguration and email WHEN email exists', () => {
        // given
        const email = 'staff@email.com';
        const file = createMockFile();
        underTest.files = [file];
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(email));
        spyOn(underTest, 'setRegisterConfirmPopupConfiguration').and.stub();

        // when
        underTest.handleRegister();

        // then
        expect(underTest.email).toBe(email);
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setRegisterConfirmPopupConfiguration).toHaveBeenCalled();
        expect(underTest.conditions.uploadedFile).toBe(file);
    });

    it('Method handleRegister SHOULD call setEmailCheckPopupConfiguration method WHEN email does not exists', () => {
        // given
        const file = createMockFile();
        underTest.files = [file];
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(null));
        spyOn(underTest, 'setEmailCheckPopupConfiguration').and.stub();

        // when
        underTest.handleRegister();

        // then
        expect(underTest.email).toBe('');
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setEmailCheckPopupConfiguration).toHaveBeenCalled();
        expect(underTest.conditions.uploadedFile).toBe(file);
    });

    it('Method handleRegister SHOULD not call any methods WHEN error occurs', () => {
        // given
        const file = createMockFile();
        underTest.files = [file];
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(throwError(new Error()));
        spyOn(underTest, 'setRegisterConfirmPopupConfiguration').and.stub();
        spyOn(underTest, 'setEmailCheckPopupConfiguration').and.stub();

        // when
        underTest.handleRegister();

        // then
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setRegisterConfirmPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.setEmailCheckPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.conditions.uploadedFile).toBe(file);
    });

    it('Method setEmailCheckPopupConfiguration SHOULD set correct emailCheckPopupConfiguration WHEN called', () => {
        // given
        const message: { [key: string]: number | string } = {
            ['updateStaffEmailUrl']: 'http://localhost:8080/istools/s/account-setting'
        };
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

        // when
        underTest.setEmailCheckPopupConfiguration();

        // then
        expect(underTest.emailCheckPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
        expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.emailCheckPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowEmailCheckPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('updateEmailMessage', message);
        expect(underTest.emailCheckPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });


    it('Method setRegisterConfirmPopupConfiguration SHOULD set correct registerConfirmPopupConfiguration WHEN called', () => {
        // given
        underTest.email = 'staff@email.com';
        underTest.bonusCount = 5;
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));
        const message: { [key: string]: number | string } = {
            ['email']: 'staff@email.com',
            ['conversionCount']: 5,
        };

        // when
        underTest.setRegisterConfirmPopupConfiguration();

        // then
        expect(underTest.registerConfirmPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
        expect(underTest.registerConfirmPopupConfiguration.actionConfirmationButtonName).toBe(conversionPopupActionsButtonName.confirmation);
        expect(underTest.registerConfirmPopupConfiguration.actionCancellationButtonName).toBe(conversionPopupActionsButtonName.cancellation);
        expect(underTest.registerConfirmPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.registerConfirmPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowRegisterConfirmPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('registerFixedBonusConfirmMessageCsv', message);
        expect(underTest.registerConfirmPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });

    it('Method setRegisterSuccessPopupConfiguration SHOULD set correct updateSuccessPopupConfiguration WHEN called', () => {
        // when
        underTest.setRegisterSuccessPopupConfiguration();

        // then
        expect(underTest.registerSuccessPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestAcceptedTitle);
        expect(underTest.registerSuccessPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.registerSuccessPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.registerSuccessPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.registerSuccessPopupConfiguration.messageWithInnerHtml).toBe(bonusUpdateMessages.registerSuccessMessage);
        expect(underTest.isShowRegisterSuccessPopup).toBeTruthy();
    });

    it('Method setRegisterFailPopupConfiguration SHOULD set correct registerFailPopupConfiguration WHEN called', () => {
        // given
        let error: any = new Response(new ResponseOptions());
        error.status = 400;
        error.error = new Error();
        error.error.errorMessage = 'error message';
        const message: { [key: string]: number | string } = {
            ['errorCode']: 400,
            ['errorMessage']: 'error message'
        };
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

        // when
        underTest.setRegisterFailPopupConfiguration(error);

        // then
        expect(underTest.registerFailPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestFailedTitle);
        expect(underTest.registerFailPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.registerFailPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.registerFailPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowRegisterFailPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('updateFailMessage', message);
        expect(underTest.registerFailPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });

    it('Method onFileChange SHOULD return correct data WHEN file type is CSV', () => {
        // given
        const mockFile = new File([''], 'filename', {type: 'text/csv'});
        underTest.files = [mockFile];
        const mockReader: FileReader = jasmine.createSpyObj('FileReader', ['readAsText', 'onloadend']);
        spyOn(window as any, 'FileReader').and.returnValue(mockReader);

        // when
        underTest.onFileChange(underTest.files);

        // then
        expect((window as any).FileReader).toHaveBeenCalled();
        expect(mockReader.readAsText).toHaveBeenCalledWith(mockFile);
    });
});

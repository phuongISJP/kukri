import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    BaseUpdateComponent,
    CampaignService,
    ConversionMassApprovalConditions,
    CountryService,
    ClosureTargetMonth,
    Item,
    ItemGroup,
    MonthlyClosureService,
    MomentService,
    PermissionService,
    LocalizationService,
    StaffAccountService,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    defaultPopupActionsButtonName, DateRangePickerService, conversionUpdateFailParamNames
} from '../../../app';

class MockCampaignService {
    getCampaigns(keyword: string, countryCode: string): Observable<any> {
        return null;
    }
}

class MockCountryService {
    getActiveCountries(): Observable<any> {
        return of([]);
    }

    getStaffCountryCode(): Observable<any> {
        return of('');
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
    getClosedMonths(): Observable<any> {
        return of([]);
    }
}

class MockPermissionService {
    hasPermission(param: string): Observable<any> {
        return of(null);
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of('');
    }
    localize( localizationString: string ): Observable<string> {
        return of( '' );
    }
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

const countries = [{ code: 'ID', name: 'Indonesia', zoneId: 'Asia/Jakarta' }, { code: 'MY', name: 'Malaysia', zoneId: 'Asia/Kuala_Lumpur' }];
const closedMonths: ClosureTargetMonth[] = [{ countryCode: 'ID', targetMonth: '2019-01' }, { countryCode: 'MY', targetMonth: '2019-06' }];

class MockDateRangePickerService {
}

describe('BaseUpdateComponent Test', () => {
    let underTest: BaseUpdateComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockPermissionService = new MockPermissionService();
    const mockLocalizationService = new MockLocalizationService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const localizedString = 'localizedString';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            ]
        });
    });

    beforeEach(inject([CampaignService, CountryService, MomentService,
        MonthlyClosureService, PermissionService, LocalizationService, StaffAccountService],
        (campaignService: CampaignService,
         countryService: CountryService,
         momentService: MomentService,
         monthlyClosureService: MonthlyClosureService,
         permissionService: PermissionService,
         localizationService: LocalizationService,
         staffAccountService: StaffAccountService,
         dateRangePickerService: DateRangePickerService
        ) => {
            underTest = new BaseUpdateComponent(campaignService, countryService, momentService,
                monthlyClosureService, permissionService, localizationService,
                staffAccountService, dateRangePickerService);
        }));

    it('Method init SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode = 'countryCode';
        spyOn(mockCountryService, 'getActiveCountries').and.returnValue(of(countries));
        spyOn(mockCountryService, 'getStaffCountryCode').and.returnValue(of(countryCode));
        spyOn(mockMonthlyClosureService, 'getClosedMonths').and.returnValue(of(closedMonths));
        spyOn(underTest, 'setLastDayOfClosedMonthBySelectedCountry').and.stub();
        spyOn(underTest, 'loadCampaigns').and.stub();

        // when
        underTest.init();

        // then
        expect(underTest.selectedCountryCode).toBe('countryCode');
        expect(underTest.countries).toEqual(countries);
        expect(underTest.closedMonths).toEqual(closedMonths);
        expect(underTest.setLastDayOfClosedMonthBySelectedCountry).toHaveBeenCalled();
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method init SHOULD set correct values for some variables WHEN error occurs', () => {
        // given
        spyOn(mockCountryService, 'getActiveCountries').and.returnValue(of(countries));
        spyOn(mockCountryService, 'getStaffCountryCode').and.returnValue(throwError('error'));
        spyOn(mockMonthlyClosureService, 'getClosedMonths').and.returnValue(of(closedMonths));
        spyOn(underTest, 'setLastDayOfClosedMonthBySelectedCountry').and.stub();
        spyOn(underTest, 'loadCampaigns').and.stub();

        // when
        underTest.init();

        // then
        expect(underTest.isFailed).toBeTruthy();
        expect(underTest.countries).toEqual([]);
        expect(underTest.selectedCountryCode).toBe('');
        expect(underTest.closedMonths).toEqual([]);
        expect(underTest.loadCampaigns).not.toHaveBeenCalled();
        expect(underTest.setLastDayOfClosedMonthBySelectedCountry).not.toHaveBeenCalled();
    });

    it( 'Method hasMassActionApproveCsvShowPermission SHOULD set hasPermissionOfActionApproveCsv correctly when called', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission').and.returnValue(of(true));

        // when
        underTest.hasMassActionApproveCsvShowPermission();

        // then

        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:confirmed_date_update_csv' );
        expect( underTest.hasPermissionOfActionApproveCsv ).toBeTruthy();
    } );

    it( 'Method hasAccess SHOULD set hasPermission and errorMessage correctly when called', () => {
        // given
        const permissionName = 'action_approval:campaign_closure';
        const errorMessage = 'errorMessage';
        spyOn(mockPermissionService, 'hasPermission').and.returnValue(of(true));

        // when
        underTest.hasAccess(permissionName, errorMessage);

        // then

        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:campaign_closure' );
        expect( underTest.hasPermission ).toBeTruthy();
    } );

    it('Method setLastDayOfClosedMonth SHOULD set lastDayOfClosedTargetMonth WHEN API call is successful', () => {
        // given
        const lastDayOfClosedTargetMonth = '2019-01-31';
        spyOn(mockMonthlyClosureService, 'getClosedMonths').and.returnValue(of(closedMonths));
        spyOn(mockMomentService, 'getEndDateOfMonthByGivenDate').and.returnValue(lastDayOfClosedTargetMonth);

        // when
        underTest.setLastDayOfClosedMonth();

        // then
        expect(mockMonthlyClosureService.getClosedMonths).toHaveBeenCalled();
        expect(mockMomentService.getEndDateOfMonthByGivenDate).toHaveBeenCalledWith('2019-01');
        expect(underTest.lastDayOfClosedTargetMonth).toBe(lastDayOfClosedTargetMonth);
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method setLastDayOfClosedMonth SHOULD set lastDayOfClosedTargetMonth WHEN error occurred', () => {
        // given
        const error = new Error();
        spyOn(mockMonthlyClosureService, 'getClosedMonths').and.returnValue(throwError(error));

        // when
        underTest.setLastDayOfClosedMonth();

        // then
        expect(mockMonthlyClosureService.getClosedMonths).toHaveBeenCalled();
        expect(underTest.isFailed).toBeTruthy();
    });

    it('Method setLastDayOfClosedMonthBySelectedCountry SHOULD set correct lastDayOfClosedTargetMonth WHEN called', () => {
        // given
        const lastDayOfClosedTargetMonth = '2019-01-31';
        underTest.selectedCountryCode = 'ID';
        underTest.closedMonths = closedMonths;
        spyOn(mockMomentService, 'getEndDateOfMonthByGivenDate').and.returnValue(lastDayOfClosedTargetMonth);

        // when
        underTest.setLastDayOfClosedMonthBySelectedCountry();

        // then
        expect(mockMomentService.getEndDateOfMonthByGivenDate).toHaveBeenCalled();
        expect(underTest.lastDayOfClosedTargetMonth).toBe(lastDayOfClosedTargetMonth);
    });

    it('Method loadCampaigns SHOULD set campaigns to campaignsForSelector WHEN API call is successful', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup('test', 1)];
        const countryCode = 'ID';
        underTest.selectedCountryCode = countryCode;
        spyOn(mockCampaignService, 'getCampaigns').and.returnValue(of(campaigns));

        // when
        underTest.loadCampaigns();

        // then
        expect(mockCampaignService.getCampaigns).toHaveBeenCalledWith('', countryCode);
        expect(underTest.campaignsForSelector).toBe(campaigns);
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.isCampaignLoading).toBeFalsy();
    });

    it('Method loadCampaigns SHOULD not set campaigns to campaignsForSelector WHEN error occurred and error instance is error', () => {
        // given
        const error: Error = new Error();
        const countryCode = 'ID';
        underTest.selectedCountryCode = countryCode;
        spyOn(mockCampaignService, 'getCampaigns').and.returnValue(throwError(error));

        // when
        underTest.loadCampaigns();

        // then
        expect(mockCampaignService.getCampaigns).toHaveBeenCalledWith('', countryCode);
        expect(underTest.campaignsForSelector).toEqual([]);
        expect(underTest.isFailed).toBeTruthy();
        expect(underTest.isCampaignLoading).toBeFalsy();
    });

    it('Method onCampaignChanged SHOULD set correct selectedCampaign WHEN selectedCampaign is not null', () => {
        // given
        const selectedCampaign: Item = new Item('test', 1);
        underTest.conditions = new ConversionMassApprovalConditions();

        // when
        underTest.onCampaignChanged(selectedCampaign);

        // then
        expect(underTest.selectedCampaign).toBe(selectedCampaign);
        expect(underTest.conditions.selectedCampaignId).toBe(1);
        expect(underTest.conditions.selectedCampaignName).toBe('test');
    });

    it('Method onCampaignChanged SHOULD set null WHEN selectedCampaign is null', () => {
        // given
        const selectedCampaign = null;
        underTest.conditions = new ConversionMassApprovalConditions();

        // when
        underTest.onCampaignChanged(selectedCampaign);

        // then
        expect(underTest.selectedCampaign).toBeNull();
        expect(underTest.conditions.selectedCampaignId).toBeNull();
        expect(underTest.conditions.selectedCampaignName).toBeNull();
    });

    it('Method onCountryChanged SHOULD set correct methods and set selectedCampaign to be null WHEN called', () => {
        // given
        spyOn(underTest, 'setLastDayOfClosedMonthBySelectedCountry').and.stub();
        spyOn(underTest, 'loadCampaigns').and.stub();
        underTest.selectedCampaign = new Item();

        // when
        underTest.onCountryChanged();

        // then
        expect(underTest.setLastDayOfClosedMonthBySelectedCountry).toHaveBeenCalled();
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.selectedCampaign).toBeNull();
    });

    it('Method onUploadFile SHOULD return correct data WHEN file type is CSV', () => {
        // given
        const mockFile = new File([''], 'filename', { type: 'text/csv' });
        underTest.files = [mockFile];
        const mockEvt = { target: { files: [mockFile] } };
        const mockReader: FileReader = jasmine.createSpyObj('FileReader', ['readAsText', 'onloadend']);
        spyOn(window as any, 'FileReader').and.returnValue(mockReader);

        // when
        underTest.onUploadFile(mockEvt);

        // then
        expect((window as any).FileReader).toHaveBeenCalled();
        expect(mockReader.readAsText).toHaveBeenCalledWith(mockFile);
    });

    it('Method setFailPopupConfiguration SHOULD set correct failPopupConfiguration WHEN called', () => {
        // given
        const error: any = {
            status: 400,
            error: { errorMessage: 'error message' }
        };
        const message: { [key: string]: string } = {
            [conversionUpdateFailParamNames.errorCode]: error.status,
            [conversionUpdateFailParamNames.errorMessage]: error.error.errorMessage
        };
        underTest.localizationUpdateFailMessage = 'localizationUpdateFailMessage';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

        // when
        underTest.setFailPopupConfiguration(error);

        // then
        expect(underTest.failPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestFailedTitle);
        expect(underTest.failPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.failPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.failPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowFailPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('localizationUpdateFailMessage', message);
        expect(underTest.failPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });

    it('Method setConfirmPopupConfiguration SHOULD set correct confirmPopupConfiguration WHEN called', () => {
        // given
        const message = of(localizedString);

        // when
        underTest.setConfirmPopupConfiguration(message);

        // then
        expect(underTest.confirmPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
        expect(underTest.confirmPopupConfiguration.actionConfirmationButtonName).toBe(conversionPopupActionsButtonName.confirmation);
        expect(underTest.confirmPopupConfiguration.actionCancellationButtonName).toBe(conversionPopupActionsButtonName.cancellation);
        expect(underTest.confirmPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.confirmPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowConfirmPopup).toBeTruthy();
        expect(underTest.confirmPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });

    it('Method setEmailCheckPopupConfigurationBase SHOULD set correct emailCheckPopupConfiguration WHEN called', () => {
        // given
        const message: { [key: string]: number | string } = {
            ['updateStaffEmailUrl']: 'http://localhost:8080/istools/s/account-setting'
        };
        underTest.localizationUpdateEmailMessage = 'updateEmailMessage';
        underTest.staffEmailUrl = '/s/account-setting';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

        // when
        underTest.setEmailCheckPopupConfigurationBase();

        // then
        expect(underTest.emailCheckPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
        expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.emailCheckPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowEmailCheckPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('updateEmailMessage', message);
        expect(underTest.emailCheckPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });

    it('Method setSuccessPopupConfiguration SHOULD set correct successPopupConfiguration WHEN called', () => {
        // given
        const updateSuccessMessage = 'updateSuccessMessage';

        // when
        underTest.setSuccessPopupConfiguration(updateSuccessMessage);

        // then
        expect(underTest.successPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestAcceptedTitle);
        expect(underTest.successPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.successPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.successPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.successPopupConfiguration.messageWithInnerHtml).toBe(updateSuccessMessage);
        expect(underTest.isShowSuccessPopup).toBeTruthy();
    });

    it('Method confirmUpdateProcessBase SHOULD call isShowConfirmPopup WHEN variation is true', () => {
        // given
        const doNext = () => { };
        underTest.isFailed = false;
        underTest.isShowConfirmPopup = true;
        const isConfirmed = true;
        spyOn(underTest, 'setFailPopupConfiguration').and.stub();

        // when
        underTest.confirmUpdateProcessBase(isConfirmed, of(''), doNext);

        // then
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.isShowConfirmPopup).toBeFalsy();
        expect(underTest.setFailPopupConfiguration).not.toHaveBeenCalled();
    });

    it('Method confirmUpdateProcessBase SHOULD call setFailPopupConfiguration method WHEN variation is true and success update', () => {
        // given
        const doNext = () => { };
        underTest.isFailed = false;
        underTest.isShowConfirmPopup = true;
        const isConfirmed = true;
        spyOn(underTest, 'setFailPopupConfiguration').and.stub();

        // when
        underTest.confirmUpdateProcessBase(isConfirmed, of(''), doNext);

        // then
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.isShowConfirmPopup).toBeFalsy();
        expect(underTest.setFailPopupConfiguration).not.toHaveBeenCalled();
    });

    it('Method confirmUpdateProcessBase SHOULD call setFailPopupConfiguration WHEN variation is true and error occurs', () => {
        // given
        const isConfirmed = true;
        const doNext = () => { };
        underTest.isFailed = false;
        underTest.isShowConfirmPopup = true;
        const error: any = {
            status: 400,
            error: new Error(),
            errorMessage: 'error message'
        };
        const message: { [key: string]: number | string } = {
            ['errorCode']: 400,
            ['errorMessage']: 'error message'
        };
        spyOn(underTest, 'setFailPopupConfiguration').and.stub();

        // when
        underTest.confirmUpdateProcessBase(isConfirmed, throwError(error), doNext);

        // then
        expect(underTest.isShowConfirmPopup).toBeFalsy();
        expect(underTest.isFailed).toBeTruthy();
        expect(underTest.setFailPopupConfiguration).toHaveBeenCalled();
    });

    it('Method updateBase SHOULD call setEmailCheckPopupConfigurationBase WHEN getEmail successfully', () => {
        // given
        const doNext = () => { };
        const email = 'staff@email.com';
        underTest.isFailed = false;
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(email));
        spyOn(underTest, 'setEmailCheckPopupConfigurationBase').and.stub();

        // when
        underTest.updateBase(doNext);

        // then
        expect(underTest.email).toBe(email);
        expect(underTest.setEmailCheckPopupConfigurationBase).not.toHaveBeenCalled();
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method updateBase SHOULD call setEmailCheckPopupConfigurationBase WHEN getEmail has empty email', () => {
        // given
        const doNext = () => { };
        const email = null;
        underTest.isFailed = false;
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(email));
        spyOn(underTest, 'setEmailCheckPopupConfigurationBase').and.stub();

        // when
        underTest.updateBase(doNext);

        // then
        expect(underTest.email).toBe('');
        expect(underTest.setEmailCheckPopupConfigurationBase).toHaveBeenCalled();
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method updateBase SHOULD not call setEmailCheckPopupConfigurationBase WHEN getEmail throw exception', () => {
        // given
        const doNext = () => { };
        const email = 'staff@email.com';
        underTest.isFailed = false;
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(throwError(new Error()));
        spyOn(underTest, 'setEmailCheckPopupConfigurationBase').and.stub();

        // when
        underTest.updateBase(doNext);

        // then
        expect(underTest.email).toBe('');
        expect(underTest.setEmailCheckPopupConfigurationBase).not.toHaveBeenCalled();
        expect(underTest.isFailed).toBeTruthy();
    });


    it('Method formatIds SHOULD set trim id in list WHEN called', () => {
        // given
        underTest.conditions.ids = ' 1 \n 2';

        // when
        underTest.formatIds();

        // then
        expect(underTest.conditions.ids).toBe('1\n2');
    });
});

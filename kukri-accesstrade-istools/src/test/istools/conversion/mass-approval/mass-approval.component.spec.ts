import { TestBed, inject } from '@angular/core/testing';
import { of, throwError } from 'rxjs'
import { env } from "../../../../environments/environment";
import {
	CountryService,
	CampaignService,
	MonthlyClosureService,
	MomentService,
	StaffAccountService,
	LocalizationService,
	ConversionService,
	conversionStatus,
	conversionUpdateMessages,
	conversionPopupTitleOptions,
	conversionPopupActionsButtonName,
	conversionPopupActionsButtonClass,
	defaultPopupActionsButtonName
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { MassApprovalComponent } from 'src/app/istools/conversion/mass-approval/mass-approval.component';

class MockCountryService {
};

class MockCampaignService {
};

class MockMonthlyClosureService {
};

class MockMomentService {
	getDateToday() {
	}
	formatDate() {
	}
};

class MockStaffAccountService {
	getLoginStaffEmail() {
	}
};

class MockLocalizationService {
	localizeWithParameters() {
	}
};

class MockConversionService {
	updateConversionStatus() {
	}
};

describe('MassApprovalComponent Test', () => {
	let underTest: MassApprovalComponent;
	const mockCountryService = new MockCountryService();
	const mockCampaignService = new MockCampaignService();
	const mockMonthlyClosureService = new MockMonthlyClosureService();
	const mockMomentService = new MockMomentService();
	const mockStaffAccountService = new MockStaffAccountService();
	const mockLocalizationService = new MockLocalizationService();
	const mockConversionService = new MockConversionService();

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [
				{ provide: CountryService, useValue: mockCountryService },
				{ provide: CampaignService, useValue: mockCampaignService },
				{ provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
				{ provide: MomentService, useValue: mockMomentService },
				{ provide: StaffAccountService, useValue: mockStaffAccountService },
				{ provide: LocalizationService, useValue: mockLocalizationService },
				{ provide: ConversionService, useValue: mockConversionService },
			]
		});
	});

	beforeEach(inject([CountryService, CampaignService, MonthlyClosureService,
		MomentService, StaffAccountService, LocalizationService, ConversionService],
		(countryService: CountryService,
			campaignService: CampaignService,
			monthlyClosureService: MonthlyClosureService,
			momentService: MomentService,
			staffAccountService: StaffAccountService,
			localizationService: LocalizationService,
			conversionService: ConversionService) => {
			underTest = new MassApprovalComponent(countryService, campaignService,
				monthlyClosureService, momentService, staffAccountService,
				localizationService, conversionService);
		}));

	it('Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is True', () => {
		// given
		underTest.isCountrySelectionEnabled = true;
		spyOn(underTest, 'getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths').and.stub();
		spyOn(underTest, 'setTodayAsDefault').and.stub();
		spyOn(underTest, 'setLastDayOfClosedMonth').and.stub();
		spyOn(underTest, 'loadCampaigns').and.stub();

		// when
		underTest.ngOnInit();

		// then
		expect(underTest.getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths).toHaveBeenCalled();
		expect(underTest.setTodayAsDefault).toHaveBeenCalled();
		expect(underTest.setLastDayOfClosedMonth).not.toHaveBeenCalled();
		expect(underTest.loadCampaigns).not.toHaveBeenCalled();
	});

	it('Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is False', () => {
		// given
		env.countryCode = "ID";
		underTest.isCountrySelectionEnabled = false;
		spyOn(underTest, 'getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths').and.stub();
		spyOn(underTest, 'setTodayAsDefault').and.stub();
		spyOn(underTest, 'setLastDayOfClosedMonth').and.stub();
		spyOn(underTest, 'loadCampaigns').and.stub();

		// when
		underTest.ngOnInit();

		// then
		expect(underTest.getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths).not.toHaveBeenCalled();
		expect(underTest.setLastDayOfClosedMonth).toHaveBeenCalled();
		expect(underTest.loadCampaigns).toHaveBeenCalledWith(env.countryCode);
		expect(underTest.setTodayAsDefault).toHaveBeenCalled();
	});

	it('Method confirmUpdateProcess SHOULD call setUpdateSuccessPopupConfiguration method WHEN isConfirmed is True and success update', () => {
		// given
		spyOn(mockConversionService, 'updateConversionStatus').and.returnValue(of('update result'));
		spyOn(underTest, 'setUpdateSuccessPopupConfiguration').and.stub();
		spyOn(underTest, 'setUpdateFailPopupConfiguration').and.stub();

		// when
		underTest.confirmUpdateProcess(true);

		// then
		expect(mockConversionService.updateConversionStatus).toHaveBeenCalled();
		expect(underTest.setUpdateSuccessPopupConfiguration).toHaveBeenCalled();
		expect(underTest.setUpdateFailPopupConfiguration).not.toHaveBeenCalled();
	});

	it('Method confirmUpdateProcess SHOULD call setUpdateFailPopupConfiguration method WHEN isConfirmed is True and error occurs', () => {
		// given
		spyOn(mockConversionService, 'updateConversionStatus').and.returnValue(throwError(new Error()));
		spyOn(underTest, 'setUpdateSuccessPopupConfiguration').and.stub();
		spyOn(underTest, 'setUpdateFailPopupConfiguration').and.stub();

		// when
		underTest.confirmUpdateProcess(true);

		// then
		expect(mockConversionService.updateConversionStatus).toHaveBeenCalled();
		expect(underTest.setUpdateSuccessPopupConfiguration).not.toHaveBeenCalled();
		expect(underTest.setUpdateFailPopupConfiguration).toHaveBeenCalled();
	});

	it('Method confirmUpdateProcess SHOULD not call any methods WHEN isConfirmed is False', () => {
		// given
		spyOn(mockConversionService, 'updateConversionStatus').and.returnValue(of('update result'));
		spyOn(underTest, 'setUpdateSuccessPopupConfiguration').and.stub();
		spyOn(underTest, 'setUpdateFailPopupConfiguration').and.stub();

		// when
		underTest.confirmUpdateProcess(false);

		// then
		expect(mockConversionService.updateConversionStatus).not.toHaveBeenCalled();
		expect(underTest.setUpdateSuccessPopupConfiguration).not.toHaveBeenCalled();
		expect(underTest.setUpdateFailPopupConfiguration).not.toHaveBeenCalled();
	});

	it('Method update SHOULD call set UpdateConfirmPopupConfiguration WHEN email exists', () => {
		// given
		const email: string = 'staff@email.com';
		spyOn(mockStaffAccountService, 'getLoginStaffEmail').and.returnValue(of(email));
		spyOn(underTest, 'setUpdateConfirmPopupConfiguration').and.stub();

		// when
		underTest.update();

		// then
		expect(underTest.email).toBe(email);
		expect(mockStaffAccountService.getLoginStaffEmail).toHaveBeenCalled();
		expect(underTest.setUpdateConfirmPopupConfiguration).toHaveBeenCalled();
	});

	it('Method update SHOULD call setUpdateConfirmPopupConfiguration method WHEN email not exists', () => {
		// given
		spyOn(mockStaffAccountService, 'getLoginStaffEmail').and.returnValue(of(null));
		spyOn(underTest, 'setEmailCheckPopupConfiguration').and.stub();

		// when
		underTest.update();

		// then
		expect(underTest.email).toBe('');
		expect(mockStaffAccountService.getLoginStaffEmail).toHaveBeenCalled();
		expect(underTest.setEmailCheckPopupConfiguration).toHaveBeenCalled();
	});

	it('Method update SHOULD not call any methods WHEN error occurs', () => {
		// given
		spyOn(mockStaffAccountService, 'getLoginStaffEmail').and.returnValue(throwError(new Error()));
		spyOn(underTest, 'setUpdateConfirmPopupConfiguration').and.stub();
		spyOn(underTest, 'setEmailCheckPopupConfiguration').and.stub();

		// when
		underTest.update();

		// then
		expect(mockStaffAccountService.getLoginStaffEmail).toHaveBeenCalled();
		expect(underTest.setUpdateConfirmPopupConfiguration).not.toHaveBeenCalled();
		expect(underTest.setEmailCheckPopupConfiguration).not.toHaveBeenCalled();
	});

	it('Method setTodayAsDefault SHOULD set selectedConfirmationDate correctly WHEN it called', () => {
		// given
		spyOn(mockMomentService, 'getDateToday').and.returnValue('2019-02-17');

		// when
		underTest.setTodayAsDefault();

		// then
		expect(underTest.conditions.selectedConfirmationDate).toBe('2019-02-17');
	});

	it('Method setUpdateConfirmPopupConfiguration SHOULD set correct updateConfirmPopupConfiguration WHEN it called', () => {
		// given
		let localizedString: "localizedString";
		underTest.conditions.selectedConversionStatus = conversionStatus.approved;
		underTest.conditions.selectedConfirmationDate = '2019-02-17';
		underTest.conditions.ids = '12|324|6789';
		underTest.email = 'staff@email.com';
		spyOn(underTest, 'convertToLongDateFormat').and.returnValue('Feb 17th, 2019');
		spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

		// when
		underTest.setUpdateConfirmPopupConfiguration();

		// then
		expect(underTest.updateConfirmPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
		expect(underTest.updateConfirmPopupConfiguration.actionConfirmationButtonName).toBe(conversionPopupActionsButtonName.confirmation);
		expect(underTest.updateConfirmPopupConfiguration.actionCancellationButtonName).toBe(conversionPopupActionsButtonName.cancellation);
		expect(underTest.updateConfirmPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
		expect(underTest.updateConfirmPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
		expect(underTest.isShowUpdateConfirmPopup).toBeTruthy();
		expect(underTest.updateConfirmPopupConfiguration.message).toBe(localizedString);
	});

	it('Method setEmailCheckPopupConfiguration SHOULD set correct emailCheckPopupConfiguration WHEN it called', () => {
		// given
		let localizedString: "localizedString";
		spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

		// when
		underTest.setEmailCheckPopupConfiguration();

		// then
		expect(underTest.emailCheckPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
		expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
		expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
		expect(underTest.emailCheckPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
		expect(underTest.isShowEmailCheckPopup).toBeTruthy();
		expect(underTest.emailCheckPopupConfiguration.message).toBe(localizedString);
	});

	it('Method setUpdateSuccessPopupConfiguration SHOULD set correct updateSuccessPopupConfiguration WHEN it called', () => {
		// when
		underTest.setUpdateSuccessPopupConfiguration();

		// then
		expect(underTest.updateSuccessPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestAcceptedTitle);
		expect(underTest.updateSuccessPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
		expect(underTest.updateSuccessPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
		expect(underTest.updateSuccessPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
		expect(underTest.updateSuccessPopupConfiguration.message).toBe(conversionUpdateMessages.updateSuccessMessage);
		expect(underTest.isShowUpdateSuccessPopup).toBeTruthy();
	});

	it('Method setUpdateFailPopupConfiguration SHOULD set correct updateFailPopupConfiguration WHEN it called', () => {
		// given
		let localizedString: "localizedString";
		let error = new Response(new ResponseOptions());

		spyOn(underTest, 'convertToLongDateFormat').and.returnValue('Feb 17th, 2019');
		spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

		// when
		underTest.setUpdateFailPopupConfiguration(error);

		// then
		expect(underTest.updateFailPopupConfiguration.title).toBe(conversionPopupTitleOptions.requestFailedTitle);
		expect(underTest.updateFailPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
		expect(underTest.updateFailPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
		expect(underTest.updateFailPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
		expect(underTest.isShowUpdateFailPopup).toBeTruthy();
		expect(underTest.updateFailPopupConfiguration.message).toBe(localizedString);
	});

});
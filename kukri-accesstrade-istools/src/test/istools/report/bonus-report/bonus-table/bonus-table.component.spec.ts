import {ChangeDetectorRef} from '@angular/core';
import {inject, TestBed} from '@angular/core/testing';
import {MatCheckboxChange, MatDialog, MatSelectChange} from '@angular/material';
import {Router} from '@angular/router';
import {Angular5Csv} from 'angular5-csv/dist/Angular5-csv';
import {Observable, of, throwError} from 'rxjs';
import {
    BonusProps, BonusReportConditions,
    BonusReportItem,
    bonusReportPopupActionsButtonClass,
    bonusReportPopupActionsButtonName,
    bonusReportPopupTitleOptions, BonusReportResponse,
    BonusTableComponent,
    conversionPopupActionsButtonClass,
    conversionPopupTitleOptions,
    defaultPopupActionsButtonName,
    LocalizationService,
    messageIgnoreApprove,
    messageIgnoreReject,
    MomentService, periodBase, ReportService,
    SharedFunctions,
    StaffAccountService
} from '../../../../../app';

class MockMomentService {
    getMomentStartDateOfThisMonth(): string {
        return '';
    }

    getDateToday(): string {
        return '';
    }

    formatDate(momentDate: any) {
        return '';
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of('');
    }
}

class MockReportService {
    getBonusReport(): Observable<BonusReportResponse> {
        return of(null);
    }
}

class MockSharedFunctions {

}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

const mockReportData = [
    {
        id: 1,
        campaignId: 100,
        siteId: 1001,
        confirmationTime: '2022-09-12 22:10:19',
        status: 'APPROVED',
        atBonus: 100,
        publisherBonus: 1000,
        merchantAgentBonus: 0,
        publisherAgentBonus: 0,
        bonusSettingId: 1,
        createdOn: '2022-02-12 00:10:22',
        createdBy: 'Cuong Nguyen'
    },
    {
        id: 2,
        campaignId: 100,
        siteId: 1001,
        confirmationTime: '2022-09-12 22:10:19',
        status: 'PENDING',
        atBonus: 100,
        publisherBonus: 1000,
        merchantAgentBonus: 0,
        publisherAgentBonus: 0,
        bonusSettingId: 3,
        createdOn: '2022-02-12 00:10:22',
        createdBy: 'Anthony'
    }
] as any;

class MockChangeDetectorRef {
}

class MockMatCheckboxChange {

}

describe('BonusTableComponent Test', () => {
    let underTest: BonusTableComponent;
    const mockMomentService = new MockMomentService();
    const mockLocalizationService = new MockLocalizationService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockReportService = new MockReportService();
    const mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    const mockSharedFunctions = new MockSharedFunctions();
    const mockChangeDetectorRef = new MockChangeDetectorRef();
    const mockEvent = new MockMatCheckboxChange();
    const localizedString = 'localizedString';
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: MomentService, useValue: mockMomentService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: StaffAccountService, useValue: mockStaffAccountService},
                {provide: ReportService, useValue: mockReportService},
                {provide: MatDialog, useValue: mockDialog},
                {provide: Router, useValue: mockRouter},
                {provide: SharedFunctions, useValue: mockSharedFunctions},
                {provide: ChangeDetectorRef, useValue: mockChangeDetectorRef},
                {provide: MatCheckboxChange, useValue: mockEvent}
            ]
        });
    });

    beforeEach(inject([MomentService, LocalizationService, StaffAccountService, ReportService, MatDialog, Router, SharedFunctions, ChangeDetectorRef],
        (
            momentService: MomentService,
            localizationService: LocalizationService,
            staffAccountService: StaffAccountService,
            reportService: ReportService,
            dialog: MatDialog,
            router: Router,
            fn: SharedFunctions,
            cdr: ChangeDetectorRef
        ) => {
            underTest = new BonusTableComponent(momentService, localizationService, staffAccountService, reportService, dialog, router, fn, cdr);
            underTest.bonusProps = new BonusProps();
            underTest.bonusProps.getConditions = () => {
                return {
                    fromDate: '2022-02-01',
                    toDate: '2022-02-28'
                };
            };
        }));

    it('Method ngOnInit SHOULD return selectedStatusLabels WHEN component is initialized', () => {
        // given
        underTest.bonusProps = new BonusProps();
        underTest.bonusProps.selectedStatusLabels = ['APPROVED', 'PENDING'];

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.selectedStatusLabels).toEqual(['APPROVED', 'PENDING']);
    });

    it('Method setFixedBonusReportData SHOULD return correct data WHEN called and data is not empty', () => {
        // given
        underTest.isFixedBonus = true;
        underTest.bonusItems = mockReportData;
        underTest.selectedStatusLabels = ['APPROVED', 'PENDING'];
        underTest.totalItems = 2;
        const expectedData = [
            mockReportData[0],
            mockReportData[1]
        ];

        // when
        underTest.setFixedBonusReportData();

        // then
        expect(underTest.totalItems).toEqual(2);
        expect(underTest.currentPageData).toEqual(expectedData);
    });

    it('Method setFixedBonusReportData SHOULD return correct data WHEN called and data not include items with REJECTED status', () => {
        // given
        underTest.bonusItems = mockReportData;
        underTest.selectedStatusLabels = ['REJECTED'];
        underTest.totalItems = 0;
        const expectedData = [];

        // when
        underTest.setFixedBonusReportData();

        // then
        expect(underTest.totalItems).toEqual(0);
        expect(underTest.currentPageData).toEqual(expectedData);
    });

    it('Method setConversionBonusReportData SHOULD return correct data WHEN called and bonus total items is not empty', () => {
        // given
        underTest.bonusItems = mockReportData;
        underTest.totalItems = 2;
        const expectedData = [
            mockReportData[0],
            mockReportData[1]
        ];

        // when
        underTest.setConversionBonusReportData();

        // then
        expect(underTest.currentPageData).toEqual(expectedData);
        expect(underTest.totalItems).toEqual(2);
    });

    it('Method setConversionBonusReportData SHOULD return correct data WHEN called and bonus total items is empty', () => {
        // given
        underTest.bonusItems = [];
        underTest.totalItems = 0;
        const expectedData = [];

        // when
        underTest.setConversionBonusReportData();

        // then
        expect(underTest.currentPageData).toEqual(expectedData);
        expect(underTest.totalItems).toEqual(0);
    });

    it('Method toggleSelectStatus SHOULD add status to selectedStatusLabels WHEN status is not in selectedStatusLabels', () => {
        // given
        underTest.selectedStatusLabels = ['APPROVED'];
        const status = 'PENDING';
        const mockEvent = new MatCheckboxChange();
        mockEvent.checked = true;
        const expectedData = ['APPROVED', 'PENDING'];
        spyOn(underTest, 'setFixedBonusReportData').and.stub();

        // when
        underTest.toggleSelectStatus(status, mockEvent);

        // then
        expect(mockEvent.checked).toBeTruthy();
        expect(underTest.selectedStatusLabels).toEqual(expectedData);
        expect(underTest.setFixedBonusReportData).toHaveBeenCalled();
    });

    it('Method toggleSelectStatus SHOULD remove status from selectedStatusLabels WHEN status is in selectedStatusLabels', () => {
        // given
        underTest.selectedStatusLabels = ['APPROVED', 'PENDING'];
        const status = 'APPROVED';
        const expectedData = ['PENDING'];
        const mockEvent = new MatCheckboxChange();
        mockEvent.checked = false;
        spyOn(underTest, 'setFixedBonusReportData').and.stub();

        // when
        underTest.toggleSelectStatus(status, mockEvent);

        // then
        expect(mockEvent.checked).toBeFalsy();
        expect(underTest.selectedStatusLabels).toEqual(expectedData);
        expect(underTest.setFixedBonusReportData).toHaveBeenCalled();
    });

    it('Method toggleCheckbox SHOULD add item to selectedItems WHEN item is not in selectedItems', () => {
        // given
        underTest.selectedItems = [];
        const item = mockReportData[0];
        const mockEvent = new MatCheckboxChange();
        mockEvent.checked = true;
        const expectedData = [item];

        // when
        underTest.toggleCheckbox(item, mockEvent);

        // then
        expect(mockEvent.checked).toBeTruthy();
        expect(underTest.selectedItems).toEqual(expectedData);
    });

    it('Method toggleCheckbox SHOULD remove item to selectedItems WHEN item is not in selectedItems', () => {
        // given
        underTest.selectedItems = [mockReportData[0], mockReportData[1]];
        const item = mockReportData[0];
        const mockEvent = new MatCheckboxChange();
        mockEvent.checked = false;
        const expectedData = [mockReportData[1]];

        // when
        underTest.toggleCheckbox(item, mockEvent);

        // then
        expect(mockEvent.checked).toBeFalsy();
        expect(underTest.selectedItems).toEqual(expectedData);
    });

    it('Method selectAll SHOULD add items to selectedItems exclude items exits in list WHEN called', () => {
        // given
        underTest.selectedItems = [];
        underTest.currentPageData = [mockReportData[0], mockReportData[1]];
        const mockEvent = new MatCheckboxChange();
        mockEvent.checked = true;
        const expectedData = [mockReportData[0], mockReportData[1]];
        spyOn(underTest, 'existsItems').and.stub();


        // when
        underTest.selectAll(mockEvent);

        // then
        expect(underTest.selectedItems).toEqual(expectedData);
        expect(underTest.existsItems).toHaveBeenCalledTimes(2);
        expect(mockEvent.checked).toBeTruthy();
    });

    it('Method selectAll SHOULD remove all items from selectedItems WHEN called', () => {
        // given
        underTest.selectedItems = [mockReportData[0], mockReportData[1]];
        underTest.currentPageData = [mockReportData[0], mockReportData[1]];
        const mockEvent = new MatCheckboxChange();
        mockEvent.checked = false;
        const expectedData = [];

        // when
        underTest.selectAll(mockEvent);

        // then
        expect(underTest.selectedItems).toEqual(expectedData);
        expect(underTest.existsItems).toBeTruthy();
        expect(mockEvent.checked).toBeFalsy();
    });

    it('Method pageChanged SHOULD call setPage WHEN called', () => {
        // given
        underTest.currentPageSize = 10;
        const event = {currentPage: 2};
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'resetSelectedItems').and.stub();
        spyOn(underTest, 'setToItem').and.stub();
        spyOn(underTest, 'getCurrentPageData').and.stub();

        // when
        underTest.pageChanged(event);

        // then
        expect(underTest.setPage).toHaveBeenCalledWith(2);
        expect(underTest.fromItem).toEqual(11);
        expect(underTest.toItem).toEqual(20);
        expect(underTest.resetSelectedItems).toHaveBeenCalled();
        expect(underTest.setToItem).toHaveBeenCalled();
    });

    it('Method getCurrentPageData SHOULD call API to get bonus report WHEN called', () => {
        // given
        const conditions = createBonusReportConditions(periodBase.confirmationDate);
        conditions.bonusTypes = 'FIXED';
        conditions.selectedBonusType = 'FIXED';
        const zoneId = 'Asia/Ho_Chi_Minh';
        underTest.bonusProps.zoneId = zoneId;
        const bonusItems: BonusReportItem[] = [new BonusReportItem(), new BonusReportItem()];
        const bonusTotalCount = 2;
        const bonusReportResponse = new BonusReportResponse();
        bonusReportResponse.reports = bonusItems;
        bonusReportResponse.totalCount = bonusTotalCount;

        // underTest.fixedBonusItems = bonusReportResponse.reports;
        // underTest.fixedBonusTotalCount = bonusReportResponse.totalCount;
        spyOn(mockReportService, 'getBonusReport').and.returnValue(of(bonusReportResponse));

        // when
        underTest.getCurrentPageData(conditions);

        // then
        expect(mockReportService.getBonusReport).toHaveBeenCalledWith(conditions, zoneId);
        expect(underTest.currentPageData).toEqual(bonusReportResponse.reports);
        expect(underTest.totalItems).toEqual(bonusReportResponse.totalCount);
    });

    it('Method pageSizesChanged SHOULD change the current page size WHEN called', () => {
        // given
        underTest.currentPageSize = 50;
        const mockEvent = new MatSelectChange(null, 10);
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'setToItem').and.stub();

        // when
        underTest.pageSizesChanged(mockEvent);

        // then
        expect(underTest.setPage).toHaveBeenCalledWith(1);
        expect(underTest.fromItem).toEqual(1);
        expect(underTest.toItem).toEqual(10);
        expect(underTest.setToItem).toHaveBeenCalled();
    });

    it('Method handleMultiUpdateStatus SHOULD call handleUpdate WHEN called with action REJECT and currently selected items have status APPROVED', () => {
        // given
        underTest.selectedItems = [mockReportData[0]];
        spyOn(underTest, 'confirmUpdate').and.stub();

        // when
        underTest.handleMultiUpdateStatus('REJECTED');

        // then
        expect(underTest.bonusCount).toEqual(1);
        expect(underTest.confirmUpdate).toHaveBeenCalled();
    });

    it('Method handleMultiUpdateStatus SHOULD call handleUpdate WHEN called with action APPROVE and currently selected items have status PENDING', () => {
        // given
        underTest.selectedItems = [mockReportData[1]];
        spyOn(underTest, 'confirmUpdate').and.stub();

        // when
        underTest.handleMultiUpdateStatus('APPROVED');

        // then
        expect(underTest.bonusCount).toEqual(1);
        expect(underTest.confirmUpdate).toHaveBeenCalled();
    });

    it('Method handleMultiUpdateStatus SHOULD not call handleUpdate and show an alert message WHEN Approve selected items with status APPROVED', () => {
        // given
        underTest.selectedItems = [mockReportData[0]];
        underTest.alertSwitch = false;
        underTest.messageForCannotUpdateStatus = messageIgnoreApprove;

        // when
        underTest.handleMultiUpdateStatus('APPROVED');

        // then
        expect(underTest.alertSwitch).toBeTruthy();
        expect(underTest.messageForCannotUpdateStatus).toEqual(messageIgnoreApprove);
    });

    it('Method handleMultiUpdateStatus SHOULD not call handleUpdate and show an alert message WHEN Reject selected items with status REJECTED', () => {
        // given
        const item = new BonusReportItem();
        item.status = 'REJECTED';
        underTest.selectedItems = [item];
        underTest.alertSwitch = false;
        underTest.messageForCannotUpdateStatus = messageIgnoreReject;

        // when
        underTest.handleMultiUpdateStatus('REJECTED');

        // then
        expect(underTest.alertSwitch).toBeTruthy();
        expect(underTest.messageForCannotUpdateStatus).toEqual(messageIgnoreReject);
    });

    it('Method confirmUpdate SHOULD call setUpdateConfirmPopupConfiguration and email WHEN email exists', () => {
        // given
        const email = 'staff@email.com';
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(email));
        spyOn(underTest, 'setUpdateConfirmPopupConfiguration').and.stub();

        // when
        underTest.confirmUpdate();

        // then
        expect(underTest.email).toBe(email);
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setUpdateConfirmPopupConfiguration).toHaveBeenCalled();
    });

    it('Method confirmUpdate SHOULD call setEmailCheckPopupConfiguration method WHEN email does not exists', () => {
        // given
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(of(undefined));
        spyOn(underTest, 'setEmailCheckPopupConfiguration').and.stub();

        // when
        underTest.confirmUpdate();

        // then
        expect(underTest.email).toEqual(undefined);
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setEmailCheckPopupConfiguration).toHaveBeenCalled();
    });

    it('Method confirmUpdate SHOULD not call any methods WHEN error occurs', () => {
        // given
        spyOn(mockStaffAccountService, 'getEmail').and.returnValue(throwError(new Error()));
        spyOn(underTest, 'setUpdateConfirmPopupConfiguration').and.stub();
        spyOn(underTest, 'setEmailCheckPopupConfiguration').and.stub();

        // when
        underTest.confirmUpdate();

        // then
        expect(underTest.isFailed).toBeTruthy();
        expect(mockStaffAccountService.getEmail).toHaveBeenCalled();
        expect(underTest.setUpdateConfirmPopupConfiguration).not.toHaveBeenCalled();
        expect(underTest.setEmailCheckPopupConfiguration).not.toHaveBeenCalled();
    });

    it('Method exportBonusReport SHOULD export bonus report to excel file WHEN called with params XLSX', () => {
        // given
        const fileType = 'xlsx';
        const fromDate = '2022-02-01';
        const toDate = '2022-02-28';
        const fileName = `BonusReport_${fromDate}_${toDate}`;
        const data = [
            {header1: 'value1'},
            {header2: 'value2'},
            {header3: 'value3'}
        ];
        spyOn(underTest, 'getDataForExport').and.returnValue(data);
        spyOn(underTest, 'excelFile').and.returnValues(of(data, fileName));
        spyOn(underTest.bonusProps, 'getConditions').and.returnValue({fromDate, toDate});

        // when
        underTest.exportBonusReport(fileType);

        // then
        expect(fileType).toBe('xlsx');
        expect(fileName).toBe(`BonusReport_${fromDate}_${toDate}`);
        expect(underTest.excelFile).toHaveBeenCalledWith(data, fileName);
        expect(underTest.getDataForExport).toHaveBeenCalled();
    });

    it('Method exportBonusReport SHOULD export bonus report to csv file WHEN called with params csv', () => {
        // given
        const fileType = 'csv';
        const fromDate = '2022-02-01';
        const toDate = '2022-02-28';
        const fileName = `BonusReport_${fromDate}_${toDate}`;

        const data = [
            {header1: 'value1'},
            {header2: 'value2'},
            {header3: 'value3'}
        ];

        const options = {headers: Object.keys(data[0])};
        const csvData = new Angular5Csv(data, fileName, options);
        spyOn(underTest, 'getDataForExport').and.returnValue(data);
        spyOn(underTest.bonusProps, 'getConditions').and.returnValue({fromDate, toDate});

        // when
        underTest.exportBonusReport(fileType);

        // then
        expect(fileType).toBe('csv');
        expect(fileName).toBe(`BonusReport_${fromDate}_${toDate}`);
        expect(underTest.getDataForExport).toHaveBeenCalled();
        expect(csvData).toBeDefined();
    });

    it( "Method getDataForExport SHOULD return data for export WHEN isFixedBonus is true", () => {
        // given
        underTest.bonusItems = mockReportData;
        underTest.isFixedBonus = true;
        const expected = [
            {
                'Bonus ID': 1,
                'Campaign ID': 100,
                'Site ID': 1001,
                'Confirmation Date': '2022-09-12 22:10:19',
                Status: 'APPROVED',
                'AT Bonus': 100,
                'Publisher Bonus': 1000,
                'Merchant Agent Bonus': '--',
                'Publisher Agent Bonus': '--',
                'Bonus Setting ID': 1
            },
            {
                'Bonus ID': 2,
                'Campaign ID': 100,
                'Site ID': 1001,
                'Confirmation Date': '2022-09-12 22:10:19',
                Status: 'PENDING',
                'AT Bonus': 100,
                'Publisher Bonus': 1000,
                'Merchant Agent Bonus': '--',
                'Publisher Agent Bonus': '--',
                'Bonus Setting ID': 3
            }
        ];

        // when
        const actual = underTest.getDataForExport();

        // then
        expect(actual).toEqual(expected);
    });

    it( "Method getDataForExport SHOULD return data for export WHEN isFixedBonus is false", () => {
        // given
        underTest.bonusItems = mockReportData;
        underTest.isFixedBonus = false
        const expected = [
            {
                "Conversion ID": 1,
                "Campaign ID": 100,
                "Site ID": 1001,
                "Confirmation Date": "2022-09-12 22:10:19",
                "Status": "APPROVED",
                "AT Bonus": 100,
                "Publisher Bonus": 1000,
                "Merchant Agent Bonus": "--",
                "Publisher Agent Bonus": "--",
                "Bonus Setting ID": 1
            },
            {
                "Conversion ID": 2,
                "Campaign ID": 100,
                "Site ID": 1001,
                "Confirmation Date": "2022-09-12 22:10:19",
                "Status": "PENDING",
                "AT Bonus": 100,
                "Publisher Bonus": 1000,
                "Merchant Agent Bonus": "--",
                "Publisher Agent Bonus": "--",
                "Bonus Setting ID": 3
            }
        ];

        // when
        const actual = underTest.getDataForExport();

        // then
        expect( actual ).toEqual( expected );
    } );

    it( "Method setEmailCheckPopupConfiguration SHOULD set correct emailCheckPopupConfiguration WHEN called", () => {
        // given
        const message: { [key: string]: number | string } = {
            ['updateStaffEmailUrl']: 'http://localhost:8080/istools/s/account-setting'
        };
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of('localizedString'));

        // when
        underTest.setEmailCheckPopupConfiguration();

        // then
        expect(underTest.emailCheckPopupConfiguration.title).toBe(conversionPopupTitleOptions.updateTitle);
        expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonName).toBe(defaultPopupActionsButtonName.confirmation);
        expect(underTest.emailCheckPopupConfiguration.actionConfirmationButtonClass).toBe(conversionPopupActionsButtonClass.xsW30);
        expect(underTest.emailCheckPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowEmailCheckPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('updateEmailMessage', message);
        expect(underTest.emailCheckPopupConfiguration.messageWithInnerHtml).toBe('localizedString');
    });

    it('Method setUpdateConfirmPopupConfiguration SHOULD set correct updateConfirmPopupConfiguration WHEN called', () => {
        // given
        underTest.bonusCount = 5;
        underTest.email = 'staff@email.com';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));
        const message: { [key: string]: number | string } = {
            ['bonusCount']: 5,
            ['email']: 'staff@email.com'
        };

        // when
        underTest.setUpdateConfirmPopupConfiguration();

        // then
        expect(underTest.multiUpdateStatusConfirmPopupConfiguration.title).toBe(bonusReportPopupTitleOptions.updateTitle);
        expect(underTest.multiUpdateStatusConfirmPopupConfiguration.actionConfirmationButtonName).toBe(bonusReportPopupActionsButtonName.confirmation);
        expect(underTest.multiUpdateStatusConfirmPopupConfiguration.actionCancellationButtonName).toBe(bonusReportPopupActionsButtonName.cancellation);
        expect(underTest.multiUpdateStatusConfirmPopupConfiguration.actionConfirmationButtonClass).toBe(bonusReportPopupActionsButtonClass.xsW30);
        expect(underTest.multiUpdateStatusConfirmPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.isShowUpdateConfirmPopup).toBeTruthy();
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith('updateBonusConfirmMessage', message);
        expect(underTest.multiUpdateStatusConfirmPopupConfiguration.messageWithInnerHtml).toBe(localizedString);
    });

    it('Method setPage SHOULD set correct page WHEN called and bonusType is Fixed Bonus', () => {
        // given
        const page = 2;
        underTest.isFixedBonus = true;
        spyOn(underTest, 'setFixedBonusReportData').and.stub();

        // when
        underTest.setPage(page);

        // then
        expect(underTest.currentPage).toBe(page);
        expect(underTest.setFixedBonusReportData).toHaveBeenCalled();
    });

    it('Method setPage SHOULD set correct page WHEN called and bonusType is Conversion Bonus', () => {
        // given
        const page = 2;
        underTest.isFixedBonus = false;
        spyOn(underTest, 'setConversionBonusReportData').and.stub();

        // when
        underTest.setPage(page);

        // then
        expect(underTest.currentPage).toBe(page);
        expect(underTest.setConversionBonusReportData).toHaveBeenCalled();
    });

    it('Method setToItem SHOULD set toItem equals totalItems if totalItems less than toItem WHEN called', () => {
        // given
        underTest.totalItems = 10;
        underTest.toItem = 20;

        // when
        underTest.setToItem();

        // then
        expect(underTest.toItem).toBe(underTest.totalItems);
    });

    it('Method setToItem SHOULD do nothing if totalItems greater than toItem WHEN called', () => {
        // given
        underTest.totalItems = 20;
        underTest.toItem = 10;

        // when
        underTest.setToItem();

        // then
        expect(underTest.toItem).toBe(10);
    });

    it('Method resetSelectedItems SHOULD reset selectedItems to empty WHEN called', () => {
        // given
        underTest.selectedItems = [mockReportData[0], mockReportData[1]];

        // when
        underTest.resetSelectedItems();

        // then
        expect(underTest.selectedItems).toEqual([]);
    });

    it('Method allChecked SHOULD return true if selectedItems length equals bonusItems length WHEN called', () => {
        // given
        underTest.selectedItems = [mockReportData[0], mockReportData[1]];
        underTest.bonusItems = [mockReportData[0], mockReportData[1]];
        spyOn(underTest, 'allChecked').and.returnValue(of(true));

        // when
        const actual = underTest.allChecked();

        // then
        expect(actual).toBeTruthy();
    });

    it('Method allChecked SHOULD return false if selectedItems length not equals bonusItems length WHEN called', () => {
        // given
        underTest.selectedItems = [mockReportData[0]];
        underTest.bonusItems = [mockReportData[0], mockReportData[1]];

        // when
        const actual = underTest.allChecked();

        // then
        expect(actual).toBeFalsy();
    });

    it('Method isIndeterminate SHOULD return true if selectedItems length not equals 0 and selectedItems length not equals bonusItems length WHEN called', () => {
        // given
        underTest.selectedItems = [mockReportData[0]];
        underTest.bonusItems = [mockReportData[0], mockReportData[1]];

        // when
        const actual = underTest.isIndeterminate();

        // then
        expect(actual).toBeTruthy();
    });

    it('Method isIndeterminate SHOULD return false if selectedItems length equals 0 WHEN called', () => {
        // given
        underTest.selectedItems = [];
        underTest.bonusItems = [mockReportData[0], mockReportData[1]];

        // when
        const actual = underTest.isIndeterminate();

        // then
        expect(actual).toBeFalsy();
    });

    it('Method existsItems SHOULD return true WHEN item was selected', () => {
        // given
        spyOn(underTest, 'existsItems').and.returnValue(true);
        const index = 0;
        const item = mockReportData[0];
        underTest.selectedItems = [mockReportData[0]];
        underTest.selectedItems[index] = mockReportData[0];

        // when
        const actual = underTest.existsItems(item);

        // then
        expect(actual).toBeTruthy();
    });

    it('Method existsItems SHOULD return false WHEN item was not selected', () => {
        // given
        spyOn(underTest, 'existsItems').and.returnValue(false);
        const item = mockReportData[1];
        underTest.selectedItems = [mockReportData[0]];

        // when
        const actual = underTest.existsItems(item);

        // then
        expect(actual).toBeFalsy();
    });

    it('Method existsLabel SHOULD return true WHEN status label was selected', () => {
        // given
        spyOn(underTest, 'existsLabel').and.returnValue(true);
        const index = 0;
        const label = mockReportData[0].status;
        underTest.selectedStatusLabels = [mockReportData[0].status];
        underTest.selectedStatusLabels[index] = mockReportData[0].status;

        // when
        const actual = underTest.existsLabel(label);

        // then
        expect(actual).toBeTruthy();
    });

    it('Method existsLabel SHOULD return false WHEN status label was not selected', () => {
        // given
        spyOn(underTest, 'existsLabel').and.returnValue(false);
        const label = mockReportData[1].status;
        underTest.selectedStatusLabels = [mockReportData[0].status];

        // when
        const actual = underTest.existsLabel(label);

        // then
        expect(actual).toBeFalsy();
    });

    it('Method openMapping SHOULD open mapping page WHEN called', () => {
        // given
        const bonusId = 1;
        const targetLink = '#/istools/report/bonus/mapping/' + bonusId;
        spyOn(window, 'open').and.stub();

        // when
        underTest.openMapping(bonusId);

        // then
        expect(window.open).toHaveBeenCalledWith(targetLink, '_blank');
    });

    function createBonusReportConditions(confirmationDate: string): BonusReportConditions {
        const conditions = new BonusReportConditions('2018-01-01', '2018-01-31');
        conditions.selectedPeriodBase = confirmationDate;
        return conditions;
    }
});

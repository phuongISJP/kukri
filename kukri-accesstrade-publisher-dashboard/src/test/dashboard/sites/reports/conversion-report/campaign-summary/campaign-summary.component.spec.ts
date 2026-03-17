import { inject, TestBed } from '@angular/core/testing';

import { Observable, of, throwError } from 'rxjs';

import {
    CampaignSummary,
    ConfirmDialogComponent,
    ConversionReportConditions,
    ConversionReportDetails,
    CountryService,
    DownloadConfirmationModalComponent,
    FileService,
    LocalizationService,
    localStorageName,
    PublisherAccountService,
    ReportService,
    SiteService
} from 'src/app';
import {
    CampaignSummaryComponent
} from 'src/app/dashboard/sites/reports/conversion-report/campaign-summary/campaign-summary.component';
import { AlertsService } from 'src/app/shared';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../../app/store/app.state';
import { MatDialog } from "@angular/material/dialog";

class MockReportService {

    getConversionReport() {
    }

    getConversionCampaignSummaryReport() {
    }

    requestConversionReportForAsyncExport() {
    }

    onTriggerCampaignSummary() { }

    exportConversionReportData() { }

    setCampaignDetail(details: any) {
    }

    handleExportErrorDetection(error: any, callback: (isConversionLimitError: boolean) => void): void {
        // Mock implementation for testing error handling
        if (error.name === 'TimeoutError') {
            callback(false);
        } else if (error.name === 'HttpErrorResponse') {
            callback(false);
        } else {
            callback(false);
        }
    }

    handleExportErrorDetectionObservable(error: any): Observable<boolean> {
        return of(false); 
    }

    handleExportTimeoutDetection(error: any, callback: (isTimeoutError: boolean) => void): void {
        // Mock implementation for testing timeout error handling
        if (error.name === 'TimeoutError') {
            callback(true);
        } else {
            callback(false);
        }
    }

}


class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        // Return specific localized strings for download dialog tests
        if (localizationString === 'downloadAllTitle') {
            return of('');
        }
        if (localizationString === 'downloadAllSubtitle') {
            return of('');
        }
        return of('');
    }
    localize(_localizationString: string): string {
        return '';
    }
}

class MockCountryService {
    isPendingFormerchantPayment() { }
    isMerchantPaymentApprovedEnable() { }
    loadZoneId() { }
    getZoneId(): Observable<string> {
        return of('test-zone-id');
    }
}

class MockFileService {
    downloadCSVFile(data: any, filename: string): void {
        // Mock implementation for testing
    }
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockDialog {
    open(component: any, config?: any): any {
        return {
            componentInstance: {
                confirmed: { subscribe: () => {} },
                cancelled: { subscribe: () => {} }
            },
            close: () => {}
        };
    }
}

class MockPublisherAccountService {
    getEmail(): Observable<string> {
        return of('');
    }
}

class MockStore {
    dispatch() {
    }
    select() {
        return of(null);
    }
}

class MockAlertsService {
    showSuccess(): void { }
    showError(): void { }
}

describe('Test CampaignSummaryComponent: ', () => {
    let underTest: CampaignSummaryComponent;
    const mockReportService: MockReportService = new MockReportService();
    const mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockDialog = new MockDialog();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockStore = new MockStore();
    const mockFileService = new MockFileService();
    const mockAlertsService = new MockAlertsService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: Store, useValue: mockStore },
                { provide: FileService, useValue: mockFileService },
                { provide: AlertsService, useValue: mockAlertsService },
            ]
        });
    });

    beforeEach(inject([SiteService, ReportService, LocalizationService, CountryService, MatDialog, PublisherAccountService, Store, FileService, AlertsService],
        (
            siteService: SiteService,
            reportService: ReportService,
            localizationService: LocalizationService,
            countryService: CountryService,
            dialog: MatDialog,
            publisherAccountService: PublisherAccountService,
            store: Store<AppState>,
            fileService: FileService,
            alertService: AlertsService,
        ) => {
            underTest = new CampaignSummaryComponent(
                reportService,
                siteService,
                countryService,
                localizationService,
                dialog,
                publisherAccountService,
                store,
                fileService,
                alertService,
            );
        }));

    it('Method ngOnInit SHOULD set correct data when called', () => {
        // given
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();
        spyOn(mockReportService, 'onTriggerCampaignSummary').and.returnValue(of(true));

        // when
        underTest.ngOnInit();

        // then
        expect(mockReportService.onTriggerCampaignSummary).toHaveBeenCalled();
        expect(underTest.loadZoneId).toHaveBeenCalled();
        expect(underTest.setPage).toHaveBeenCalled();
    });

    it('Method setCurrentPageData SHOULD set correct conversion campaign summary reports and call method setPagination when get conversions report successfully', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.page = 1;
        underTest.conditions.limit = 10;
        const conversion1: CampaignSummary = createConversionCampaignSummary(123);
        const conversion2: CampaignSummary = createConversionCampaignSummary(412);
        const conversionReportItems: CampaignSummary[] = [conversion1, conversion2];
        const totalReward = 535;
        const totalConversionsCount = 250;
        const isPostbackEnabled = false;
        const campaignCount = 2;
        const expected: ConversionReportDetails = new ConversionReportDetails(conversionReportItems, totalReward, totalConversionsCount, isPostbackEnabled, campaignCount, 'USD');

        const response: Observable<any> = of(expected);
        spyOn(localStorage, 'setItem').and.stub();
        spyOn(mockReportService, 'getConversionCampaignSummaryReport').and.returnValue(response);
        spyOn(mockSiteService, 'getCurrentSiteId').and.stub();
        spyOn(underTest, 'setPagination').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.data).toEqual(conversionReportItems);
        expect(underTest.currentPageData).toEqual(conversionReportItems);
        expect(underTest.allItemsCount).toEqual(campaignCount);
        expect(underTest.isPostbackEnabled).toEqual(isPostbackEnabled);
        expect(underTest.setPagination).toHaveBeenCalled();
        expect(localStorage.setItem).toHaveBeenCalledWith(localStorageName.conversionReport, JSON.stringify(underTest.conditions));
    });

    it('Method onDownloadAll SHOULD open download confirmation dialog and emit downloadAllReport when confirmed', (done) => {
        // given
        underTest.email = 'test@email.com';
        underTest.campaignCount = 1;
        const dialogRef: any = {
            componentInstance: {
                confirmed: { subscribe: (cb: Function) => { cb(); return { unsubscribe() { } }; } },
                cancelled: { subscribe: (_cb: Function) => ({ unsubscribe() { } }) }
            },
            close: jasmine.createSpy('close'),
        };
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        spyOn(underTest.downloadAllReport, 'emit').and.stub();

        // when
        underTest.onDownloadAll();

        // then - wait for async localization calls to complete
        setTimeout(() => {
            expect(mockDialog.open).toHaveBeenCalledWith(DownloadConfirmationModalComponent, {
                data: {
                    isDownloadAll: true,
                    modalSubtitle: '',
                    email: underTest.email,
                },
                width: '490px',
                maxWidth: '90vw',
                disableClose: false,
                panelClass: 'download-confirmation-dialog',
            });
            expect(underTest.downloadAllReport.emit).toHaveBeenCalled();
            done();
        }, 0);
    });

    it('Method onDownloadAll SHOULD open download confirmation dialog and not emit downloadAllReport when canceled', (done) => {
        // given
        underTest.email = 'test@email.com';
        underTest.campaignCount = 1;
        const dialogRef: any = {
            componentInstance: {
                confirmed: { subscribe: (_cb: Function) => ({ unsubscribe() { } }) },
                cancelled: { subscribe: (cb: Function) => { cb(); return { unsubscribe() { } }; } }
            },
            close: jasmine.createSpy('close'),
        };
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        spyOn(underTest.downloadAllReport, 'emit').and.stub();

        // when
        underTest.onDownloadAll();

        // then - wait for async localization calls to complete
        setTimeout(() => {
            expect(mockDialog.open).toHaveBeenCalledWith(DownloadConfirmationModalComponent, {
                data: {
                    isDownloadAll: true,
                    modalSubtitle: '',
                    email: underTest.email,
                },
                width: '490px',
                maxWidth: '90vw',
                disableClose: false,
                panelClass: 'download-confirmation-dialog',
            });
            expect(underTest.downloadAllReport.emit).not.toHaveBeenCalled();
            done();
        }, 0);
    });

    it('Method onSendLink SHOULD set update isLoading and emit downloadAllReport when called', () => {
        // given
        underTest.isLoading = true;
        spyOn(underTest.downloadAllReport, 'emit').and.stub();

        // when
        underTest.onSendLink();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.downloadAllReport.emit).toHaveBeenCalled();
    });

    it('Method exportConversionReportData SHOULD set showLoadingBtn to false when successful export', () => {
        // given
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(of({}));

        underTest.data = [];
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';
        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect(underTest.showLoadingBtn).toBe(false);
        expect(underTest.isTimeOutExportCsv).toBe(false);
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method exportConversionReportData SHOULD set isFailed to true when TimeoutError', () => {
        // given
        const timeoutError = { name: 'TimeoutError' };
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(throwError(() => timeoutError));
        spyOn(mockReportService, 'handleExportErrorDetectionObservable').and.returnValue(of(false));
        underTest.data = [];
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect(underTest.showLoadingBtn).toBe(false);
        expect(underTest.isFailed).toBe(true);
    });

    it('Method exportConversionReportData SHOULD set isFailed to true when generic error', () => {
        // given
        const genericError = { name: 'HttpErrorResponse' };
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(throwError(() => genericError));
        spyOn(mockReportService, 'handleExportErrorDetectionObservable').and.returnValue(of(false));
        underTest.data = [];
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect(underTest.showLoadingBtn).toBe(false);
        expect(underTest.isTimeOutExportCsv).toBe(false);
        expect(underTest.isFailed).toBe(true);
    });

    it('Method getSelectedCount SHOULD return correct count of completed campaigns when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = false;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getSelectedCount();

        // then
        expect(result).toBe(2);
    });

    it('Method getSelectedCount SHOULD return 0 when currentPageData is null', () => {
        // given
        underTest.currentPageData = null;

        // when
        const result = underTest.getSelectedCount();

        // then
        expect(result).toBe(0);
    });

    it('Method getTotalConversions SHOULD return sum of conversion counts for completed campaigns when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        campaign1.conversionCount = 10;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = false;
        campaign2.conversionCount = 5;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        campaign3.conversionCount = 15;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getTotalConversions();

        // then
        expect(result).toBe(25);
    });

    it('Method getTotalReward SHOULD return sum of total rewards for completed campaigns when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = false;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getTotalReward();

        // then
        expect(result).toBe(400);
    });

    it('Method clearAllSelections SHOULD set all campaigns completed to false when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = true;
        underTest.currentPageData = [campaign1, campaign2];
        spyOn(underTest, 'updateAllComplete').and.stub();

        // when
        underTest.clearAllSelections();

        // then
        expect(campaign1.completed).toBe(false);
        expect(campaign2.completed).toBe(false);
        expect(underTest.updateAllComplete).toHaveBeenCalled();
    });

    it('Method downloadSingleCampaign SHOULD call exportLocalCampaignToCSV and stop event propagation when called', () => {
        // given
        const campaign = createConversionCampaignSummary(100);
        campaign.completed = false;
        spyOn(underTest, 'exportSingleCampaignToCSV').and.stub();
        const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') } as any;

        // when
        underTest.downloadSingleCampaign(campaign, mockEvent);

        // then
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(underTest.exportSingleCampaignToCSV).toHaveBeenCalledWith(campaign);
    });

    it('Method trackByCampaignId SHOULD return campaign ID when called', () => {
        // given
        const campaign = createConversionCampaignSummary(100);
        campaign.campaignId = 123;

        // when
        const result = underTest.trackByCampaignId(0, campaign);

        // then
        expect(result).toBe(123);
    });

    it('Method exportSingleCampaignToCSV SHOULD call localization and exportConversionReportData when called', () => {
        // given
        const campaign = createConversionCampaignSummary(100);
        campaign.campaignId = 123;
        campaign.campaignName = 'Test Campaign';
        campaign.conversionCount = 50;
        campaign.totalReward = 250.75;
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of('localized_string'));
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(of({}));
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(123);

        // when
        underTest.exportSingleCampaignToCSV(campaign);

        // then
        expect(mockLocalizationService.localizeWithParameters).toHaveBeenCalledWith(
            jasmine.any(String),
            jasmine.objectContaining({
                periodFrom: '2023-01-01',
                periodTo: '2023-01-31'
            })
        );
        expect(mockReportService.exportConversionReportData).toHaveBeenCalled();
    });

    it('Method exportSingleCampaignToCSV SHOULD return early when campaign has null campaignId', () => {
        // given
        const campaign = new CampaignSummary();
        campaign.campaignId = null;
        campaign.campaignName = null;
        campaign.conversionCount = null;
        campaign.totalReward = null;
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of('localized_string'));
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(of({}));

        // when
        underTest.exportSingleCampaignToCSV(campaign);

        // then
        expect(mockLocalizationService.localizeWithParameters).not.toHaveBeenCalled();
        expect(mockReportService.exportConversionReportData).not.toHaveBeenCalled();
    });

    it('Method pageChanged SHOULD update conditions page and call setPage when called', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        spyOn(underTest, 'setPage').and.stub();
        const newPage = 3;

        // when
        underTest.pageChanged(newPage);

        // then
        expect(underTest.conditions.page).toBe(newPage);
        expect(underTest.setPage).toHaveBeenCalledWith(newPage);
    });

    it('Method onPageSizeChanged SHOULD update page size and reset to page 1 when called', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.page = 5;
        spyOn(underTest, 'setPage').and.stub();
        const newPageSize = 50;

        // when
        underTest.onPageSizeChanged(newPageSize);

        // then
        expect(underTest.currentPageSize).toBe(newPageSize);
        expect(underTest.selectedPageSize).toBe(newPageSize);
        expect(underTest.currentPage).toBe(1);
        expect(underTest.conditions.page).toBe(1);
        expect(underTest.setPage).toHaveBeenCalledWith(1);
    });

    it('Method ngOnDestroy SHOULD complete the component destruction when called', () => {
        // given
        // ngOnDestroy is currently empty but should be tested for future cleanup

        // when
        underTest.ngOnDestroy();

        // then
        // No specific expectations as the method is currently empty
        // This test ensures the method exists and can be called without errors
        expect(true).toBe(true);
    });

    it('Method redirectTo SHOULD set campaign details and emit onDetails event when called', () => {
        // given
        const campaignId = 123;
        const customerType = 'INDIVIDUAL';
        const campaignName = 'Test Campaign';
        spyOn(mockReportService, 'setCampaignDetail').and.stub();
        spyOn(underTest.onDetails, 'emit').and.stub();

        // when
        underTest.redirectTo(campaignId, customerType, campaignName);

        // then
        expect(mockReportService.setCampaignDetail).toHaveBeenCalledWith({
            campaignId,
            customerType,
            campaignName
        });
        expect(underTest.onDetails.emit).toHaveBeenCalledWith({ campaignId, customerType });
    });

    it('Method loadZoneId SHOULD set zoneId when getZoneId is successful', () => {
        // given
        const expectedZoneId = 'test-zone-123';
        spyOn(mockCountryService, 'getZoneId').and.returnValue(of(expectedZoneId));

        // when
        underTest.loadZoneId();

        // then
        expect(mockCountryService.getZoneId).toHaveBeenCalled();
        expect(underTest.zoneId).toBe(expectedZoneId);
        expect(underTest.isFailed).toBeFalsy();
    });

    it('Method loadZoneId SHOULD set isFailed to true when getZoneId fails', () => {
        // given
        spyOn(mockCountryService, 'getZoneId').and.returnValue(throwError(() => new Error('Zone ID error')));
        underTest.isFailed = false;

        // when
        underTest.loadZoneId();

        // then
        expect(mockCountryService.getZoneId).toHaveBeenCalled();
        expect(underTest.isFailed).toBe(true);
    });

    it('Method setCurrentPageData SHOULD set isFailed to true and isLoading to false when API call fails', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.page = 1;
        underTest.conditions.limit = 10;
        spyOn(mockReportService, 'getConversionCampaignSummaryReport').and.returnValue(throwError(() => new Error('API Error')));
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(123);
        underTest.isLoading = true;
        underTest.isFailed = false;

        // when
        underTest.setCurrentPageData();

        // then
        expect(mockReportService.getConversionCampaignSummaryReport).toHaveBeenCalled();
        expect(underTest.isFailed).toBe(true);
        expect(underTest.isLoading).toBe(false);
    });

    it('Method setCurrentPageData SHOULD emit isEmptyData with true when data is empty', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const expectedReportDetails = new ConversionReportDetails([], 0, 0, false, 0, 'USD');
        spyOn(mockReportService, 'getConversionCampaignSummaryReport').and.returnValue(of(expectedReportDetails));
        spyOn(underTest.isEmptyData, 'emit').and.stub();
        spyOn(underTest.onChangeSummaryCount, 'emit').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect(underTest.isEmptyData.emit).toHaveBeenCalledWith(true);
        expect(underTest.data).toEqual([]);
        expect(underTest.currentPageData).toEqual([]);
    });

    it('Method ngOnInit SHOULD subscribe to store selectors and publisher email when called', () => {
        // given
        const testEmail = 'test@example.com';
        spyOn(mockReportService, 'onTriggerCampaignSummary').and.returnValue(of(false));
        spyOn(mockPublisherAccountService, 'getEmail').and.returnValue(of(testEmail));
        spyOn(mockStore, 'select').and.returnValue(of(false));
        spyOn(underTest, 'setPage').and.stub();
        spyOn(underTest, 'loadZoneId').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(mockPublisherAccountService.getEmail).toHaveBeenCalled();
        expect(mockStore.select).toHaveBeenCalled();
        expect(underTest.email).toBe(testEmail);
    });

    it('Method setCurrentPageData SHOULD dispatch store actions when successful', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const expectedReportDetails = new ConversionReportDetails([], 0, 0, false, 0, 'USD');
        spyOn(mockReportService, 'getConversionCampaignSummaryReport').and.returnValue(of(expectedReportDetails));
        spyOn(mockStore, 'dispatch').and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledTimes(2); // updateIsLoadedReport and updateIsLoadingLargeReport
    });

    it('Method getTotalConversions SHOULD return 0 when currentPageData is null or undefined', () => {
        // given
        underTest.currentPageData = null;

        // when
        const resultWithNull = underTest.getTotalConversions();
        underTest.currentPageData = undefined;
        const resultWithUndefined = underTest.getTotalConversions();

        // then
        expect(resultWithNull).toBe(0);
        expect(resultWithUndefined).toBe(0);
    });

    it('Method getTotalReward SHOULD return 0 when currentPageData is null or undefined', () => {
        // given
        underTest.currentPageData = null;

        // when
        const resultWithNull = underTest.getTotalReward();
        underTest.currentPageData = undefined;
        const resultWithUndefined = underTest.getTotalReward();

        // then
        expect(resultWithNull).toBe(0);
        expect(resultWithUndefined).toBe(0);
    });

    it('Method getTotalConversions SHOULD handle null conversionCount values when campaigns have null counts', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        campaign1.conversionCount = null;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = true;
        campaign2.conversionCount = undefined;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        campaign3.conversionCount = 15;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getTotalConversions();

        // then
        expect(result).toBe(15); // Only campaign3's count should be included
    });

    it('Method getTotalReward SHOULD handle null totalReward values when campaigns have null rewards', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        campaign1.totalReward = null;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = true;
        campaign2.totalReward = undefined;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        campaign3.totalReward = 250;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getTotalReward();

        // then
        expect(result).toBe(250); // Only campaign3's reward should be included
    });

    it('Method clearAllSelections SHOULD handle null currentPageData gracefully when currentPageData is null', () => {
        // given
        underTest.currentPageData = null;
        spyOn(underTest, 'updateAllComplete').and.stub();

        // when
        underTest.clearAllSelections();

        // then
        expect(underTest.updateAllComplete).not.toHaveBeenCalled();
        // Should not throw an error
        expect(true).toBe(true);
    });

    it('Method exportConversionReportDataToCSV SHOULD return early and set showLoadingBtn to false when data is null', () => {
        // given
        underTest.data = null;
        underTest.showLoadingBtn = true;
        spyOn(mockReportService, 'exportConversionReportData').and.stub();

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect(underTest.showLoadingBtn).toBe(false);
        expect(mockReportService.exportConversionReportData).not.toHaveBeenCalled();
    });

    it('Method getSelectedCount SHOULD return correct count of completed campaigns when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = false;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getSelectedCount();

        // then
        expect(result).toBe(2);
    });

    it('Method getSelectedCount SHOULD return 0 when currentPageData is null', () => {
        // given
        underTest.currentPageData = null;

        // when
        const result = underTest.getSelectedCount();

        // then
        expect(result).toBe(0);
    });

    it('Method getTotalConversions SHOULD return sum of conversion counts for completed campaigns when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        campaign1.conversionCount = 10;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = false;
        campaign2.conversionCount = 5;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        campaign3.conversionCount = 15;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getTotalConversions();

        // then
        expect(result).toBe(25);
    });

    it('Method getTotalReward SHOULD return sum of total rewards for completed campaigns when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = false;
        const campaign3 = createConversionCampaignSummary(300);
        campaign3.completed = true;
        underTest.currentPageData = [campaign1, campaign2, campaign3];

        // when
        const result = underTest.getTotalReward();

        // then
        expect(result).toBe(400);
    });

    it('Method clearAllSelections SHOULD set all campaigns completed to false when called', () => {
        // given
        const campaign1 = createConversionCampaignSummary(100);
        campaign1.completed = true;
        const campaign2 = createConversionCampaignSummary(200);
        campaign2.completed = true;
        underTest.currentPageData = [campaign1, campaign2];
        spyOn(underTest, 'updateAllComplete').and.stub();

        // when
        underTest.clearAllSelections();

        // then
        expect(campaign1.completed).toBe(false);
        expect(campaign2.completed).toBe(false);
        expect(underTest.updateAllComplete).toHaveBeenCalled();
    });

    it('Method downloadSingleCampaign SHOULD export single campaign and restore original state when called', () => {
        // given
        const campaign = createConversionCampaignSummary(100);
        campaign.completed = false;
        const originalData = [campaign, createConversionCampaignSummary(200)];
        underTest.data = originalData;
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';
        spyOn(underTest, 'exportSingleCampaignToCSV').and.stub();
        const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') } as any;

        // when
        underTest.downloadSingleCampaign(campaign, mockEvent);

        // then
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(underTest.exportSingleCampaignToCSV).toHaveBeenCalledWith(campaign);
        expect(underTest.data).toEqual(originalData);
        expect(campaign.completed).toBe(false);
    });

    it('Method trackByCampaignId SHOULD return campaign ID when called', () => {
        // given
        const campaign = createConversionCampaignSummary(100);
        campaign.campaignId = 123;

        // when
        const result = underTest.trackByCampaignId(0, campaign);

        // then
        expect(result).toBe(123);
    });

    function createConversionCampaignSummary(reward: number): CampaignSummary {
        const conversion: CampaignSummary = new CampaignSummary();
        conversion.totalReward = reward;
        conversion.campaignName = 'campaignName';
        conversion.completed = true;
        conversion.campaignId = Math.floor(Math.random() * 1000);
        conversion.conversionCount = 0;
        return conversion;
    }
});

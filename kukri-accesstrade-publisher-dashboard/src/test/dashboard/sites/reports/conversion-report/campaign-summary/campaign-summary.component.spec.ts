import { inject, TestBed } from '@angular/core/testing';

import { Observable, of, throwError } from 'rxjs';

import {
    CampaignSummary,
    ConfirmDialogComponent,
    ConversionReportConditions,
    ConversionReportDetails,
    CountryService,
    LocalizationService,
    localStorageName,
    PublisherAccountService,
    ReportService,
    SiteService
} from 'src/app';
import {
    CampaignSummaryComponent
} from 'src/app/dashboard/sites/reports/conversion-report/campaign-summary/campaign-summary.component';
import { accepted, cancel } from 'src/app/shared';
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

}


class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        return of('');
    }
}

class MockCountryService {
    isPendingFormerchantPayment() { }
    isMerchantPaymentApprovedEnable() { }
    loadZoneId() { }
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockDialog {
    open(): void { }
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

describe('Test CampaignSummaryComponent: ', () => {
    let underTest: CampaignSummaryComponent;
    const mockReportService: MockReportService = new MockReportService();
    const mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockDialog = new MockDialog();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockStore = new MockStore();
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
            ]
        });
    });

    beforeEach(inject([SiteService, ReportService, LocalizationService, CountryService, MatDialog, PublisherAccountService, Store],
        (
            siteService: SiteService,
            reportService: ReportService,
            localizationService: LocalizationService,
            countryService: CountryService,
            dialog: MatDialog,
            publisherAccountService: PublisherAccountService,
            store: Store<AppState>,
        ) => {
            underTest = new CampaignSummaryComponent(
                reportService,
                siteService,
                countryService,
                localizationService,
                dialog,
                publisherAccountService,
                store,
            );
        }));

    it('Method ngOnInit SHOULD set correct data WHEN called', () => {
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

    it('Method setCurrentPageData SHOULD set correct conversion campaign summary reports and call method setPagination WHEN get conversions report successfully', () => {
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

    it('Method onDownloadAll SHOULD set open ConfirmDialogComponent and emit downloadAllReport WHEN confirmed', () => {
        // given
        underTest.email = 'test@email.com';
        underTest.campaignCount = 1;
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        dialogRef.afterClosed.and.returnValue(of(true));
        spyOn(underTest.downloadAllReport, 'emit').and.stub();

        // when
        underTest.onDownloadAll();

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(ConfirmDialogComponent, {
            data: {
                title: '',
                description: '',
                cancelText: cancel,
                confirmText: accepted,
            },
            width: '450px',
        });
        expect(underTest.downloadAllReport.emit).toHaveBeenCalled();
    });

    it('Method onDownloadAll SHOULD set open ConfirmDialogComponent and not emit downloadAllReport WHEN canceled', () => {
        // given
        underTest.email = 'test@email.com';
        underTest.campaignCount = 1;
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        dialogRef.afterClosed.and.returnValue(of(false));
        spyOn(underTest.downloadAllReport, 'emit').and.stub();

        // when
        underTest.onDownloadAll();

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(ConfirmDialogComponent, {
            data: {
                title: '',
                description: '',
                cancelText: cancel,
                confirmText: accepted,
            },
            width: '450px',
        });
        expect(underTest.downloadAllReport.emit).not.toHaveBeenCalled();
    });

    it('Method onSendLink SHOULD set update isLoading and emit downloadAllReport WHEN called', () => {
        // given
        underTest.isLoading = true;
        spyOn(underTest.downloadAllReport, 'emit').and.stub();

        // when
        underTest.onSendLink();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.downloadAllReport.emit).toHaveBeenCalled();
    });

    it('Method exportConversionReportData SHOULD set showLoadingBtn to false WHEN successful export', () => {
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

    it('Method exportConversionReportData SHOULD set isTimeOutExportCsv to true WHEN TimeoutError', () => {
        // given
        const timeoutError = { name: 'TimeoutError' };
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(throwError(() => timeoutError));
        underTest.data = [];
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.fromDate = '2023-01-01';
        underTest.conditions.toDate = '2023-01-31';

        // when
        underTest.exportConversionReportDataToCSV();

        // then
        expect(underTest.showLoadingBtn).toBe(false);
        expect(underTest.isTimeOutExportCsv).toBe(true);
        expect(underTest.isFailed).toBe(false);
    });

    it('Method exportConversionReportData SHOULD set isFailed to true WHEN generic error', () => {
        // given
        const genericError = { name: 'HttpErrorResponse' };
        spyOn(mockReportService, 'exportConversionReportData').and.returnValue(throwError(() => genericError));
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

    it('Method getSelectedCount SHOULD return correct count of completed campaigns WHEN called', () => {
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

    it('Method getSelectedCount SHOULD return 0 WHEN currentPageData is null', () => {
        // given
        underTest.currentPageData = null;

        // when
        const result = underTest.getSelectedCount();

        // then
        expect(result).toBe(0);
    });

    it('Method getTotalConversions SHOULD return sum of conversion counts for completed campaigns WHEN called', () => {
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

    it('Method getTotalReward SHOULD return sum of total rewards for completed campaigns WHEN called', () => {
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

    it('Method clearAllSelections SHOULD set all campaigns completed to false WHEN called', () => {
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

    it('Method downloadSingleCampaign SHOULD export single campaign and restore original state WHEN called', () => {
        // given
        const campaign = createConversionCampaignSummary(100);
        campaign.completed = false;
        const originalData = [campaign, createConversionCampaignSummary(200)];
        underTest.data = originalData;
        spyOn(underTest, 'exportConversionReportDataToCSV').and.stub();
        const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') } as any;

        // when
        underTest.downloadSingleCampaign(campaign, mockEvent);

        // then
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
        expect(underTest.exportConversionReportDataToCSV).toHaveBeenCalled();
        expect(underTest.data).toEqual(originalData);
        expect(campaign.completed).toBe(false);
    });

    it('Method trackByCampaignId SHOULD return campaign ID WHEN called', () => {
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

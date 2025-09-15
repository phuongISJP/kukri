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

    function createConversionCampaignSummary(reward: number): CampaignSummary {
        const conversion: CampaignSummary = new CampaignSummary();
        conversion.totalReward = reward;
        conversion.campaignName = 'campaignName';
        conversion.completed = true;
        return conversion;
    }
});

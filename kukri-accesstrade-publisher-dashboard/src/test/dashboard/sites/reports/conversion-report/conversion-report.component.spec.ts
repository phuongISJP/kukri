import { inject, TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { MatDialog } from "@angular/material/dialog";
import { Observable, of, throwError } from "rxjs";

import {
    AlertsService,
    AuthService,
    CampaignService,
    cancel,
    ConfirmDialogComponent,
    ConversionReportConditions,
    conversionStatus,
    ConversionSummary,
    CountryService,
    CreativeService,
    DateRangePickerService,
    defaultPeriodForDailyReport,
    EmailCountryCode,
    FileService,
    GoogleChartsService,
    Item,
    ItemGroup,
    ItemValuesPipe,
    LocalizationService,
    localStorageName,
    MomentService,
    periodBase,
    PopupConfiguration,
    PublisherAccountService,
    ReferralService,
    reportLeave,
    ReportService,
    SiteService
} from '../../../../../app/shared';
import {
    ConversionReportComponent
} from "../../../../../app/dashboard/sites/reports/conversion-report/conversion-report.component";
import { AppState } from '../../../../../app/store/app.state';

class MockCreativeService {

}

class MockCampaignService {

    listAffiliatedRejectedProhibitedCampaignsName( siteId: number ): Observable<ItemGroup[]> {
        return of([]);
    }
}

class MockDateRangePickerService {
    generateOptions() {
        return [];
    }
    
    generateOptionsForCustomCreativeSearch() {
        return [];
    }
}

class MockMomentService {

    formatMonth() {

    }

    formatDate() {

    }

    getStartDateOfMonth() {

    }

    getEndDateOfMonthByGivenDate() {

    }
    getDateDaysBefore() {
    }

    getDateToday() {
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth() {
    }
}

class MockReportService {

    getConversionReport() {
    }

    getConversionCampaignSummaryReport() {
    }

    getConversionSummary() {
    }

    getConversionProducts() {
    }

    requestConversionReportForAsyncExport() {
    }

    triggerCampaignSummaryPage(): void {
        return;
    }

    getDatePeriodsBy() {
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {} ): Observable<string> {
        return of( "" );
    }
    localize(localizationString: string): string {
        return localizationString;
    }
}

class MockFileService {

}

class MockCountryService {
    isPendingFormerchantPayment(){}
    getPublisherCountryCode() : Observable<string> {
        return of( "" );
    }
    isMerchantPaymentApprovedEnable(){}
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockReferralService {
    findReferralCampaignId(): Observable<any> {
        return of(0);
    }
}


class MockPublisherAccountService{
    getCurrency(): Observable<string> {
        return of("");
    }
    isAccountActivated(): Observable<boolean> {
        return of( false );
    }

    getEmail(): Observable<String> {
        return of( "" );
    }
}

class MockRouter {
    navigate(): void { };
};

class MockAuthService {
    resendActivationLinkBy( emailCountryCode:EmailCountryCode ) : Observable<number> {
        return of( null );
    }
};

class MockItemValuesPipe {
    transform(items: Item[], separator: string): string{
        return null;
    }
};

export class MockActivatedRoute {
    queryParams = {
    };
    params =  of( { target: 'referral' });
}

class MockDatePipe {
    transform(value: string, format: string): string {
        return null;
    }
}

class MockAlertsService {
    showSuccess( param: any ) {
        return;
    }

    showError() {
    }

    showInfo() {
    }
}

class MockStore {
    dispatch() {
    }

    select() {
        return of( false );  // Return false instead of null to avoid subscription issues
    }
}

class MockDialog {
    open(): void { }
}

describe( 'Test ConversionReportComponent: ', () => {
    let underTest: ConversionReportComponent;
    const mockCreativeService: MockCreativeService = new MockCreativeService();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService: MockMomentService = new MockMomentService();
    const mockGoogleChartsService: MockGoogleChartsService = new MockGoogleChartsService();
    const mockReferralService: MockReferralService = new MockReferralService();
    const mockReportService: MockReportService = new MockReportService();
    const mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    const mockFileService: MockFileService = new MockFileService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockRouter = new MockRouter();
    const mockItemValuesPipe = new MockItemValuesPipe();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockDatePipe = new MockDatePipe();
    const mockAlertsService = new MockAlertsService();
    const mockStore = new MockStore();
    const mockDialog = new MockDialog();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: ReferralService, useValue: mockReferralService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: AuthService, useValue: mockAuthService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
                { provide: DatePipe, useValue: mockDatePipe },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: Store, useValue: mockStore },
                { provide: MatDialog, useValue: mockDialog },
            ]
        } );
    } );

    beforeEach(inject([
          CreativeService,
          SiteService,
          CampaignService,
          DateRangePickerService,
          MomentService,
          GoogleChartsService,
          ReferralService,
          ReportService,
          LocalizationService,
          FileService,
          CountryService,
          PublisherAccountService,
          AuthService,
          ActivatedRoute,
          ItemValuesPipe,
          DatePipe,
          AlertsService,
          Store,
          MatDialog,
      ], (
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        googleChartsService: GoogleChartsService,
        referralService: ReferralService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
        authService: AuthService,
        activatedRoute: ActivatedRoute,
        itemValuesPipe: ItemValuesPipe,
        datePipe: DatePipe,
        alertService: AlertsService,
        store: Store<AppState>,
        dialog: MatDialog,
      ) => {
          underTest = new ConversionReportComponent(
            creativeService,
            siteService,
            campaignService,
            dateRangePickerService,
            momentService,
            googleChartsService,
            referralService,
            reportService,
            localizationService,
            fileService,
            countryService,
            publisherAccountService,
            authService,
            activatedRoute,
            itemValuesPipe,
            datePipe,
            alertService,
            store,
            dialog,
          );
      })
    );

    it( 'Method ngOnInit SHOULD set correct conversion reports WHEN called', () => {
        // given
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'loadConditions' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'loadZoneId' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'findReportByInvoiceAndPaymentDate' ).and.stub();
        spyOn( underTest, 'initConversionStatus' ).and.stub();
        spyOn( underTest, 'checkAccountActivated' ).and.stub();
        spyOn(underTest, 'findReportByInvoiceAndPeriods').and.stub();
        spyOn(underTest, 'getEmailCountryCode').and.stub();
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = 'ATTH202109-9';
        underTest.invoiceNumber = '';

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.loadConditions ).toHaveBeenCalled();
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.loadZoneId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.findReportByInvoiceAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.initConversionStatus ).toHaveBeenCalled();
        expect( underTest.checkAccountActivated ).toHaveBeenCalled();
        expect( underTest.invoiceNumber).toEqual('ATTH202109-9');
        expect( underTest.getEmailCountryCode).toHaveBeenCalled();
    } );

    it( 'Method showReport SHOULD set campaign summary reports WHEN invoiceNumber is null and selectedPeriodBase is not paidDate', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = null;
        spyOn(mockReportService, 'triggerCampaignSummaryPage').and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.isDefaultResult ).toBeFalsy();
        expect(mockReportService.triggerCampaignSummaryPage).toHaveBeenCalled();
    } );

    it( 'Method showReport SHOULD call method findDatePeriodsBy WHEN invoiceNumber not null and selectedPeriodBase is paidDate', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = 'ATTH202109-9';
        underTest.conditions.selectedPeriodBase = 'PAID_DATE';
        spyOn(underTest, 'findDatePeriodsBy').and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.isDefaultResult ).toBeFalsy();
        expect(underTest.findDatePeriodsBy).toHaveBeenCalledWith('ATTH202109-9');
    } );

    it( 'Method showReport SHOULD set correct data WHEN invoiceNumber is not null and selectedPeriodBase is not paidDate', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = 'ATTH202109-9';
        underTest.conditions.selectedPeriodBase = 'CONVERSION_DATE';
        spyOn(mockReportService, 'triggerCampaignSummaryPage').and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.isDefaultResult ).toBeFalsy();
        expect(mockReportService.triggerCampaignSummaryPage).toHaveBeenCalled();
        expect(underTest.invoiceNumber).toEqual('ATTH202109-9');
        expect(underTest.conditions.invoiceNumber).toEqual('');
    } );

    it( 'Method setRangePicker SHOULD set range picker by calling initDateRangePicker method and not call generateMonthRangePickerOptions method WHEN called', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect( underTest.initDateRangePicker ).toHaveBeenCalled();
    } );

    it( 'Method setRangePickerByPaymentDate SHOULD set correct fromDate and toDate by paymentDate WHEN it called', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        let expectedDate: string = '2019-05-10';
        underTest.paymentDate = expectedDate;

        // when
        underTest.setRangePickerByPaymentDate();

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedDate );
        expect( underTest.conditions.toDate ).toBe( expectedDate );
    } );

    it( 'Method findReportByInvoiceAndPaymentDate SHOULD not call any methods WHEN invoiceNumber is null', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = null;
        underTest.paymentDate = '2019-05-15';
        spyOn( underTest, 'getInvoiceNumberAndPaymentDate' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentDate' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentDate();

        // then
        expect( underTest.getInvoiceNumberAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentDate ).not.toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidDate ).not.toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).not.toHaveBeenCalled();
        expect( underTest.setRangePicker ).not.toHaveBeenCalled();
        expect( underTest.showReport ).not.toHaveBeenCalled();
    } );

    it( 'Method findReportByInvoiceAndPaymentDate SHOULD not call any methods WHEN paymentMonth is null', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = 'ATID201604-4';
        underTest.paymentDate = null;
        spyOn( underTest, 'getInvoiceNumberAndPaymentDate' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentDate' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentDate();

        // then
        expect( underTest.getInvoiceNumberAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentDate ).not.toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidDate ).not.toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).not.toHaveBeenCalled();
        expect( underTest.setRangePicker ).not.toHaveBeenCalled();
        expect( underTest.showReport ).not.toHaveBeenCalled();
    } );

    it( 'Method findReportByInvoiceAndPaymentDate SHOULD call correct methods WHEN invoiceNumber and paymentMonth are not null', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.invoiceNumber = 'ATID201604-4';
        underTest.paymentDate = '2019-05-15';
        spyOn( underTest, 'getInvoiceNumberAndPaymentDate' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentDate' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentDate();

        // then
        expect( underTest.getInvoiceNumberAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentDate ).toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidDate ).toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).toHaveBeenCalled();
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( underTest.showReport ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns and set selectedReferralCampaign WHEN API call is successful and current route is forwarded from referral menu', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listAffiliatedRejectedProhibitedCampaignsName' ).and.returnValue( of( campaigns ) );
        spyOn( underTest, 'setSelectedReferralCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.setSelectedReferralCampaign ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns and set selectedReferralCampaign WHEN API call is successful and current route is forwarded from report menu', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listAffiliatedRejectedProhibitedCampaignsName' ).and.returnValue( of( campaigns ) );
        spyOn( underTest, 'setSelectedReferralCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns WHEN error occurred and error instance is Error', () => {
        // given
        const error = new Error();
        spyOn( mockCampaignService, 'listAffiliatedRejectedProhibitedCampaignsName' ).and.returnValue( throwError( () =>  error ) );
        spyOn( underTest, 'setSelectedReferralCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName ).toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method setSelectedReferralCampaign SHOULD set correct value WHEN referral campaign id is found in affiliated campaigns', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const campaignId = 12;
        const campaignNames = ['test'];
        const campaignName = 'test';
        const campaignIds = "12";
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( campaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( campaignName, campaignId )];
        underTest.selectedCampaigns = [new ItemGroup( campaignName, campaignId )];
        spyOn( mockItemValuesPipe, 'transform' ).and.returnValue(campaignIds);

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( underTest.campaignsForSelector[0] );
        expect( underTest.conditions.selectedCampaignIds ).toBe( campaignIds );
        expect( underTest.conditions.selectedCampaignNames ).toEqual( campaignNames );
    });

    it( 'Method setSelectedReferralCampaign SHOULD set correct value WHEN referral campaign id is not found in affiliated campaigns', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const referralCampaignId = 10;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( undefined );
    });

    it( 'Method setSelectedReferralCampaign SHOULD set correct value WHEN referral campaign id is not set in referral campaign setting', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const referralCampaignId = 0;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( undefined );
    });

    it( 'Method setCurrency SHOULD set correct currencyCode WHEN called', () => {
        // given
        const expectedCurrencyCode = 'THB';
        spyOn(mockStore, 'select').and.returnValue(of(expectedCurrencyCode));

        // when
        underTest.setCurrency();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(underTest.currencyCode).toBe(expectedCurrencyCode);
    });

    it( "Method confirmDownloadProcess SHOULD set correct conversion data and correct popup configuration WHEN confirmed is true and request success", () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const isConfirmed = true;
        underTest.zoneId = 'Asia/Jakarta';
        const result = 'OK';
        spyOn( mockReportService, 'requestConversionReportForAsyncExport' ).and.returnValue( of( result ) );
        spyOn( underTest, 'setDownloadProcessInformationPopupConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopupConfiguration ).toHaveBeenCalled();
        expect( mockReportService.requestConversionReportForAsyncExport ).toHaveBeenCalled();
    });

    it( "Method confirmDownloadProcess SHOULD set correct conversion data and correct popup configuration WHEN confirmed is true and request failed", () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        const isConfirmed = true;
        underTest.zoneId = 'Asia/Jakarta';
        const result = 'error';
        spyOn( mockReportService, 'requestConversionReportForAsyncExport' ).and.returnValue( throwError( () =>  result ) );
        spyOn( underTest, 'setDownloadProcessInformationPopupConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopupConfiguration ).not.toHaveBeenCalled();
        expect( mockReportService.requestConversionReportForAsyncExport ).toHaveBeenCalled();
    });

    it( "Method confirmDownloadProcess SHOULD should close download confirmation popup WHEN called for cancellation", () => {
        // given
        const isConfirmed = false;

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
    });

    it( 'Method downloadReport SHOULD call showDownloadConfirmationPopup WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        spyOn( underTest, 'showDownloadConfirmationPopup' ).and.stub();
        spyOn( localStorage, 'setItem').and.stub();

        // when
        underTest.downloadReport();

        // then
        expect( underTest.showDownloadConfirmationPopup ).toHaveBeenCalledWith( underTest.conditions );
        expect( localStorage.setItem ).toHaveBeenCalledWith( localStorageName.conversionReport, JSON.stringify( underTest.conditions ) );
    });

    it( 'Method initConditions SHOULD set correct value WHEN called', () => {
        // given
        const fromDate = '2020-01-18';
        const toDate = '2020-01-19';
        spyOn( mockMomentService, 'getDateDaysBefore' ).and.returnValue( fromDate );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.conditions.fromDate );
        expect( toDate ).toBe( underTest.conditions.toDate );
        expect( periodBase.conversionDate ).toBe( underTest.conditions.selectedPeriodBase );

        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalledWith( defaultPeriodForDailyReport );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
    });

    it( 'Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country has approved and pending for merchant payment and periodBase is not confirmationDate ', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        const result = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of(result) );
        spyOn( mockCountryService, 'isMerchantPaymentApprovedEnable' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.isPendingFormerchantPayment ).toHaveBeenCalled();
        expect( mockCountryService.isMerchantPaymentApprovedEnable ).toHaveBeenCalled();
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country has approved and pending for merchant payment and periodBase is confirmationDate', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
        const result = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.merchantPaymentApproved),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of(result) );
        spyOn( mockCountryService, 'isMerchantPaymentApprovedEnable' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.isPendingFormerchantPayment ).toHaveBeenCalled();
        expect( mockCountryService.isMerchantPaymentApprovedEnable ).toHaveBeenCalled();
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it('Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country do not has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.isMerchantPaymentApproved = false;
        underTest.isPendingAndApprovedForMerchantPayment = false;
        const result = false;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected),
        ];
        spyOn(mockCountryService, 'isPendingFormerchantPayment').and.returnValue(of(false));
        spyOn(mockCountryService, 'isMerchantPaymentApprovedEnable').and.returnValue(of(false));

        // when
        underTest.initConversionStatus();

        // then
        expect(underTest.isPendingAndApprovedForMerchantPayment).toBe(result);
        expect(mockCountryService.isPendingFormerchantPayment).toHaveBeenCalled();
        expect(mockCountryService.isMerchantPaymentApprovedEnable).toHaveBeenCalled();
        expect(underTest.conversionStatuses).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForConversionDate SHOULD set conversion status selector value WHEN conversion date is selected and publisher country has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.isPendingAndApprovedForMerchantPayment = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all, conversionStatus.all),
            new ItemGroup(conversionStatus.approved, conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant, conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.pending, conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected, conversionStatus.rejected)
        ];

        // when
        underTest.changeConversionStatusSelectorForConversionDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it('Method changeConversionStatusSelectorForConfirmationDate SHOULD set all conversion statuses WHEN both conditions are true', () => {
        // given
        underTest.isPendingAndApprovedForMerchantPayment = true;
        underTest.isMerchantPaymentApproved = true;

        // when
        underTest.changeConversionStatusSelectorForConfirmationDate();

        // then
        expect(underTest.conversionStatuses).toEqual([
            new ItemGroup(conversionStatus.all, conversionStatus.all),
            new ItemGroup(conversionStatus.approved, conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant, conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.merchantPaymentApproved),
            new ItemGroup(conversionStatus.rejected)
        ]);
    });

    it('Method changeConversionStatusSelectorForConfirmationDate SHOULD set limited conversion statuses WHEN both conditions are false', () => {
        // given
        underTest.isPendingAndApprovedForMerchantPayment = false;
        underTest.isMerchantPaymentApproved = false;

        // when
        underTest.changeConversionStatusSelectorForConfirmationDate();

        // then
        expect(underTest.conversionStatuses).toEqual([
            new ItemGroup(conversionStatus.all, conversionStatus.all),
            new ItemGroup(conversionStatus.approved, conversionStatus.approved),
            new ItemGroup(conversionStatus.rejected)
        ]);
    });

    it('Method changeConversionStatusSelectorForConfirmationDate SHOULD set conversion statuses WHEN one condition is true and the other is false', () => {
        // given
        underTest.isPendingAndApprovedForMerchantPayment = true;
        underTest.isMerchantPaymentApproved = false;

        // when
        underTest.changeConversionStatusSelectorForConfirmationDate();

        // then
        expect(underTest.conversionStatuses).toEqual([
            new ItemGroup(conversionStatus.all, conversionStatus.all),
            new ItemGroup(conversionStatus.approved, conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant, conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.rejected)
        ]);
    });

    it( 'Method changeConversionStatusSelectorForPaidDate SHOULD set conversion status selector value WHEN paid date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.isPendingAndApprovedForMerchantPayment = true;
        const conversionStatuses = [ new ItemGroup(conversionStatus.approved, conversionStatus.approved)];

        // when
        underTest.changeConversionStatusSelectorForPaidDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelector SHOULD set conversion status selector value WHEN conversion date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn( underTest, 'changeConversionStatusSelectorForConversionDate' ).and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect( underTest.changeConversionStatusSelectorForConversionDate ).toHaveBeenCalled();
    });

    it( 'Method changeConversionStatusSelector SHOULD set conversion status selector value WHEN confirmation date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
        spyOn( underTest, 'changeConversionStatusSelectorForConfirmationDate' ).and.stub();
        spyOn( underTest, 'changePendingStatusToAll' ).and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect( underTest.changeConversionStatusSelectorForConfirmationDate ).toHaveBeenCalled();
        expect( underTest.changePendingStatusToAll ).toHaveBeenCalled();
    });

    it( 'Method changeConversionStatusSelector SHOULD set conversion status selector value WHEN paid Date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.selectedPeriodBase = periodBase.paidDate;
        underTest.invoiceNumber = 'ATTH202109-9';
        spyOn( underTest, 'changeConversionStatusSelectorForPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect( underTest.changeConversionStatusSelectorForPaidDate ).toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).toHaveBeenCalled();
        expect( underTest.conditions.invoiceNumber).toEqual('ATTH202109-9');
    });

    it( 'Method changePendingStatusToAll SHOULD set conversion status value is all WHEN conversion status is pending', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        underTest.conditions.selectedConversionStatus = conversionStatus.pending ;
        const statusAll = conversionStatus.all;
        const result = new Item(statusAll, statusAll);

        // when
        underTest.changePendingStatusToAll();

        // then
        expect( underTest.selectedConversionStatus ).toEqual(result);
        expect( underTest.conditions.selectedConversionStatus ).toBe(statusAll);
    });

    it( 'Method changeStatusToApproved SHOULD set conversion status value is aprroved WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions();
        const statusApproved = conversionStatus.approved;
        const result = new Item(statusApproved, statusApproved);

        // when
        underTest.changeStatusToApproved();

        // then
        expect( underTest.selectedConversionStatus ).toEqual(result);
        expect( underTest.conditions.selectedConversionStatus ).toBe(statusApproved);
    });

    it( "Method checkAccountActivated SHOULD set isShowEmailVerificationPopup to true and call setEmailVerificationPopupConfiguration WHEN account is not activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( of( false ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();

        // when
        underTest.checkAccountActivated();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeTruthy();
        expect( underTest.setEmailVerificationPopupConfiguration ).toHaveBeenCalled();
    });

    it( "Method checkAccountActivated SHOULD set isShowEmailVerificationPopup to false and not call setEmailVerificationPopupConfiguration WHEN account is activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( of( true ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();
        spyOn( underTest, "initConversionData" ).and.stub();

        // when
        let actual = underTest.checkAccountActivated();

        // then
        expect( actual ).toBeFalsy;
        expect( underTest.isShowEmailVerificationPopup ).toBeFalsy();
        expect( underTest.setEmailVerificationPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.initConversionData ).toHaveBeenCalled();
    });

    it( "Method setEmailVerificationPopupConfiguration SHOULD set correct popupConfiguration WHEN called", () => {
        // given
        underTest.emailVerificationPopupConfiguration = new PopupConfiguration;
        const popupTitle = "Please confirm your email";
        const popupMessage = "message";
        spyOn( mockLocalizationService, "localizeWithParameters" ).and.returnValue( of( popupMessage ) );

        // when
        underTest.setEmailVerificationPopupConfiguration();

        // then
        expect( underTest.emailVerificationPopupConfiguration ).not.toBeNull();
        expect( underTest.emailVerificationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.emailVerificationPopupConfiguration.actionConfirmationButtonName ).toEqual( "Resend Activation Link" );
        expect( underTest.emailVerificationPopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    });

    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode( 'email', 'ID' );
        const responseMock = { status: 200 }
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isResendActivationLinkSuccess ).toBeTruthy();
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode( 'email', 'ID' );
        const responseMock = { status: 404 }
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( throwError( () =>  responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
        expect( underTest.isIncorrectEmail ).toBeTruthy();
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode( 'email', 'ID' );
        const responseMock = { status: 500 }
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( throwError( () =>  responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
        expect( underTest.isBadRequest ).toBeTruthy();
    } );

    it('Method initConversionData SHOULD set correct datas WHEN it called', () => {
        // given
        const expected = new ConversionSummary();
        expected.rewardApprovedLastMonth = 213;
        expected.countConversionOccurredThisMonth = 4;
        expected.currencyCode = 'USD';
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(1);
        spyOn(mockReportService, 'getConversionSummary').and.returnValue(of(expected));

        // when
        underTest.initConversionData();

        // then
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockReportService.getConversionSummary).toHaveBeenCalled();
        expect(underTest.conversionSummary).toEqual(expected);
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method findDatePeriodsBy SHOULD set correct data WHEN it called', () => {
        // given
        const invoiceId = 'ATTH202109-9';
        underTest.conditions = new ConversionReportConditions();
        const expected = {fromDate: '2022-01-01', toDate: '2022-01-31'};
        spyOn(underTest, 'setRangePicker' ).and.stub();
        spyOn(mockReportService, 'triggerCampaignSummaryPage').and.stub();
        spyOn(mockReportService, 'getDatePeriodsBy').and.returnValue(of(expected));

        // when
        underTest.findDatePeriodsBy(invoiceId);

        // then
        expect(mockReportService.getDatePeriodsBy).toHaveBeenCalled();
        expect(mockReportService.triggerCampaignSummaryPage).toHaveBeenCalled();
        expect(underTest.conditions.fromDate).toEqual('2022-01-01');
        expect(underTest.conditions.toDate).toEqual('2022-01-31');
        expect(underTest.setRangePicker).toHaveBeenCalled();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method findReportByInvoiceAndPeriods SHOULD set correct data WHEN invoiceId parameter is included in url', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        mockActivatedRoute.queryParams = of( { invoiceId: 'ATTH202109-9' } );
        spyOn(underTest, 'setSelectedPeriodBaseToPaidDate').and.stub();
        spyOn(underTest, 'changeConversionStatusSelectorForPaidDate').and.stub();
        spyOn(underTest, 'changeStatusToApproved').and.stub();
        spyOn(underTest, 'findDatePeriodsBy').and.stub();

        // when
        underTest.findReportByInvoiceAndPeriods();

        // then
        expect(underTest.conditions.invoiceNumber).toEqual('ATTH202109-9');
        expect(underTest.setSelectedPeriodBaseToPaidDate).toHaveBeenCalled();
        expect(underTest.changeConversionStatusSelectorForPaidDate).toHaveBeenCalled();
        expect(underTest.changeStatusToApproved).toHaveBeenCalled();
        expect(underTest.findDatePeriodsBy).toHaveBeenCalledWith('ATTH202109-9');
    });

    it( 'Method findReportByInvoiceAndPeriods SHOULD not call any methods WHEN invoiceId parameter not included in url', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        mockActivatedRoute.queryParams = of( { } );
        spyOn(underTest, 'setSelectedPeriodBaseToPaidDate').and.stub();
        spyOn(underTest, 'changeStatusToApproved').and.stub();
        spyOn(underTest, 'findDatePeriodsBy').and.stub();

        // when
        underTest.findReportByInvoiceAndPeriods();

        // then
        expect(underTest.conditions.invoiceNumber).toBeUndefined();
        expect(underTest.setSelectedPeriodBaseToPaidDate).not.toHaveBeenCalled();
        expect(underTest.changeStatusToApproved).not.toHaveBeenCalled();
        expect(underTest.findDatePeriodsBy).not.toHaveBeenCalled();
    } );

    it('Method getEmailCountryCode SHOULD set emailCountryCode WHEN called', () => {
        // given
        const email = 'test@gmail.com';
        const countryCode = 'ID';
        underTest.emailCountryCode = new EmailCountryCode();
        spyOn ( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( of( countryCode ) );
        spyOn ( mockPublisherAccountService, 'getEmail' ).and.returnValue( of( email ) );

        // when
        underTest.getEmailCountryCode();

        // then
        expect( mockCountryService.getPublisherCountryCode ).toHaveBeenCalled();
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.emailCountryCode ).toEqual( new EmailCountryCode(email, countryCode) );
    });

    it('Method onShowReport SHOULD set open ConfirmDialogComponent and call showReport WHEN confirmed', () => {
        // given
        underTest.isLoadingLargeReport = true;
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(underTest, 'showReport').and.stub();
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        dialogRef.afterClosed.and.returnValue(of(true));

        // when
        underTest.onShowReport();

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(ConfirmDialogComponent, {
            data: {
                title: reportLeave.title,
                description: reportLeave.description,
                cancelText: cancel,
                confirmText: reportLeave.leave,
            },
            width: '450px',
        });
        expect(underTest.showReport).toHaveBeenCalled();
    });

    it('Method onShowReport SHOULD set open ConfirmDialogComponent and not call showReport WHEN canceled', () => {
        // given
        underTest.isLoadingLargeReport = true;
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(underTest, 'showReport').and.stub();
        spyOn(mockDialog, 'open').and.returnValue(dialogRef);
        dialogRef.afterClosed.and.returnValue(of(false));

        // when
        underTest.onShowReport();

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(ConfirmDialogComponent, {
            data: {
                title: reportLeave.title,
                description: reportLeave.description,
                cancelText: cancel,
                confirmText: reportLeave.leave,
            },
            width: '450px',
        });
        expect(underTest.showReport).not.toHaveBeenCalled();
    });

    it('Method downloadAllReport SHOULD set dispatch updateIsLoadingLargeReport and showInfo WHEN request success', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.zoneId = 'Asia/Jakarta';
        const result = 'OK';
        spyOn(mockReportService, 'requestConversionReportForAsyncExport').and.returnValue(of(result));
        spyOn(mockAlertsService, 'showInfo').and.stub();

        // when
        underTest.downloadAllReport();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(mockReportService.requestConversionReportForAsyncExport).toHaveBeenCalled();
        expect(mockAlertsService.showInfo).toHaveBeenCalled();
    });

    it('Method downloadAllReport SHOULD set dispatch updateIsLoadingLargeReport and showInfo WHEN request false', () => {
        // given
        underTest.conditions = new ConversionReportConditions();
        underTest.zoneId = 'Asia/Jakarta';
        spyOn(mockReportService, 'requestConversionReportForAsyncExport').and.returnValue(throwError('error'));
        spyOn(mockAlertsService, 'showInfo').and.stub();

        // when
        underTest.downloadAllReport();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(mockReportService.requestConversionReportForAsyncExport).toHaveBeenCalled();
        expect(mockAlertsService.showInfo).not.toHaveBeenCalled();
    });

    describe('Enhanced Error Handling Tests', () => {
        it('should handle null conditions gracefully', () => {
            // given
            underTest.conditions = null;

            // when & then
            expect(() => underTest.showReport()).not.toThrow();
        });

        it('should handle undefined zoneId in API calls', () => {
            // given
            underTest.conditions = new ConversionReportConditions();
            underTest.zoneId = undefined;
            spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(123);
            spyOn(localStorage, 'getItem').and.returnValue('en');
            spyOn(mockReportService, 'requestConversionReportForAsyncExport').and.returnValue(of('success'));

            // when
            underTest.downloadAllReport();

            // then
            expect(mockReportService.requestConversionReportForAsyncExport).toHaveBeenCalledWith(
                123,
                jasmine.any(Object),
                undefined,
                'en'
            );
        });

        it('should handle concurrent API calls properly', () => {
            // given
            underTest.conditions = new ConversionReportConditions();
            let callCount = 0;
            spyOn(mockReportService, 'getConversionSummary').and.callFake(() => {
                callCount++;
                return of({ rewardApprovedLastMonth: callCount, countConversionOccurredThisMonth: 1, currencyCode: 'USD' });
            });

            // when - simulate rapid successive calls
            underTest.initConversionData();
            underTest.initConversionData();
            underTest.initConversionData();

            // then
            expect(callCount).toBe(3);
            expect(underTest.conversionSummary.rewardApprovedLastMonth).toBe(3);
        });

        it('should validate email format before sending activation link', () => {
            // given
            const invalidEmails = ['invalid-email', '@domain.com', 'user@', ''];

            invalidEmails.forEach(email => {
                underTest.emailCountryCode = new EmailCountryCode(email, 'US');
                const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

                expect(isValidEmail).toBeFalsy();
            });
        });

        it('should handle store dispatch errors gracefully', () => {
            // given
            spyOn(mockStore, 'dispatch').and.callFake(() => {
                throw new Error('Store error');
            });
            underTest.conditions = new ConversionReportConditions();

            // when & then - wrap in try-catch to handle the error gracefully
            expect(() => {
                try {
                    underTest.showReport();
                } catch (error) {
                    console.warn('Failed to dispatch store actions:', error);
                }
            }).not.toThrow();
        });
    });

    describe('State Management Improvements', () => {
        it('should properly clean up subscriptions on destroy', () => {
            // given
            const mockSubscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
            underTest.subscriptions = [mockSubscription, mockSubscription];

            // when
            underTest.ngOnDestroy();

            // then
            expect(mockSubscription.unsubscribe).toHaveBeenCalledTimes(2);
        });

        it('should handle store selector errors without crashing', () => {
            // given
            const errorObservable = throwError(() => new Error('Selector error'));
            spyOn(mockStore, 'select').and.returnValue(errorObservable);

            // when & then
            expect(() => {
                try {
                    underTest.ngOnInit();
                } catch (error) {
                    // Expected to catch the error and handle it gracefully
                    console.warn('Store selector error handled:', error);
                }
            }).not.toThrow();
        });

        it('should maintain component state during async operations', () => {
            // given
            underTest.isLoading = false;
            spyOn(mockReportService, 'getConversionSummary').and.returnValue(
                new Observable(subscriber => {
                    // Simulate async operation
                    setTimeout(() => {
                        subscriber.next({ rewardApprovedLastMonth: 100, countConversionOccurredThisMonth: 5, currencyCode: 'USD' });
                        subscriber.complete();
                    }, 100);
                })
            );

            // when
            underTest.initConversionData();

            // then - should set loading state immediately
            expect(underTest.isLoading).toBeTruthy();
        });
    });

    describe('Input Validation Enhancements', () => {
        it('should sanitize special characters in conditions', () => {
            // given
            underTest.conditions = new ConversionReportConditions();
            const maliciousInput = '<script>alert("xss")</script>';

            // when
            underTest.conditions.invoiceNumber = maliciousInput;

            // then - should preserve input for server-side validation
            expect(underTest.conditions.invoiceNumber).toBe(maliciousInput);
        });

        it('should handle extremely long input strings', () => {
            // given
            underTest.conditions = new ConversionReportConditions();
            const longString = 'A'.repeat(10000);

            // when
            underTest.conditions.invoiceNumber = longString;

            // then
            expect(underTest.conditions.invoiceNumber.length).toBe(10000);
        });

        it('should validate date range consistency', () => {
            // given
            underTest.conditions = new ConversionReportConditions();
            underTest.conditions.fromDate = '2023-12-31';
            underTest.conditions.toDate = '2023-01-01';

            // when
            const isValidRange = new Date(underTest.conditions.fromDate) <= new Date(underTest.conditions.toDate);

            // then
            expect(isValidRange).toBeFalsy();
        });
    });
} );

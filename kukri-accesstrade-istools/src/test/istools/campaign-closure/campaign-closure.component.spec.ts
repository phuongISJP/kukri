import {
    CampaignClosure,
    CampaignClosureComponent,
    CampaignClosureConditions,
    CampaignClosureSummary,
    CampaignService,
    CountryService,
    DateRangePickerService,
    Item,
    ItemValuesPipe,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from '../../../app';
import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { Observable, of, Subject, throwError } from 'rxjs';
import {
    CampaignClosureService
} from 'src/app/shared/services/campaign-closure/campaign.closure.service';
import {
    campaignClosureStatus,
    REQUEST_TIMEOUT,
    statusToChanges
} from 'src/app/shared/constants/campaign-closure';
import {
    PendingForMerchantPaymentConfiguration
} from 'src/app/shared/models/campaign-closure/pending-for-merchant-payment-configurations.model';
import { MatDialog } from '@angular/material';
import * as moment from 'moment';
import { env } from '../../../environments/environment';

class MockMomentService {
    getMonthToday(): string {
        return '';
    }
    getMonthMonthsBefore(): string {
        return '';
    }
    getMomentDate(): moment.Moment {
        return null;
    }
    getDateToday(): string {
        return '';
    }
}

class MockDateRangePickerService {
}

class MockCountryService {
    getActiveCountries() {
    }

    getStaffCountryCode() {
    }
}

class MockCampaignService {
    getCampaigns( keyword: string, countryCode: string ): Item[] {
        return null;
    }
}

class MockDialog {
    open(): void {
        return;
    }
}
class MockCampaignClosureService {
    getPagingCampaignClosures(pagePath: string): Observable<any> {
        return null;
    }
    getDefaultCampaignClosures(conditions: CampaignClosureConditions): Observable<any> {
        return null;
    }
    findSummary(key: string): Observable<any> {
        return null;
    }
    requestSummary(conditions: CampaignClosureConditions): Observable<any> {
        return null;
    }
    updateCampaignClosureStatus(campaignClosureIds: number[]): Observable<number> {
        return null;
    }
    getPendingForMerchantPaymentConfigurations(): Observable<any> {
        return null;
    }
    asyncExport(conditions: CampaignClosureConditions): Observable<any> {
        return null;
    }
}

class MockItemValuesPipe {
    transform(items: Item[], separator: string): string {
        return null;
    }
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters? ): Observable<string> {
        return null;
    }
}

class MockPermissionService {
    hasPermission() {
    }
}

const countries = [{ code: 'ID', name: 'Indonesia', zoneId: 'Asia/Jakarta' }, { code: 'MY', name: 'Malaysia', zoneId: 'Asia/Kuala_Lumpur' }];
describe( 'CampaignClosureComponent Test', () => {
    let underTest: CampaignClosureComponent;
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockCampaignService = new MockCampaignService();
    const mockCampaignClosureService = new MockCampaignClosureService();
    const mockItemValuesPipe = new MockItemValuesPipe();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockLocalizationService = new MockLocalizationService();
    const mockPermissionService = new MockPermissionService();
    const mockCampaignKeyword$: Subject<string> = new Subject();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CampaignClosureService, useValue: mockCampaignClosureService },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        } );
    } );

    beforeEach( inject( [CountryService, MomentService, DateRangePickerService, CampaignService,
            CampaignClosureService, ItemValuesPipe, StaffAccountService, LocalizationService, PermissionService],
        ( countryService: CountryService,
          momentService: MomentService,
          dateRangePickerService: DateRangePickerService,
          campaignService: CampaignService,
          campaignClosureService: CampaignClosureService,
          itemValuesPipe: ItemValuesPipe,
          staffAccountService: StaffAccountService,
          localizationService: LocalizationService,
          permissionService: PermissionService,
          dialog: MatDialog ) => {
            underTest = new CampaignClosureComponent( countryService, momentService, dateRangePickerService, campaignService,
                campaignClosureService, itemValuesPipe, staffAccountService, localizationService, permissionService, dialog );
        } ) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        underTest.conditions = new CampaignClosureConditions( 'fromMonth', 'toMonth' );
        underTest.pendingForMerchantPaymentConfigurations = [];
        spyOn( underTest, 'hasViewCampaignClosurePermission' ).and.stub();
        spyOn( underTest, 'initCountryCode' ).and.stub();
        spyOn( underTest, 'initDefaultCondition' ).and.stub();
        spyOn( underTest, 'initMonthRangePicker' ).and.stub();
        spyOn( underTest, 'setPendingForMerchantPaymentConfigurations' ).and.stub();
        spyOn( underTest, 'setStatusToChange' ).and.stub();
        spyOn( underTest.campaignKeyword$, 'subscribe').and.callFake( (callback) => {
            return mockCampaignKeyword$.asObservable();
        });

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.hasViewCampaignClosurePermission ).toHaveBeenCalled();
        expect( underTest.initCountryCode ).toHaveBeenCalled();
        expect( underTest.initDefaultCondition ).toHaveBeenCalled();
        expect( underTest.initMonthRangePicker ).toHaveBeenCalledWith( underTest.conditions.fromMonth, underTest.conditions.toMonth );
        expect( underTest.setPendingForMerchantPaymentConfigurations ).toHaveBeenCalled();
        expect( underTest.setStatusToChange ).toHaveBeenCalled();
        expect( underTest.campaignKeyword$.subscribe ).toHaveBeenCalled();
    } );

    it( 'Method initCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode = 'countryCode';
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( 'countryCode' );
        expect( underTest.countries ).toEqual( countries );
    } );

    it( 'Method initCountryCode SHOULD set correct values for some variables WHEN error occurs', () => {
        // given
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( '' );
    } );

    it( 'Method initDefaultCondition SHOULD set data correctly WHEN called', () => {
        // given
        const lastMonth = 'lastMonth';
        spyOn( mockMomentService, 'getMonthMonthsBefore' ).and.returnValue( lastMonth );

        // when
        underTest.initDefaultCondition();

        // then
        expect( lastMonth ).toEqual( underTest.conditions.fromMonth );
        expect( lastMonth ).toEqual( underTest.conditions.toMonth );
    } );

    it( 'Method loadCampaigns SHOULD load campaigns correctly WHEN called', () => {
        // given
        const inputConditions = 'conditions';
        const campaignNames = [new Item( 'campaign name', '' )];
        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( of( campaignNames ) );

        // when
        underTest.loadCampaigns( inputConditions );

        // then
        expect( campaignNames ).toEqual( underTest.campaignNames );
    } );

    it( 'Method setPage SHOULD set data correctly WHEN called', () => {
        // given
        underTest.currentPage = 1;

        // when
        underTest.setPage( 2 );

        // then
        expect( underTest.currentPage ).toBe( 2 );
    } );

    it( 'Method pageChanged SHOULD call set page and initCheckList WHEN the current page is not same as event current page', () => {
        // given
        underTest.conditions = new CampaignClosureConditions('2022-01-01', '2022-01-31');
        underTest.conditions.page = 1;
        underTest.conditions.limit = 10;
        underTest.currentPage = 9;
        const event = 10;
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'initCheckList' ).and.stub();
        spyOn( underTest, 'loadCampaignClosureDetail').and.stub();

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.setPage ).toHaveBeenCalledWith( 10 );
        expect( underTest.initCheckList ).toHaveBeenCalledWith();
        expect( underTest.loadCampaignClosureDetail).toHaveBeenCalledWith(underTest.currentPageSize, event);
        expect( underTest.isCampaignClosureTableLoading).toBeTruthy();
        expect(underTest.isAllChecked).toBeFalsy();
    } );

    it( 'Method pageChanged SHOULD not call set page and initCheckList WHEN the current page is same as event current page', () => {
        // given
        underTest.currentPage = 10;
        const event = 10;
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'initCheckList' ).and.stub();

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.setPage ).not.toHaveBeenCalled();
        expect( underTest.initCheckList ).not.toHaveBeenCalledWith();

    } );

    it( 'Method search SHOULD work correctly WHEN called', () => {
        // given
        const fromDate = '2021-11';
        const toDate = '2021-11';
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        underTest.conditions = conditions;
        const pendingForMerchantPaymentConfiguration = {countryCode: 'MY', hasPendingMerchantPayment: false};
        underTest.pendingForMerchantPaymentConfigurations = [pendingForMerchantPaymentConfiguration];
        spyOn( mockItemValuesPipe, 'transform' ).and.returnValue( '1' );
        spyOn(underTest, 'setStatusToChange').and.stub();
        spyOn(underTest, 'loadCampaignClosureDetail').and.stub();
        spyOn(underTest, 'requestCampaignClosureSummary').and.stub();
        spyOn(underTest, 'prepareCampaignClosureConditions').and.stub();

        // when
        underTest.search();

        // then
        expect( underTest.selectedCampaignClosureStatus ).toBe( campaignClosureStatus.validating );
        expect( underTest.setStatusToChange ).toHaveBeenCalled();
        expect( underTest.prepareCampaignClosureConditions ).toHaveBeenCalled();
        expect( underTest.loadCampaignClosureDetail ).toHaveBeenCalled();
        expect( underTest.requestCampaignClosureSummary ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaignClosureDetail SHOULD set data correctly WHEN called', () => {
        // given
        const fromDate = '2021-11';
        const toDate = '2021-11';
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.selectedCampaignClosureStatus = campaignClosureStatus.validating;
        underTest.conditions = conditions;
        const pageSize = 10;
        const pageNo = 1;
        const contentData = [];
        const count = 100;
        const expected = {content: contentData, totalCount: count};
        spyOn( mockCampaignClosureService, 'getDefaultCampaignClosures' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'initCheckList' ).and.stub();

        // when
        underTest.loadCampaignClosureDetail( pageSize, pageNo);

        // then
        expect(underTest.campaignClosures).toBe(contentData);
        expect(underTest.totalItems ).toBe(count);
        expect(underTest.isCampaignClosureTableLoading ).toBeFalsy();
        expect(underTest.initCheckList ).toHaveBeenCalled();
    } );

    it('Method requestCampaignClosureSummary SHOULD set data correctly WHEN called', fakeAsync(() => {
        // given
        const fromDate = '2021-11';
        const toDate = '2021-11';
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.selectedCampaignClosureStatus = campaignClosureStatus.validating;
        underTest.conditions = conditions;

        const cacheKey = 'cacheKey';
        const summaryData: CampaignClosureSummary = new CampaignClosureSummary();
        summaryData.loadedTime = '2021-11';
        summaryData.currency = 'USD';

        spyOn(mockCampaignClosureService, 'requestSummary').withArgs(underTest.conditions).and.returnValue(of(cacheKey));
        spyOn(mockCampaignClosureService, 'findSummary').withArgs(cacheKey).and.returnValue(of(summaryData));

        // when
        underTest.requestCampaignClosureSummary();
        tick(env.findCampaignClosureSummaryInterval);

        // then
        expect(underTest.isCampaignClosureSummaryLoading).toBeFalsy();
        expect(underTest.isTimeOut).toBeFalsy();
        expect(underTest.campaignClosureSummary).toEqual(summaryData);
        expect(underTest.currencyCode).toEqual('USD');
    }));

    it('Method requestCampaignClosureSummary SHOULD handle timeout correctly', fakeAsync(() => {
        // given
        const fromDate = '2021-11';
        const toDate = '2021-11';
        underTest.conditions = new CampaignClosureConditions( fromDate, toDate );

        spyOn(mockCampaignClosureService, 'requestSummary').and.returnValue(throwError({ name: 'TimeoutError' }));

        // when
        underTest.requestCampaignClosureSummary();
        tick(REQUEST_TIMEOUT);

        // then
        expect(underTest.isTimeOut).toBeTruthy();
        expect(underTest.isCampaignClosureSummaryLoading).toBeFalsy();
    }));

    it( 'Method confirmPopup SHOULD call processUpdateStatus WHEN confirmed is true', () => {
        // given
        spyOn( underTest, 'processUpdateStatus' ).and.stub();

        // when
        underTest.confirmPopup( true );

        // then
        expect( underTest.processUpdateStatus ).toHaveBeenCalledWith();
    } );

    it( 'Method confirmPopup SHOULD set correct data and not call processUpdateStatus WHEN confirmed is false', () => {
        // given
        spyOn( underTest, 'processUpdateStatus' ).and.stub();

        // when
        underTest.confirmPopup( false );

        // then
        expect( underTest.processUpdateStatus ).not.toHaveBeenCalledWith();
        expect( underTest.showCloseCampaignPopup ).toBe( false );
        expect( underTest.showFinishValidatePopup ).toBe( false );
    } );

    it( 'Method processUpdateStatus SHOULD call search WHEN response is 200', () => {
        // given
        underTest.checkList = [true, true, false];
        const campaignClosureItem1: CampaignClosure = new CampaignClosure(1, '2021-11', '2021-11', 1, 'a');
        const campaignClosureItem2: CampaignClosure = new CampaignClosure(2, '2021-11', '2021-11', 2, 'a');
        const campaignClosureItem3: CampaignClosure = new CampaignClosure(3, '2021-11', '2021-11', 3, 'a');
        const campaignClosures: CampaignClosure[] = [campaignClosureItem1, campaignClosureItem2, campaignClosureItem3];
        underTest.campaignClosures = campaignClosures;
        spyOn( mockCampaignClosureService, 'updateCampaignClosureStatus' ).and.returnValue( of(200));
        spyOn( underTest, 'search' ).and.stub();

        // when
        underTest.processUpdateStatus();

        // then
        expect( underTest.search ).toHaveBeenCalledWith();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.showCloseCampaignPopup ).toBe( false );
        expect( underTest.showFinishValidatePopup ).toBe( false );
    } );

    it( 'Method processUpdateStatus SHOULD set correct data WHEN occurred error', () => {
        // given
        underTest.checkList = [true, true, false];
        const campaignClosureItem1: CampaignClosure = new CampaignClosure(1, '2021-11', '2021-11', 1, 'a');
        const campaignClosureItem2: CampaignClosure = new CampaignClosure(2, '2021-11', '2021-11', 2, 'a');
        const campaignClosureItem3: CampaignClosure = new CampaignClosure(3, '2021-11', '2021-11', 3, 'a');
        const campaignClosures: CampaignClosure[] = [campaignClosureItem1, campaignClosureItem2, campaignClosureItem3];
        underTest.campaignClosures = campaignClosures;
        spyOn( mockCampaignClosureService, 'updateCampaignClosureStatus' ).and.returnValue( throwError( '' ));
        spyOn( underTest, 'search' ).and.stub();

        // when
        underTest.processUpdateStatus();

        // then
        expect( underTest.search ).not.toHaveBeenCalledWith();
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.showCloseCampaignPopup ).toBe( false );
        expect( underTest.showFinishValidatePopup ).toBe( false );
    } );

    it( 'Method setPendingForMerchantPaymentConfigurations SHOULD set correct data WHEN called', () => {
        // given
        const pendingForMerchantPaymentConfiguration = {countryCode: 'MY', hasPendingMerchantPayment: false};
        spyOn( mockCampaignClosureService, 'getPendingForMerchantPaymentConfigurations' ).and.returnValue( of([pendingForMerchantPaymentConfiguration]));

        // when
        underTest.setPendingForMerchantPaymentConfigurations();

        // then
        expect( underTest.pendingForMerchantPaymentConfigurations ).toEqual( [pendingForMerchantPaymentConfiguration] );
    } );

    it( 'Method setStatusToChange SHOULD set correct data WHEN called', () => {
        // given
        const pendingForMerchantPaymentConfiguration: PendingForMerchantPaymentConfiguration = {countryCode: 'MY', hasPendingMerchantPayment: true};
        const fromDate = '2021-11';
        const toDate = '2021-11';
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.selectedCampaignClosureStatus = campaignClosureStatus.validating;
        underTest.pendingForMerchantPaymentConfigurations = [pendingForMerchantPaymentConfiguration];
        underTest.selectedCountryCode = 'MY';
        underTest.conditions = conditions;

        // when
        underTest.setStatusToChange();

        // then
        expect( underTest.statusToChange ).toBe( statusToChanges.finish );
    } );

    it( 'Method showDownloadConfirmationPopup SHOULD set correct data WHEN called', () => {
        // given
        const email = 'email';
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( of( email ) );
        spyOn( underTest, 'setDownloadConfirmationPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setEmailUpdatePopupConfiguration' ).and.stub();
        spyOn( underTest, 'processError' ).and.stub();

        // when
        underTest.showDownloadConfirmationPopup();

        // then
        expect( underTest.setDownloadConfirmationPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.email ).toEqual( email );
        expect( underTest.isShowDownloadConfirmationPopup ).toBeTruthy();
        expect( underTest.setEmailUpdatePopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.processError ).not.toHaveBeenCalled();
    } );

    it( 'Method showDownloadConfirmationPopup SHOULD set email update popup configuration WHEN can not find the given email', () => {
        // given
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( of( undefined ) );
        spyOn( underTest, 'setDownloadConfirmationPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setEmailUpdatePopupConfiguration' ).and.stub();
        spyOn( underTest, 'processError' ).and.stub();

        // when
        underTest.showDownloadConfirmationPopup();

        // then

        expect( underTest.email ).toEqual( undefined );
        expect( underTest.setEmailUpdatePopupConfiguration ).toHaveBeenCalled();
        expect( underTest.isShowDownloadConfirmationPopup ).toBeFalsy();
        expect( underTest.setDownloadConfirmationPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.processError ).not.toHaveBeenCalled();
    } );

    it( 'Method showDownloadConfirmationPopup SHOULD handle error WHEN can not call getEmail', () => {
        // given
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'setDownloadConfirmationPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setEmailUpdatePopupConfiguration' ).and.stub();
        spyOn( underTest, 'processError' ).and.stub();

        // when
        underTest.showDownloadConfirmationPopup();

        // then
        expect( underTest.email ).toEqual( undefined );
        expect( underTest.isShowDownloadConfirmationPopup ).toBeFalsy();
        expect( underTest.setEmailUpdatePopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setDownloadConfirmationPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.processError ).toHaveBeenCalled();
    } );

    it( 'Method confirmDownloadProcess SHOULD set correct data and show download process information popup WHEN called', () => {
        // given
        spyOn( underTest, 'prepareCampaignClosureConditions' ).and.stub();
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();
        spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();
        spyOn( mockCampaignClosureService, 'asyncExport' ).and.returnValue( of( 200 ) );

        // when
        underTest.confirmDownloadProcess( true );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setDownloadProcessInformationPopConfiguration ).toHaveBeenCalled();
        expect( underTest.setDownloadFailPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.prepareCampaignClosureConditions ).toHaveBeenCalled();
    } );

    it( 'Method confirmDownloadProcess SHOULD set correct data and show download fail popup WHEN can not call asyncExport ', () => {
        // given
        spyOn( underTest, 'prepareCampaignClosureConditions' ).and.stub();
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();
        spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();
        spyOn( mockCampaignClosureService, 'asyncExport' ).and.returnValue( throwError( '' ) );

        // when
        underTest.confirmDownloadProcess( true );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setDownloadProcessInformationPopConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setDownloadFailPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.prepareCampaignClosureConditions ).toHaveBeenCalled();
    } );

    it( 'Method confirmDownloadProcess SHOULD set correct data and does not call asyncExport WHEN given isConffirmed is false  ', () => {
        // given
        spyOn( underTest, 'prepareCampaignClosureConditions' ).and.stub();
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();
        spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();
        spyOn( mockCampaignClosureService, 'asyncExport' ).and.stub();

        // when
        underTest.confirmDownloadProcess( false );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isShowDownloadConfirmationPopup  ).toBeFalsy();
        expect( underTest.prepareCampaignClosureConditions ).not.toHaveBeenCalled();
        expect( mockCampaignClosureService.asyncExport ).not.toHaveBeenCalled();
        expect( underTest.setDownloadProcessInformationPopConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setDownloadFailPopupConfiguration ).not.toHaveBeenCalled();
    } );

    it( 'Method searchBy SHOULD work correctly WHEN called', () => {
        // given
        const campaignId = 1;
        underTest.selectedCountryCode = 'MY';
        const fromDate = '2021-11';
        const toDate = '2021-11';
        const conditions = new CampaignClosureConditions(fromDate, toDate);
        conditions.selectedCampaignClosureStatus = campaignClosureStatus.validating;
        underTest.conditions = conditions;
        spyOn(underTest, 'setStatusToChange').and.stub();
        spyOn(underTest, 'loadCampaignClosureDetail').and.stub();
        spyOn(underTest, 'requestCampaignClosureSummary').and.stub();

        // when
        underTest.searchBy(campaignId);

        // then
        expect( underTest.selectedCampaignClosureStatus ).toBe( campaignClosureStatus.validating );
        expect( underTest.conditions.countryCode ).toBe( 'MY' );
        expect( underTest.conditions.campaignIds ).toBe( '1' );
        expect( underTest.isCampaignClosureSummaryLoading ).toBeTruthy();
        expect( underTest.setStatusToChange ).toHaveBeenCalled();
        expect( underTest.loadCampaignClosureDetail ).toHaveBeenCalled();
        expect( underTest.requestCampaignClosureSummary ).toHaveBeenCalled();
    } );

    it( 'Method setTablePageSize SHOULD set correct data and call loadCampaignClosureDetail WHEN isSearched is true', () => {
        // given
        const expected = 15;
        spyOn( underTest, 'loadCampaignClosureDetail' ).and.stub();
        underTest.isSearched = true;

        // when
        underTest.setTablePageSize( expected );

        // then
        expect( underTest.currentPageSize ).toBe( expected );
        expect( underTest.currentPage ).toBe( 1 );
        expect( underTest.loadCampaignClosureDetail ).toHaveBeenCalled();
    } );

    it( 'Method setTablePageSize SHOULD set correct data and not call loadCampaignClosureDetail WHEN isSearched is false', () => {
        // given
        const expected = 15;
        spyOn( underTest, 'loadCampaignClosureDetail' ).and.stub();
        underTest.isSearched = false;

        // when
        underTest.setTablePageSize( expected );

        // then
        expect( underTest.currentPageSize ).toBe( expected );
        expect( underTest.currentPage ).toBe( 1 );
        expect( underTest.loadCampaignClosureDetail ).not.toHaveBeenCalled();
    } );

    it( 'Method prepareCampaignClosureConditions SHOULD set correct data WHEN called', () => {
        // give
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        const expectedCampaignIds = '2|3';
        const expectedCountryCode = 'VN';
        const expectedFromMonth = '2022-10-01';
        const expectedToMonth = '2022-11-01';
        const expectedStatus = campaignClosureStatus.closed;
        underTest.conditions = new CampaignClosureConditions( expectedFromMonth, expectedToMonth );
        underTest.selectedCampaignIds = expectedCampaignIds;
        underTest.selectedCountryCode = expectedCountryCode;
        underTest.selectedFromMonth = expectedFromMonth;
        underTest.selectedToMonth = expectedToMonth;
        underTest.selectedCampaignClosureStatus = expectedStatus;

        // when
        underTest.prepareCampaignClosureConditions();

        // then
        expect( underTest.conditions.selectedCampaignClosureStatus ).toBe( expectedStatus );
        expect( underTest.conditions.campaignIds ).toBe( expectedCampaignIds );
        expect( underTest.conditions.countryCode ).toBe( expectedCountryCode );
        expect( underTest.conditions.fromMonth ).toBe( expectedFromMonth );
        expect( underTest.conditions.toMonth ).toBe( expectedToMonth );
        expect( underTest.conditions.toMonth ).toBe( expectedToMonth );
    } );
} );

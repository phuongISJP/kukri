import { BehaviorSubject, Observable, of } from 'rxjs';
import { async, fakeAsync, inject, TestBed } from '@angular/core/testing';
import {
    AuthService,
    Campaign,
    CampaignService,
    CountryService,
    DateRangePickerService,
    EmailCountryCode,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    MomentService,
    Notification,
    NotificationService,
    notificationStyle,
    notificationType,
    NumberService,
    onboardingStatus,
    OnboardingTaskProgress,
    PopupConfiguration,
    PublisherAccountService,
    ReportService,
    Site,
    SiteService,
    StepStatus,
    SummaryReportConditions,
    SummaryReports,
    TopComponent
} from '../../../app';
import * as moment from 'moment';
import { MatDialog } from '@angular/material/dialog';
import { Response, ResponseOptions, } from '@angular/http';
import { Router } from '@angular/router';

class MockReportService {
    getSummaryReport( conditions: SummaryReportConditions, zoneId: string ): Observable<SummaryReports> {
        return Observable.of( new SummaryReports() );
    }
};

class MockLocalStorageService {
    getBooleanItem( key: string ): Observable<boolean> {
        return Observable.of( false );
    }

    setBooleanItem(key, value){
    }
}

class MockNumberService { };

class MockCampaignService {
    latestCampaigns: BehaviorSubject<any> = new BehaviorSubject( [] );
    latestCampaigns$: Observable<any> = this.latestCampaigns.asObservable();
    getLatestCampaigns(): Observable<Campaign[]> {
        return Observable.of( [] );
    }
    getPromotedCampaigns(): Observable<Campaign[]> {
        return Observable.of( [] );
    }

    listFeaturedCampaigns(): Observable<Campaign[]> {
        return Observable.of( [] );
    }

    listFastestGrowingCampaigns(): Observable<Campaign[]> {
        return Observable.of( [] );
    }

    listTopCampaigns(): Observable<Campaign[]> {
        return Observable.of( [] );
    }
};

class MockNotificationService {
    listNotifications(): Observable<Notification[]> {
        return Observable.of( [] );
    }

    insertViewedNotifications(): Observable<number> {
        return Observable.of( 1 )
    }
};

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
    listSites(): Observable<Site[]> {
        return Observable.of( [] );
    }
    setCurrentSiteId( currentSiteId: number ): void { }
};

class MockCountryService {
    publisherCountryCode: BehaviorSubject<any> = new BehaviorSubject( "" );
    publisherCountryCode$: Observable<any> = this.publisherCountryCode.asObservable();
    getZoneId(): Observable<String> {
        return Observable.of( "" );
    }
    getPublisherCountryCode(): Observable<string> {
        return Observable.of( "" );
    }
};

class MockMomentService {
    getDateToday(): string {
        return "";
    }
    getDateDaysBefore( numberOfDaysBefore: number ): string {
        return "";
    }
    getPeriodOfDays( startDate: string, endDate: string ): number {
        return 0;
    }
    getPeriodOfMonths( startDate: string, endDate: string ): number {
        return 0;
    }
    addDays( date: string, duration: number ): string {
        return "";
    }
    formatDate( momentDate: any, dateFormat: string ): string {
        return "";
    }
    getStartDateOfPreviousMonth( date: string, numberOfMonthsBefore: number ): string {
        return "";
    }
    getEndDateOfPreviousMonth( date: string, numberOfMonthsBefore: number ): string {
        return "";
    }
};

class MockDateRangePickerService {
    generateOptions( startDate: string, endDate: string, alwaysShowCalendars: boolean = true, showCustomRangeLabel: boolean = true ): any {
        return {
            options: {
                startDate: startDate,
                endDate: endDate,
                alwaysShowCalendars: alwaysShowCalendars,
                ranges: {
                    "This Month": [moment( startDate ).startOf( 'days' ),
                    moment( startDate ).endOf( 'days' )],
                    "Last Month": [moment( startDate ).subtract( 1, 'month' ).startOf( 'days' ),
                    moment( startDate ).subtract( 1, 'month' ).endOf( 'days' )],
                },
                showCustomRangeLabel: showCustomRangeLabel
            }
        }
    }
    gen
    getDateRanges(): any {
        return "";
    }
};

class MockAuthService {
    resendActivationLinkBy( emailCountryCode:EmailCountryCode ) : Observable<number> {
        return Observable.of( -123 );
    }
};
class MockPublisherAccountService {
    isAccountActivated(): Observable<boolean> {
        return Observable.of( false );
    }

    getOnboardingStatus(): Observable<String> {
        return Observable.of( "" );
    }

    getOnboardingTaskProgress(): Observable<any> {
        return Observable.of( "" );
    }

    getCurrency(): Observable<string> {
        return Observable.of( "" );
    }

    getEmail(): Observable<String> {
        return Observable.of( "" );
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {} ): Observable<string> {
        return Observable.of( "" );
    }
};

class MockMatDialog { }

class MockRouter {
    navigate( commands: any[], extras?: any ): void { }
}

describe( 'Test TopComponent: ', () => {
    let underTest: TopComponent;
    const mockReportService = new MockReportService;
    const mockNumberService = new MockNumberService;
    const mockCampaignService = new MockCampaignService;
    const mockNotificationService = new MockNotificationService;
    const mockSiteService = new MockSiteService;
    const mockCountryService = new MockCountryService;
    const mockMomentService = new MockMomentService;
    const mockDateRangePickerService = new MockDateRangePickerService;
    const mockLocalizationService = new MockLocalizationService;
    const mockPublisherAccountService = new MockPublisherAccountService;
    const canShowNoActiveSitePopup = 'canShowNoActiveSitePopup';
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockMatDialog: MockMatDialog = new MockMatDialog();
    const mockRouter: MockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ReportService, useValue: mockReportService },
                { provide: NumberService, useValue: mockNumberService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: NotificationService, useValue: mockNotificationService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: AuthService, useValue: mockAuthService },
                { provide: Router, useValue: mockRouter },
                { provide: MatDialog, useValue: mockMatDialog }
            ]
        });
    });

    beforeEach( inject( [
        ReportService,
        NumberService,
        CampaignService,
        NotificationService,
        SiteService,
        CountryService,
        MomentService,
        DateRangePickerService,
        LocalizationService,
        PublisherAccountService,
        LocalStorageService,
        AuthService,
        Router,
        MatDialog
    ], (
        reportService: ReportService,
        numberService: NumberService,
        campaignService: CampaignService,
        notificationService: NotificationService,
        siteService: SiteService,
        countryService: CountryService,
        momentService: MomentService,
        dateRangePickerService: DateRangePickerService,
        localizationService: LocalizationService,
        publisherAccountService: PublisherAccountService,
        localStorageService: LocalStorageService,
        authService: AuthService,
        router: Router,
        dialog: MatDialog
    ) => {
        underTest = new TopComponent( reportService,
            numberService,
            campaignService,
            notificationService,
            siteService,
            countryService,
            momentService,
            dateRangePickerService,
            localizationService,
            publisherAccountService,
            localStorageService,
            authService,
            router,
            dialog );
        localStorage.clear();
    } ) );

    it( "Method initConditions SHOULD set correct conditions WHEN conditions have not local storage", () => {
        // given
        const today = "2018-01-03";
        const yesterday = "2018-01-02";
        const expected = new SummaryReportConditions( today, today, yesterday, yesterday );
        spyOn( mockMomentService, "getDateToday" ).and.returnValue( today );
        spyOn( mockMomentService, "getDateDaysBefore" ).and.returnValue( yesterday );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions ).toEqual( expected );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalled();
    });

    it( "Method initConditions SHOULD set correct conditions WHEN conditions have local storage", () => {
        // given
        const ranges = {
            "Today": [moment( "2018-04-02" ), moment( "2018-04-02" )],
            "Yesterday": [moment( "2018-04-01" ), moment( "2018-04-01" )]
        };
        const momentRange = {
            start: moment( "2018-04-02" ),
            end: moment( "2018-04-02" )
        }
        localStorage.setItem( localStorageName.summaryReport, "Today" );
        spyOn( mockMomentService, "getDateToday" ).and.stub();
        spyOn( mockMomentService, "getDateDaysBefore" ).and.stub();
        spyOn( mockDateRangePickerService, "getDateRanges" ).and.returnValue( ranges );
        spyOn( underTest, "onDateRangeSelected" ).and.stub();

        // when
        underTest.initConditions();

        // then
        expect( underTest.onDateRangeSelected ).toHaveBeenCalledWith( momentRange, false );
        expect( mockMomentService.getDateToday ).not.toHaveBeenCalled();
        expect( mockMomentService.getDateDaysBefore ).not.toHaveBeenCalled();
    });

    it( "Method initDateRangePicker SHOULD set correct date range picker options WHEN called", () => {
        // given
        const fromDate = "2018-01-03";
        const toDate = "2018-01-05";
        const expected = {
            options: {
                startDate: fromDate,
                endDate: toDate,
                alwaysShowCalendars: false,
                ranges: {
                    "This Month": [moment( fromDate ).startOf( 'days' ),
                    moment( fromDate ).endOf( 'days' )],
                    "Last Month": [moment( fromDate ).subtract( 1, 'month' ).startOf( 'days' ),
                    moment( fromDate ).subtract( 1, 'month' ).endOf( 'days' )],
                },
                showCustomRangeLabel: false
            }
        }

        // when
        underTest.initDateRangePicker( fromDate, toDate );

        // then
        expect( underTest.dateRangePicker ).toEqual( expected );
    });

    it( "Method isMonthlyConditions SHOULD return true WHEN range is month", () => {
        // given
        const startDate = moment( '2018-04-01' );
        const endDate = moment( '2018-04-30' );
        const momentRange = {
            start: startDate,
            end: endDate
        };

        // when
        const actual = underTest.isMonthlyConditions( momentRange )

        // then
        expect( actual ).toBeTruthy();
    });

    it( "Method isMonthlyConditions SHOULD return false WHEN end date is not end of month", () => {
        // given
        const startDate = moment( '2018-04-01' );
        const endDate = moment( '2018-04-15' );
        const momentRange = {
            start: startDate,
            end: endDate
        };

        // when
        const actual = underTest.isMonthlyConditions( momentRange );

        // then
        expect( actual ).toBeFalsy();
    });

    it( "Method isMonthlyConditions SHOULD return false WHEN start date is not start of month", () => {
        // given
        const startDate = moment( '2018-04-02' );
        const endDate = moment( '2018-04-30' );
        const momentRange = {
            start: startDate,
            end: endDate
        };

        // when
        const actual = underTest.isMonthlyConditions( momentRange );

        // then
        expect( actual ).toBeFalsy();
    });

    it( "Method onDateRangeSelected SHOULD set correct date range picker options WHEN range is not monthly condition", () => {
        // given
        const fromDate = "2018-01-10";
        const toDate = "2018-01-12";
        const compareFromDate = "2018-01-07";
        const compareToDate = "2018-01-09";
        const momentRange = {
            start: "start",
            end: "end"
        };
        const expected = new SummaryReportConditions( fromDate, toDate, compareFromDate, compareToDate );
        underTest.conditions = new SummaryReportConditions( "", "", "", "" );
        spyOn( mockMomentService, "getPeriodOfDays" ).and.returnValue( 2 );
        spyOn( mockMomentService, "formatDate" ).and.callFake( function( date: string ) {
            if ( date == "start" ) {
                return fromDate;
            }
            return toDate;
        });
        spyOn( mockMomentService, "addDays" ).and.callFake( function( date: string, duration: number ) {
            if ( date == fromDate && duration == -3 ) {
                return compareFromDate;
            }
            return compareToDate;
        });
        spyOn( mockMomentService, "getStartDateOfPreviousMonth" ).and.stub();
        spyOn( mockMomentService, "getEndDateOfPreviousMonth" ).and.stub();
        spyOn( underTest, "showReport" ).and.stub();
        spyOn( underTest, "setDateKeyToLocalStorage" ).and.stub();
        spyOn( underTest, "isMonthlyConditions" ).and.returnValue( false );

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.conditions ).toEqual( expected );
        expect( underTest.showReport ).toHaveBeenCalled();
        expect( mockMomentService.getStartDateOfPreviousMonth ).not.toHaveBeenCalled();
        expect( mockMomentService.getEndDateOfPreviousMonth ).not.toHaveBeenCalled();
    });

    it( "Method onDateRangeSelected SHOULD set correct date range picker options WHEN range is monthly condition", () => {
        // given
        const fromDate = "2018-04-01";
        const toDate = "2018-04-30";
        const compareFromDate = "2018-03-01";
        const compareToDate = "2018-03-31";
        const momentRange = {
            start: "start",
            end: "end"
        };
        const expected = new SummaryReportConditions( fromDate, toDate, compareFromDate, compareToDate );
        underTest.conditions = new SummaryReportConditions( "", "", "", "" );
        spyOn( mockMomentService, "getPeriodOfDays" ).and.stub();
        spyOn( mockMomentService, "formatDate" ).and.callFake( function( date: string ) {
            if ( date == "start" ) {
                return fromDate;
            }
            return toDate;
        });
        spyOn( mockMomentService, "addDays" ).and.stub();
        spyOn( mockMomentService, "getPeriodOfMonths" ).and.returnValue( 0 );
        spyOn( mockMomentService, "getStartDateOfPreviousMonth" ).and.returnValue( compareFromDate );
        spyOn( mockMomentService, "getEndDateOfPreviousMonth" ).and.returnValue( compareToDate );
        spyOn( underTest, "showReport" ).and.stub();
        spyOn( underTest, "setDateKeyToLocalStorage" ).and.stub();
        spyOn( underTest, "isMonthlyConditions" ).and.returnValue( true );

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.conditions ).toEqual( expected );
        expect( underTest.showReport ).toHaveBeenCalled();
        expect( mockMomentService.getPeriodOfDays ).not.toHaveBeenCalled();
        expect( mockMomentService.addDays ).not.toHaveBeenCalled();
    });

    it( "Method onDateRangeSelected SHOULD set correct date range picker options and not called show report WHEN given show report option is false", () => {
        // given
        const fromDate = "2018-04-01";
        const toDate = "2018-04-30";
        const compareFromDate = "2018-03-01";
        const compareToDate = "2018-03-31";
        const momentRange = {
            start: "start",
            end: "end"
        };
        const expected = new SummaryReportConditions( fromDate, toDate, compareFromDate, compareToDate );
        underTest.conditions = new SummaryReportConditions( "", "", "", "" );
        spyOn( mockMomentService, "getPeriodOfDays" ).and.stub();
        spyOn( mockMomentService, "formatDate" ).and.callFake( function( date: string ) {
            if ( date == "start" ) {
                return fromDate;
            }
            return toDate;
        });
        spyOn( mockMomentService, "addDays" ).and.stub();
        spyOn( mockMomentService, "getPeriodOfMonths" ).and.returnValue( 0 );
        spyOn( mockMomentService, "getStartDateOfPreviousMonth" ).and.returnValue( compareFromDate );
        spyOn( mockMomentService, "getEndDateOfPreviousMonth" ).and.returnValue( compareToDate );
        spyOn( underTest, "showReport" ).and.stub();
        spyOn( underTest, "setDateKeyToLocalStorage" ).and.stub();
        spyOn( underTest, "isMonthlyConditions" ).and.returnValue( true );

        // when
        underTest.onDateRangeSelected( momentRange, false );

        // then
        expect( underTest.conditions ).toEqual( expected );
        expect( underTest.showReport ).not.toHaveBeenCalled();
        expect( mockMomentService.getPeriodOfDays ).not.toHaveBeenCalled();
        expect( mockMomentService.addDays ).not.toHaveBeenCalled();
    });

    it( "Method hasValidSites SHOULD return false WHEN no approved site and all sites are rejected", () => {
        // given
        underTest.hasApprovedSite = false;
        underTest.allSitesHaveBeenRejected = true;

        // when
        const actual = underTest.hasValidSites();

        // then
        expect( actual ).toBeFalsy();
    });

    it( "Method hasValidSites SHOULD return false WHEN approved site and all sites are rejected", () => {
        // given
        underTest.hasApprovedSite = true;
        underTest.allSitesHaveBeenRejected = true;

        // when
        const actual = underTest.hasValidSites();

        // then
        expect( actual ).toBeTruthy();
    });

    it( "Method hasValidSites SHOULD return false WHEN no approved site and all sites are not rejected", () => {
        // given
        underTest.hasApprovedSite = false;
        underTest.allSitesHaveBeenRejected = false;

        // when
        const actual = underTest.hasValidSites();

        // then
        expect( actual ).toBeTruthy();
    });

    it( "Method hasValidSites SHOULD return true WHEN approved site and all sites are not rejected", () => {
        // given
        underTest.hasApprovedSite = true;
        underTest.allSitesHaveBeenRejected = false;

        // when
        const actual = underTest.hasValidSites();

        // then
        expect( actual ).toBeTruthy();
    });

    it( "Method setPopupConfiguration SHOULD not set popup message WHEN given pop status is false and has valid sites", () => {
        // given
        localStorage.setItem( canShowNoActiveSitePopup, "0" );
        spyOn( underTest, "hasValidSites" ).and.callFake( function() {
            return true;
        });

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.isShowPopupAllow ).toBeFalsy();
        expect( underTest.popupConfiguration ).toBeUndefined();
    });

    it( "Method setPopupConfiguration SHOULD not set popup message WHEN given pop status is true and has valid sites", () => {
        // given
        localStorage.setItem( canShowNoActiveSitePopup, "1" );
        spyOn( underTest, "hasValidSites" ).and.returnValue( true );

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.isShowPopupAllow ).toBeFalsy();
        expect( underTest.popupConfiguration ).toBeUndefined();
    });

    it( "Method setPopupConfiguration SHOULD not set popup message WHEN given pop status is false and has not valid sites", () => {
        // given
        localStorage.setItem( canShowNoActiveSitePopup, "0" );
        spyOn( underTest, "hasValidSites" ).and.returnValue( false );

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.isShowPopupAllow ).toBeFalsy();
        expect( underTest.popupConfiguration ).toBeUndefined();
    });

    it( "Method setPopupConfiguration SHOULD set correct popup message WHEN given pop status is true and has not valid sites and all sites are not rejected", () => {
        // given
        localStorage.setItem( canShowNoActiveSitePopup, "1" );
        spyOn( underTest, "hasValidSites" ).and.returnValue( false );
        underTest.popupConfiguration = new PopupConfiguration;
        underTest.allSitesHaveBeenRejected = false;

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.isShowPopupAllow ).toBeTruthy();
        expect( underTest.popupConfiguration ).not.toBeNull();
        expect( underTest.popupConfiguration.title ).toEqual( "Info" );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toEqual( "OK" );
        expect( underTest.popupConfiguration.message ).toEqual( "Your website is currently undergoing " +
            "our approval process. When it has been approved, the campaigns that you can apply " +
            "for will be displayed to you. Please wait until the approval process finishes." );
    });

    it( "Method setPopupConfiguration SHOULD set correct popup message WHEN given pop status is true and has not valid sites and all sites are rejected", () => {
        // given
        localStorage.setItem( canShowNoActiveSitePopup, "1" );
        spyOn( underTest, "hasValidSites" ).and.returnValue( false );
        underTest.popupConfiguration = new PopupConfiguration;
        underTest.allSitesHaveBeenRejected = true;

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.isShowPopupAllow ).toBeTruthy();
        expect( underTest.popupConfiguration ).not.toBeNull();
        expect( underTest.popupConfiguration.title ).toEqual( "Info" );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toEqual( "OK" );
        expect( underTest.popupConfiguration.message ).toEqual( "Your website has been rejected by " +
            "our approval process. Please make sure that your website's data is correct and " +
            "register it again." );
    });

    it( "Method checkSite SHOULD has approved site is true and all sites have been rejected is false WHEN current site id is not zero", () => {
        // given
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( 1 );
        spyOn( mockSiteService, "listSites" ).and.stub();
        spyOn( mockSiteService, "setCurrentSiteId" ).and.stub();

        // when
        underTest.checkSite();

        // then
        expect( underTest.allSitesHaveBeenRejected ).toBeFalsy();
        expect( underTest.hasApprovedSite ).toBeTruthy();
        expect( mockSiteService.listSites ).not.toHaveBeenCalled();
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
    });

    it( "Method checkSite SHOULD approved site is false and all sites have been rejected is false WHEN current site id is zero and given sites are reviewing", fakeAsync(() => {
        // given
        const sites: Site[] = [
            createSite( 1, "REVIEWING" ),
            createSite( 2, "REVIEWING" )
        ];
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( 0 );
        spyOn( mockSiteService, "listSites" ).and.returnValue( Observable.of( sites ) );
        spyOn( underTest, "setPopupConfiguration" ).and.stub();
        spyOn( mockSiteService, "setCurrentSiteId" ).and.stub();

        // when
        underTest.checkSite();

        // then
        expect( underTest.allSitesHaveBeenRejected ).toBeFalsy();
        expect( underTest.hasApprovedSite ).toBeFalsy;
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
    }) );

    it( "Method checkSite SHOULD approved site is false and all sites have been rejected is false WHEN current site id is zero and given sites are reviewing and rejected", fakeAsync(() => {
        // given
        const sites: Site[] = [
            createSite( 1, "REJECTED" ),
            createSite( 2, "REVIEWING" )
        ];
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( 0 );
        spyOn( mockSiteService, "listSites" ).and.returnValue( Observable.of( sites ) );
        spyOn( underTest, "setPopupConfiguration" ).and.stub();
        spyOn( mockSiteService, "setCurrentSiteId" ).and.stub();

        // when
        underTest.checkSite();

        // then
        expect( underTest.allSitesHaveBeenRejected ).toBeFalsy();
        expect( underTest.hasApprovedSite ).toBeFalsy;
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
    }) );

    it( "Method checkSite SHOULD approved site is false and all sites have been rejected is true WHEN current site id is zero and given sites are rejected", fakeAsync(() => {
        // given
        const sites: Site[] = [
            createSite( 1, "REJECTED" ),
            createSite( 2, "REJECTED" )
        ];
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( 0 );
        spyOn( mockSiteService, "listSites" ).and.returnValue( Observable.of( sites ) );
        spyOn( underTest, "setPopupConfiguration" ).and.stub();
        spyOn( mockSiteService, "setCurrentSiteId" ).and.stub();

        // when
        underTest.checkSite();

        // then
        expect( underTest.allSitesHaveBeenRejected ).toBeTruthy();
        expect( underTest.hasApprovedSite ).toBeFalsy;
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
    }) );

    it( "Method checkSite SHOULD approved site is true and all sites have been rejected is false WHEN current site id is zero and given sites are rejected and approved", fakeAsync(() => {
        // given
        const sites: Site[] = [
            createSite( 1, "APPROVED" ),
            createSite( 2, "REJECTED" )
        ];
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( 0 );
        spyOn( mockSiteService, "listSites" ).and.returnValue( Observable.of( sites ) );
        spyOn( underTest, "setPopupConfiguration" ).and.stub();
        spyOn( mockSiteService, "setCurrentSiteId" ).and.stub();

        // when
        underTest.checkSite();

        // then
        expect( underTest.allSitesHaveBeenRejected ).toBeFalsy();
        expect( underTest.hasApprovedSite ).toBeTruthy();
        expect( underTest.setPopupConfiguration ).not.toHaveBeenCalled();
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( 1 );
    }) );

    it( "Method setCurrency SHOULD set correct currency code WHEN called", fakeAsync(() => {
        // given
        const currencyCode = "IDR";
        spyOn( mockPublisherAccountService, "getCurrency" ).and.returnValue( Observable.of( currencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( underTest.currencyCode ).toBe( currencyCode );
    }) );

    it( "Method closePopup SHOULD set false to local storage WHEN called", fakeAsync(() => {
        // when
        underTest.closePopup();

        // then
        expect( underTest.isShowPopupAllow ).toBeFalsy();
        expect( localStorage[canShowNoActiveSitePopup] ).toBe( "0" );
    }) );

    it( "Method showReport SHOULD set correct report data and loading is false WHEN no occurred problem", fakeAsync(() => {
        // given
        const summaryReports = new SummaryReports();
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );

        // when
        underTest.showReport();

        // then
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    }) );

    it( "Method showReport SHOULD not set report data and loading is false and failed is true WHEN occurred problem", fakeAsync(() => {
        // given
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.throw( "" ) );

        // when
        underTest.showReport();

        // then
        expect( underTest.summaryReports ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    }) );

    it( "Method ngOnInit SHOULD set all data WHEN no occurred problem and style is default", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.default_style, 'description', notificationType.event, false );
        const notifications = [notification];
        const carouselNotifications = [];
        const defaultNotifications = [notification];
        const popupNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of(undefined) );
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.notifications ).toEqual( notifications );
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( popupNotifications );
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
    }) );

    it( "Method ngOnInit SHOULD set all data WHEN no occurred problem and style is popup once and not viewed before", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.popup_onece, 'description', notificationType.event, false );
        const notifications = [notification];
        const carouselNotifications = [];
        const defaultNotifications = [notification];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 1;
        underTest.currentSiteId = 1;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( 1 );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.notifications ).toEqual( notifications );
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( notifications );
        expect( underTest.openNotificationDialog ).toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( mockCampaignService.listFeaturedCampaigns ).toHaveBeenCalledWith( 1 );
        expect( mockCampaignService.listFastestGrowingCampaigns ).toHaveBeenCalledWith( 1 );
        expect( mockCampaignService.listTopCampaigns ).toHaveBeenCalledWith( 1 );
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD set all data WHEN no occurred problem and style is popup once and viewed before", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.popup_onece, 'description', notificationType.event, true );
        const notification2 = createNotification( 1, notificationStyle.carousel_popup_onece, 'description', notificationType.event, true );
        const carouselNotifications = [notification2];
        const notifications = [notification, notification2];
        const defaultNotifications = [notification];
        const popupNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.currentSiteId = 1;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( popupNotifications );
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD set all data WHEN no occurred problem and style is popup every time and isReloaded is true", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.popup_every_time, 'description', notificationType.event, false );
        const notification2 = createNotification( 2, notificationStyle.carousel_popup_every_time, 'description', notificationType.event, false );
        const carouselNotifications = [notification2];
        const defaultNotifications = [notification];
        const notifications = [notification, notification2];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 1;
        const isReloaded = true;
        underTest.currentSiteId = 1;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( mockLocalStorageService, "getBooleanItem" ).and.returnValue( Observable.of( isReloaded ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( notifications );
        expect( underTest.openNotificationDialog ).toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD set all data WHEN no occurred problem and style is popup every time and isReloaded is false", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.popup_every_time, 'description', notificationType.event, false );
        const notifications = [notification];
        const carouselNotifications = [];
        const defaultNotifications = [notification];
        const popupNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        const isReloaded = false;
        underTest.currentSiteId = 1;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( mockLocalStorageService, "getBooleanItem" ).and.returnValue( isReloaded );
        spyOn( underTest, "checkAccount" ).and.returnValue(Observable.of(  undefined ));
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( popupNotifications );
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD not set data WHEN occurred problem to get notifications", fakeAsync(() => {
        // given
        const notifications = [new Notification()];
        const carouselNotifications = [];
        const defaultNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.currentSiteId = 1;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.throw( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.notifications ).toBeUndefined();
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.latestCampaigns ).toEqual([]);
        expect( underTest.promotedCampaigns ).toBeUndefined();
        expect( underTest.zoneId ).toBeUndefined();
        expect( underTest.summaryReports ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toBeUndefined();
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( [] );
        expect( underTest.fastestCampaigns ).toEqual( [] );
        expect( underTest.topCampaigns ).toEqual( [] );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD set all data and don't show popup notification WHEN is show publisher onboarding task panel", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.popup_every_time, 'description', notificationType.event, false );
        const notifications = [notification];
        const carouselNotifications = [];
        const defaultNotifications = [notification];
        const popupNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        const isReloaded = false;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        underTest.isShowPublisherOnboardingTaskPanel = true;
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( mockLocalStorageService, "getBooleanItem" ).and.returnValue( isReloaded );
        spyOn( underTest, "checkAccount" ).and.returnValue(Observable.of(  undefined ));
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( popupNotifications );
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD set all data and don't show popup notification WHEN don't show publisher onboarding task panel and show email verification popup", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.popup_every_time, 'description', notificationType.event, false );
        const notifications = [notification];
        const carouselNotifications = [];
        const defaultNotifications = [notification];
        const popupNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        const isReloaded = false;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        underTest.isShowPublisherOnboardingTaskPanel = false;
        underTest.isShowEmailVerificationPopup = true;
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( mockLocalStorageService, "getBooleanItem" ).and.returnValue( isReloaded );
        spyOn( underTest, "checkAccount" ).and.returnValue(Observable.of(  undefined ));
        spyOn( underTest, 'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBe( summaryReports );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( popupNotifications );
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
    }) );

    it( "Method ngOnInit SHOULD not set data WHEN occurred problem to get latest campaigns", fakeAsync(() => {
        // given
        const notifications = [new Notification()];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const carouselNotifications = [];
        const defaultNotifications = [];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.throw( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn( underTest,  'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.notifications ).toBeUndefined();
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.latestCampaigns ).toEqual([]);
        expect( underTest.promotedCampaigns ).toBeUndefined();
        expect( underTest.zoneId ).toBeUndefined();
        expect( underTest.summaryReports ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toBeUndefined();
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( [] );
        expect( underTest.fastestCampaigns ).toEqual( [] );
        expect( underTest.topCampaigns ).toEqual( [] );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD not set data WHEN occurred problem to get promoted campaigns", fakeAsync(() => {
        // given
        const notifications = [new Notification()];
        const carouselNotifications = [];
        const defaultNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.throw( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn( underTest,  'getEmailCountryCode' ).and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.notifications ).toBeUndefined();
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.latestCampaigns ).toEqual([]);
        expect( underTest.promotedCampaigns ).toBeUndefined();
        expect( underTest.zoneId ).toBeUndefined();
        expect( underTest.summaryReports ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toBeUndefined();
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( [] );
        expect( underTest.fastestCampaigns ).toEqual( [] );
        expect( underTest.topCampaigns ).toEqual( [] );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD not set data WHEN occurred problem to get zone ID", fakeAsync(() => {
        // given
        const notifications = [new Notification()];
        const carouselNotifications = [];
        const defaultNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.throw( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.of( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of( undefined ) );
        spyOn(underTest, 'getEmailCountryCode').and.stub();
        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.notifications ).toBeUndefined();
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.latestCampaigns ).toEqual([]);
        expect( underTest.promotedCampaigns ).toBeUndefined();
        expect( underTest.zoneId ).toBeUndefined();
        expect( underTest.summaryReports ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toBeUndefined();
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( [] );
        expect( underTest.fastestCampaigns ).toEqual( [] );
        expect( underTest.topCampaigns ).toEqual( [] );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it( "Method ngOnInit SHOULD set data without summary reports WHEN occurred problem to get summary report data", fakeAsync(() => {
        // given
        const notification = createNotification( 1, notificationStyle.default_style, 'description', notificationType.event, false );
        const notifications = [notification];
        const carouselNotifications = [];
        const defaultNotifications = [notification];
        const popupNotifications = [];
        const latestCampaigns = [new Campaign( 0, "" )];
        const promotedCampaigns = [new Campaign( 1, "" )];
        const featuredCampaigns = [new Campaign( 2, "" )];
        const fastestCampaigns = [new Campaign( 3, "" )];
        const topCampaigns = [new Campaign( 4, "" )];
        const zoneId = "Asia/Jakarta";
        const summaryReports = new SummaryReports();
        const activePopupNotificationId = 0;
        underTest.conditions = new SummaryReportConditions( "2018-01-01", "2018-01-02", "", "" );
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "checkSite" ).and.stub();
        spyOn( underTest, "setCurrency" ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();
        spyOn( mockNotificationService, "listNotifications" ).and.returnValue( Observable.of( notifications ) );
        spyOn( mockCampaignService, "getLatestCampaigns" ).and.returnValue( Observable.of( latestCampaigns ) );
        spyOn( mockCampaignService, "getPromotedCampaigns" ).and.returnValue( Observable.of( promotedCampaigns ) );
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getSummaryReport" ).and.returnValue( Observable.throw( summaryReports ) );
        spyOn( underTest, "checkAccount" ).and.returnValue( Observable.of(undefined) );
        spyOn(underTest, 'getEmailCountryCode').and.stub();
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();
        spyOn( underTest, 'getPublisherCountryCode').and.stub();

        spyOn( mockCampaignService, "listFeaturedCampaigns" ).and.returnValue( Observable.of( featuredCampaigns ) );
        spyOn( mockCampaignService, "listFastestGrowingCampaigns" ).and.returnValue( Observable.of( fastestCampaigns ) );
        spyOn( mockCampaignService, "listTopCampaigns" ).and.returnValue( Observable.of( topCampaigns ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.carouselNotifications ).toEqual( carouselNotifications );
        expect( underTest.defaultNotifications ).toEqual( defaultNotifications );
        expect( underTest.promotedCampaigns ).toBe( promotedCampaigns );
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.summaryReports ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.popUpNotifications ).toEqual( popupNotifications );
        expect( underTest.openNotificationDialog ).not.toHaveBeenCalled();
        expect( underTest.activePopupNotificationId ).toBe( activePopupNotificationId );
        expect( underTest.getEmailCountryCode ).toHaveBeenCalled();
        expect( underTest.featuredCampaigns ).toEqual( featuredCampaigns );
        expect( underTest.fastestCampaigns ).toEqual( fastestCampaigns );
        expect( underTest.topCampaigns ).toEqual( topCampaigns );
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
        expect( underTest.getPublisherCountryCode).toHaveBeenCalled();
    }) );

    it('Method getLatestCampaigns SHOULD return latest campaigns WHEN called', fakeAsync(() => {
        // given
        const campaigns = [new Campaign( 0, "" )];
        mockCampaignService.latestCampaigns$ = of(campaigns)

        // when
        underTest.getLatestCampaigns();

        // then
        expect( underTest.latestCampaigns ).toEqual( campaigns );
    }));

    it('Method getPublisherCountryCode SHOULD return country code WHEN called', fakeAsync(() => {
        // given
        const countryCode = "ID";
        mockCountryService.publisherCountryCode$ = of(countryCode);

        // when
        underTest.getPublisherCountryCode();

        // then
        expect( underTest.publisherCountryCode ).toEqual( countryCode );
    }));

    it( "Method setDateKeyToLocalStorage SHOULD set correct local storage data WHEN given date is same range", fakeAsync(() => {
        // given
        const startDate = moment( "2018-04-02" );
        const endDate = moment( "2018-04-02" );
        const momentRange = {
            start: startDate,
            end: endDate
        };
        const ranges = {
            "Today": [moment( "2018-04-02" ), moment( "2018-04-02" )],
            "Yesterday": [moment( "2018-04-01" ), moment( "2018-04-01" )]
        };
        spyOn( mockDateRangePickerService, "getDateRanges" ).and.returnValue( ranges );

        // when
        underTest.setDateKeyToLocalStorage( momentRange );

        // then
        expect( localStorage.getItem( localStorageName.summaryReport ) ).toEqual( "Today" );
    }) );

    it( "Method setDateKeyToLocalStorage SHOULD do nothing WHEN given date is not same range", fakeAsync(() => {
        // given
        const startDate = moment( "2018-04-02" );
        const endDate = moment( "2018-04-03" );
        const momentRange = {
            start: startDate,
            end: endDate
        };
        const ranges = {
            "Today": [moment( "2018-04-02" ), moment( "2018-04-02" )],
            "Yesterday": [moment( "2018-04-01" ), moment( "2018-04-01" )]
        };
        spyOn( mockDateRangePickerService, "getDateRanges" ).and.returnValue( ranges );

        // when
        underTest.setDateKeyToLocalStorage( momentRange );

        // then
        expect( localStorage.getItem( localStorageName.summaryReport ) ).toBeNull();
    }) );

    it( "Method checkAccount SHOULD call correct methods and set correct data WHEN onboarding status is completed", async(() => {
        // given
        const expectedOnboardingStatus = onboardingStatus.taskCompleted;
        spyOn( mockPublisherAccountService, 'getOnboardingStatus' ).and.returnValue( of( expectedOnboardingStatus ) );
        spyOn( underTest, 'checkAccountActivated' ).and.returnValue( of() );
        spyOn( underTest, 'checkOnboardingTaskProgress' ).and.returnValue( of() );

        // when
        const actual = underTest.checkAccount();

        // then
        actual.subscribe(() => {
            expect( underTest.checkAccountActivated ).toHaveBeenCalled();
            expect(underTest.checkOnboardingTaskProgress).not.toHaveBeenCalled();
        });
        expect(underTest.currentOnboardingStatus).toEqual(expectedOnboardingStatus);
    }));

    it( "Method checkAccount SHOULD call correct methods and set correct data WHEN onboarding status is not completed", () => {
        // given
        const expectedOnboardingStatus = onboardingStatus.getAffiliateLink;
        spyOn( mockPublisherAccountService, 'getOnboardingStatus' ).and.returnValue( Observable.of( expectedOnboardingStatus ) );
        spyOn( underTest, 'checkAccountActivated' ).and.returnValue( of() );
        spyOn( underTest, 'checkOnboardingTaskProgress' ).and.returnValue( of() );

        // when
        const actual = underTest.checkAccount();

        // then
        actual.subscribe(() => {
            expect( underTest.checkAccountActivated ).not.toHaveBeenCalled();
            expect(underTest.checkOnboardingTaskProgress).toHaveBeenCalled();
        });
        expect(underTest.currentOnboardingStatus).toEqual(expectedOnboardingStatus);
    });

    it( "Method setOnboardingProgress SHOULD set correct progress WHEN quick questions are answered", () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isQuickQuestionsAnswered = true;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        const expectedProgress = 50;

        // when
        underTest.setOnboardingProgress();

        // then
        expect( underTest.onboardingProgress ).toEqual( expectedProgress );
    });

    it( "Method setOnboardingProgress SHOULD set correct progress WHEN campaign is applied or affiliated", () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = true;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        const expectedProgress = 50;

        // when
        underTest.setOnboardingProgress();

        // then
        expect( underTest.onboardingProgress ).toEqual( expectedProgress );
    });

    it( "Method setOnboardingProgress SHOULD set correct progress WHEN quick questions are answered and campaign is applied or affiliated", () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isQuickQuestionsAnswered = true;
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = true;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        const expectedProgress = 75;

        // when
        underTest.setOnboardingProgress();

        // then
        expect( underTest.onboardingProgress ).toEqual( expectedProgress );
    });

    it( "Method setOnboardingProgress SHOULD set correct progress WHEN quick questions are not answered and campaign is not applied nor affiliated", () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isQuickQuestionsAnswered = false;
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = false;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        const expectedProgress = 25;

        // when
        underTest.setOnboardingProgress();

        // then
        expect( underTest.onboardingProgress ).toEqual( expectedProgress );
    });

    it( "Method checkOnboardingStatus SHOULD call updateOnboardingStatus method WHEN onboarding status is affiliate link retrieved and creative is accessed", () => {
        // given
        underTest.currentOnboardingStatus = onboardingStatus.affiliateLinkRetrieved;
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isCreativeAccessed = true;
        underTest.onboardingTaskProgress = onboardingTaskProgress;
        spyOn( underTest, 'isAccountActivated' ).and.stub();
        spyOn( underTest, 'updateOnboardingStatus' ).and.stub();

        // when
        underTest.checkOnboardingStatus();

        // then
        expect( underTest.updateOnboardingStatus ).toHaveBeenCalled();
        expect( underTest.isAccountActivated ).not.toHaveBeenCalled();
        expect( underTest.isShowPublisherOnboardingTaskPanel ).toBeFalsy();
    });

    it( "Method checkOnboardingStatus SHOULD call updateOnboardingStatus method WHEN onboarding status is affiliateLinkRetrieved and creative is accessed", () => {
        // given
        underTest.currentOnboardingStatus = onboardingStatus.affiliateLinkRetrieved;
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isCreativeAccessed = false;
        underTest.onboardingTaskProgress = onboardingTaskProgress;
        spyOn( underTest, 'isAccountActivated' ).and.stub();
        spyOn( underTest, 'updateOnboardingStatus' ).and.stub();

        // when
        underTest.checkOnboardingStatus();

        // then
        expect( underTest.updateOnboardingStatus ).toHaveBeenCalled();
        expect( underTest.isAccountActivated ).not.toHaveBeenCalled();
        expect( underTest.isShowPublisherOnboardingTaskPanel ).toBeFalsy();
    });

    it( "Method checkOnboardingStatus SHOULD call updateOnboardingStatus method WHEN onboarding status is exploreWithUs and creative is accessed", () => {
        // given
        underTest.currentOnboardingStatus = onboardingStatus.exploreWithUs;
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isCreativeAccessed = true;
        underTest.onboardingTaskProgress = onboardingTaskProgress;
        spyOn( underTest, 'isAccountActivated' ).and.stub();
        spyOn( underTest, 'updateOnboardingStatus' ).and.stub();

        // when
        underTest.checkOnboardingStatus();

        // then
        expect( underTest.updateOnboardingStatus ).toHaveBeenCalled();
        expect( underTest.isAccountActivated ).not.toHaveBeenCalled();
        expect( underTest.isShowPublisherOnboardingTaskPanel ).toBeFalsy();
    });

    it( "Method checkOnboardingStatus SHOULD not call isAccountActivated and updateOnboardingStatus method and set isShowPublisherOnboardingTaskPanel to true WHEN onboarding task is not completed", () => {
        // given
        underTest.currentOnboardingStatus = onboardingStatus.exploreWithUs;
        spyOn( underTest, 'isAccountActivated' ).and.stub();
        spyOn( underTest, 'updateOnboardingStatus' ).and.stub();

        // when
        underTest.checkOnboardingStatus();

        // then
        expect( underTest.isAccountActivated ).not.toHaveBeenCalled();
        expect( underTest.updateOnboardingStatus ).not.toHaveBeenCalled();
        expect( underTest.isShowPublisherOnboardingTaskPanel ).toBeTruthy();
    });

    it( "Method isAccountActivated SHOULD set isShowEmailVerificationPopup to true and call setEmailVerificationPopupConfiguration WHEN account is not activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();

        // when
        underTest.isAccountActivated();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeTruthy();
        expect( underTest.setEmailVerificationPopupConfiguration ).toHaveBeenCalled();
    });

    it( "Method isAccountActivated SHOULD set isShowEmailVerificationPopup to false and not call setEmailVerificationPopupConfiguration WHEN account is activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();

        // when
        underTest.isAccountActivated();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeFalsy();
        expect( underTest.setEmailVerificationPopupConfiguration ).not.toHaveBeenCalled();
    });

    it( "Method setEmailVerificationPopupConfiguration SHOULD set correct popupConfiguration WHEN called", () => {
        // given
        underTest.emailVerificationPopupConfiguration = new PopupConfiguration;
        const popupTitle = "Please confirm your email";
        const popupMessage = "message";
        spyOn( mockLocalizationService, "localizeWithParameters" ).and.returnValue( Observable.of( popupMessage ) );

        // when
        underTest.setEmailVerificationPopupConfiguration();

        // then
        expect( underTest.emailVerificationPopupConfiguration ).not.toBeNull();
        expect( underTest.emailVerificationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.emailVerificationPopupConfiguration.actionConfirmationButtonName ).toEqual( "Resend Activation Link" );
        expect( underTest.emailVerificationPopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    });

    it( "Method closePopup SHOULD set false to isShowEmailVerificationPopup WHEN called", () => {
        // when
        underTest.closePopup();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeFalsy();
    });

    it( "Method openNotifications SHOULD set data for popUpNotifications and set isNotifications to True WHEN called", () => {
        // given
        const notificationId = 1;
        underTest.notifications = createNotifications(false);
        const popupNotification = createNotification( 1,
                notificationStyle.popup_every_time,
                'description 1',
                notificationType.event,
                false );
        spyOn( underTest, "openNotificationDialog" ).and.stub();
        const expectedPopupNotifications = [popupNotification];

        // when
        underTest.openNotifications(notificationId)

        // then
        expect( underTest.activePopupNotificationId ).toEqual( notificationId );
        expect( underTest.popUpNotifications ).toEqual(expectedPopupNotifications);
        expect( underTest.openNotificationDialog ).toHaveBeenCalled();
    });

    it( "Method openNotifications SHOULD set data for popUpNotifications and set isNotifications to True WHEN called", () => {
        // given
        const notificationId = 1;
        underTest.notifications = createNotifications(false);
        const popupNotification = createNotification( 1,
                notificationStyle.popup_every_time,
                'description 1',
                notificationType.event,
                false );
        spyOn( underTest, "openNotificationDialog" ).and.stub();
        const expectedPopupNotifications = [popupNotification];

        // when
        underTest.openNotifications(notificationId)

        // then
        expect( underTest.activePopupNotificationId ).toEqual( notificationId );
        expect( underTest.popUpNotifications ).toEqual(expectedPopupNotifications);
        expect( underTest.openNotificationDialog ).toHaveBeenCalled();
    });

    it( "Method onCloseNotifications SHOULD call insertViewedNotifications and emit onCloseNotifications with true WHEN there are notifications has popup once style and haven't view before", () => {
        // given
        underTest.notifications = createNotifications( false );
        const expectedViewedNotificationIds = [2];
        spyOn( mockNotificationService, "insertViewedNotifications" ).and.returnValue( Observable.of( 1 ) );
        spyOn( mockLocalStorageService, "setBooleanItem" ).and.stub();
        spyOn( underTest, 'createViewedNotificationIds').and.returnValue( expectedViewedNotificationIds );

        // when
        underTest.onCloseNotifications();

        // then
        expect( mockNotificationService.insertViewedNotifications ).toHaveBeenCalledWith( expectedViewedNotificationIds );
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isReloaded, false );
    } );

    it( "Method onCloseNotifications SHOULD not call insertViewedNotifications and emit onCloseNotifications with true WHEN there are no notifications that has popup once style and haven't view before", () => {
        // given
        underTest.notifications = createNotifications( true );
        const expectedViewedNotificationIds = [];
        spyOn( underTest, 'createViewedNotificationIds').and.returnValue( expectedViewedNotificationIds );
        spyOn( mockNotificationService, "insertViewedNotifications" ).and.stub();
        spyOn( mockLocalStorageService, "setBooleanItem" ).and.stub();

        // when
        underTest.onCloseNotifications();

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isReloaded, false );
        expect( mockNotificationService.insertViewedNotifications ).not.toHaveBeenCalled();
    } );

    it( "Method createViewedNotificationIds SHOULD return expected WHEN there is unviewed popup once notifications", () => {
        // given
        const notification1 = createNotification( 1,
                notificationStyle.popup_every_time,
                'description 1',
                notificationType.event,
                false );
        const notification2 = createNotification( 2,
                notificationStyle.popup_onece,
                'description 2',
                notificationType.event,
                false );
        underTest.notifications = [notification1, notification2];
        underTest.popUpNotifications = [notification1, notification2];
        const expectedViewedNotificationIds = [2];

        // when
        const actual = underTest.createViewedNotificationIds();

        // then
        expect( actual ).toEqual( expectedViewedNotificationIds );
    } );

    it("Method createViewedNotificationIds SHOULD return expected WHEN there is no unviewed popup once notifications", () => {
        // given
        underTest.notifications = createNotifications(true);
        underTest.popUpNotifications = underTest.notifications.filter(notification => notification.style === notificationStyle.popup_onece)
        const expectedViewedNotificationIds = [];

        // when
        const actual = underTest.createViewedNotificationIds();

        // then
        expect(actual).toEqual(expectedViewedNotificationIds);
    });

    it("Method checkAccountActivated SHOULD set isShowEmailVerificationPopup to true and call setEmailVerificationPopupConfiguration WHEN account is not activated", async(() => {
        // given
        spyOn(mockPublisherAccountService, "isAccountActivated").and.returnValue(of(false));
        spyOn(underTest, "setEmailVerificationPopupConfiguration").and.stub();

        // when
        const actual = underTest.checkAccountActivated();

        // then
        actual.subscribe(() => {
            expect(underTest.isShowEmailVerificationPopup).toBeTruthy();
            expect(underTest.setEmailVerificationPopupConfiguration).toHaveBeenCalled();
        });
    }));

    it("Method checkAccountActivated SHOULD set isShowEmailVerificationPopup to false and not call setEmailVerificationPopupConfiguration WHEN account is activated", () => {
        // given
        spyOn(mockPublisherAccountService, "isAccountActivated").and.returnValue(of(true));
        spyOn(underTest, "setEmailVerificationPopupConfiguration").and.stub();

        // when
        const actual = underTest.checkAccountActivated();

        // then
        actual.subscribe(() => {
            expect(underTest.isShowEmailVerificationPopup).toBeFalsy();
            expect(underTest.setEmailVerificationPopupConfiguration).not.toHaveBeenCalled();
        });
    });

    it("Method checkOnboardingTaskProgress SHOULD call setOnboardingProgress and checkOnboardingStatus method and set onboardingTaskProgress WHEN called", () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        spyOn(mockPublisherAccountService, 'getOnboardingTaskProgress').and.returnValue(of(onboardingTaskProgress));
        spyOn(underTest, 'setOnboardingProgress').and.stub();
        spyOn(underTest, 'checkOnboardingStatus').and.stub();
        spyOn(underTest, 'checkTaskProgress').and.stub();

        // when
        const actual = underTest.checkOnboardingTaskProgress();

        // then
        actual.subscribe(() => {
            expect(underTest.setOnboardingProgress).toHaveBeenCalled();
            expect(underTest.checkOnboardingStatus).toHaveBeenCalled();
            expect(underTest.checkTaskProgress).toHaveBeenCalled();
            expect(underTest.onboardingTaskProgress).toEqual(onboardingTaskProgress);
        });
    });

    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode('ID', 'Indonesia')
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isResendActivationLinkSuccess ).toBe( true );
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode('ID', 'Indonesia')
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 404;
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
        expect( underTest.isIncorrectEmail ).toBeTruthy();
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode('ID', 'Indonesia')
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 500;
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith(underTest.emailCountryCode );
        expect( underTest.isBadRequest ).toBeTruthy();
    } );

    it('Method getEmailCountryCode SHOULD set emailCountryCode WHEN called', () => {
        // given
        const email = 'test@gmail.com';
        const countryCode = 'ID';
        underTest.publisherCountryCode = countryCode;
        underTest.emailCountryCode = new EmailCountryCode();
        spyOn ( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );

        // when
        underTest.getEmailCountryCode();

        // then
        expect( underTest.emailCountryCode ).toEqual( new EmailCountryCode(email, countryCode) );
    });

    it('Method getEmailCountryCode SHOULD not set emailCountryCode WHEN called error', () => {
        // given
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.throw( new Error() ) );

        // when
        underTest.getEmailCountryCode();

        // then
        expect( underTest.emailCountryCode ).toBeUndefined();
        expect( underTest.isLoading).toBeFalsy();
    });

    it('Method checkTaskProgress SHOULD set correct data WHEN called and current onboarding step is answered quick questions', () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        onboardingTaskProgress.isQuickQuestionsAnswered = false;
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = false;
        onboardingTaskProgress.isCreativeAccessed = false;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        // when
        underTest.checkTaskProgress();

        // then
        expect(underTest.shouldShowStep2Button).toBeTruthy();
    });

    it('Method checkTaskProgress SHOULD set correct data WHEN called and current onboarding step is applied campaign or affiliated', () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        underTest.step2Status = StepStatus.NOT_STARTED;
        underTest.step3Status = StepStatus.NOT_STARTED;
        onboardingTaskProgress.isQuickQuestionsAnswered = true;
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = false;
        onboardingTaskProgress.isCreativeAccessed = false;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        // when
        underTest.checkTaskProgress();

        // then
        expect(underTest.shouldShowStep3Button).toBeTruthy();
        expect(underTest.shouldShowStep2Button).toBeFalsy();
        expect(underTest.step2Status).toBe(StepStatus.COMPLETED);
        expect(underTest.step3Status).toBe(StepStatus.TODO);
    });

    it('Method checkTaskProgress SHOULD set correct data WHEN called and current onboarding step is creative accessed', () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        underTest.step3Status = StepStatus.NOT_STARTED;
        underTest.step4Status = StepStatus.NOT_STARTED;
        onboardingTaskProgress.isQuickQuestionsAnswered = true;
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = true;
        onboardingTaskProgress.isCreativeAccessed = false;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        // when
        underTest.checkTaskProgress();

        // then
        expect(underTest.shouldShowStep3Button).toBeFalsy();
        expect(underTest.shouldShowStep4Button).toBeTruthy();
        expect(underTest.step3Status).toBe(StepStatus.COMPLETED);
        expect(underTest.step4Status).toBe(StepStatus.TODO);
    });

    it('Method checkTaskProgress SHOULD set correct data WHEN called and all onboarding steps are completed', () => {
        // given
        const onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
        underTest.step4Status = StepStatus.NOT_STARTED;
        onboardingTaskProgress.isQuickQuestionsAnswered = true;
        onboardingTaskProgress.isCampaignAppliedOrAffiliated = true;
        onboardingTaskProgress.isCreativeAccessed = true;
        underTest.onboardingTaskProgress = onboardingTaskProgress;

        // when
        underTest.checkTaskProgress();

        // then
        expect(underTest.shouldShowStep4Button).toBeFalsy();
        expect(underTest.step4Status).toBe(StepStatus.COMPLETED);
    });

    it('Method doStep SHOULD call correct methods WHEN called and step is 2', () => {
        // given
        spyOn(underTest, 'showQuickQuestionsTutorial').and.stub();

        // when
        underTest.doStep(2);

        // then
        expect(underTest.showQuickQuestionsTutorial).toHaveBeenCalled();
    });

    it('Method doStep SHOULD call correct methods WHEN called and step is 3', () => {
        // given
        spyOn(underTest, 'showApplyCampaignTutorial').and.stub();

        // when
        underTest.doStep(3);

        // then
        expect(underTest.showApplyCampaignTutorial).toHaveBeenCalled();
    });

    it('Method doStep SHOULD call correct methods WHEN called and step is 4', () => {
        // given
        spyOn(underTest, 'showGetAffiliateLinkTutorial').and.stub();

        // when
        underTest.doStep(4);

        // then
        expect(underTest.showGetAffiliateLinkTutorial).toHaveBeenCalled();
    });
});

function createNotification( id: number,
        style: string,
        description: string,
        type: string,
        isViewed: boolean ) {
    const notification = new Notification();
    notification.style = style;
    notification.id = id;
    notification.description = description;
    notification.type = type;
    notification.isViewed = isViewed;

    return notification;
}

function createNotifications(isViewed: boolean): Notification[] {
    const notification1 = createNotification( 1,
            notificationStyle.popup_every_time,
            'description 1',
            notificationType.event,
            isViewed );
    
    const notification2 = createNotification( 2,
            notificationStyle.default_style,
            'description 2',
            notificationType.event,
            isViewed );
    
    return [notification1, notification2];
}

function createSite( id: number, status: string ): Site {
    let site = new Site();
    site.id = id;
    site.status = status;
    return site;
}

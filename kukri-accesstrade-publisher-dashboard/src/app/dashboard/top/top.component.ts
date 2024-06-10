import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    AuthService,
    Campaign,
    CampaignService,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    defaultPopupOptions,
    EmailCountryCode,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    MomentService,
    Notification,
    NotificationComponent,
    NotificationService,
    notificationStyle,
    notificationType,
    NumberService,
    onboardingStatus,
    OnboardingTaskProgress, PaymentsService, PaymentSummary,
    PopupConfiguration,
    PublisherAccountService,
    ReportService,
    ResponseStatusCodes,
    Site,
    SiteService,
    siteStatus,
    StepStatus,
    SummaryReportConditions,
    summaryReportDecimalFormat,
    summaryReportPercentageFormat,
    SummaryReports,
    supportPage,
    UserCurrencies
} from "../../shared";
import { TutorialContainingPageBaseComponent } from "../tutorial-containing-page-base";
import { MatDialog } from '@angular/material/dialog';
import { map, switchMap } from 'rxjs/operators';
import { Router } from "@angular/router";

const localizationStringEmailVerificationMessage: string = "emailVerificationMessage";
const localizationEmailVerificationSupportPageParameterName: string = "supportPage";
const progressForEachTask: number = 25;

declare let $: any;

@Component( {
    templateUrl: 'top.component.html',
    styleUrls: ['top.component.scss']
} )

export class TopComponent extends TutorialContainingPageBaseComponent {


    constructor(
        private reportService: ReportService,
        protected numberService: NumberService,
        private campaignService: CampaignService,
        private notificationService: NotificationService,
        private siteService: SiteService,
        private countryService: CountryService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private localizationService: LocalizationService,
        private publisherAccountService: PublisherAccountService,
        private paymentsService: PaymentsService,
        protected localStorageService: LocalStorageService,
        private authService: AuthService,
        private router: Router,
        private dialog: MatDialog ) {
        super( localStorageService );
    }
    ;

    isLoading: boolean;
    isFailed: boolean;
    summaryReports: SummaryReports;
    summaryReportDecimalFormat: string = summaryReportDecimalFormat;
    summaryReportPercentageFormat: string = summaryReportPercentageFormat;
    promotedCampaigns: Campaign[];
    latestCampaigns: Campaign[];
    notifications: Notification[];
    popUpNotifications: Notification[];
    carouselNotifications: Notification[] = [];
    defaultNotifications: Notification[] = [];
    notificationType: any = notificationType;
    notificationStyle: any = notificationStyle;
    popupConfiguration: PopupConfiguration;
    emailVerificationPopupConfiguration: PopupConfiguration;
    publisherOnboardingPopupConfiguration: PopupConfiguration;
    hasApprovedSite: boolean = false;
    allSitesHaveBeenRejected: boolean = true;
    isShowPopupAllow: boolean = false;
    isShowEmailVerificationPopup: boolean = false;
    isShowPublisherOnboardingTaskPanel: boolean = false;
    isShowPublisherOnboardingPopup: boolean = false;
    currencyCode: string;
    conditions: SummaryReportConditions = new SummaryReportConditions( "", "", "", "" );
    dateRangePicker: any;
    zoneId: string;
    readonly periodForComparation: number = 1;
    readonly day: any = 'day';
    readonly month: any = 'month';
    protected readonly stepStatus = StepStatus;
    isShowApplyCampaignTooltip: boolean = true;
    isShowGetAffiliateLinkTooltip: boolean = true;
    onboardingTaskProgress: OnboardingTaskProgress = new OnboardingTaskProgress();
    onboardingProgress: number = 0;
    currentOnboardingStatus: string = '';
    activePopupNotificationId: number = 0;
    activeNotificationId: number = 0;
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
    emailCountryCode: EmailCountryCode;
    STEP1: number = 1;
    STEP2: number = 2;
    STEP3: number = 3;
    STEP4: number = 4;
    step2Status: number = StepStatus.TODO;
    step3Status: number = StepStatus.NOT_STARTED;
    step4Status: number = StepStatus.NOT_STARTED;
    shouldShowStep2Button: boolean = false;
    shouldShowStep3Button: boolean = false;
    shouldShowStep4Button: boolean = false;
    buttonText = 'Try Now';
    paymentMinimumAmount: number;
    availablePayment = 0;
    publisherCurrency: string;
    minimumInternationalPayment: number;
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
    paymentSummary: PaymentSummary;
    isNotifications: any;

    ngOnInit() {
        this.isFailed = false;
        this.isLoading = true;
        this.popupConfiguration = new PopupConfiguration();
        this.emailVerificationPopupConfiguration = new PopupConfiguration();
        this.publisherOnboardingPopupConfiguration = new PopupConfiguration();
        this.initConditions();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.checkSite();
        this.endApplyCampaignTutorial();
        forkJoin( [this.notificationService.listNotifications(), this.campaignService.getLatestCampaigns(),
            this.campaignService.getPromotedCampaigns(), this.countryService.getZoneId(), this.checkAccount(), this.paymentsService.getPaymentSummary(), this.countryService.getMinimumPaymentDetails()]
        ).flatMap( data => {
            this.notifications = data[0];
            if ( this.notifications.length > 0 ) {
                this.activeNotificationId = this.notifications[0].id;
            }
            this.carouselNotifications = this.notifications.filter( notification => notification.style.startsWith( notificationStyle.carousel ) );
            this.defaultNotifications = this.notifications.filter( notification => !notification.style.startsWith( notificationStyle.carousel ) );
            this.notifications = this.notifications.filter( notification => !notification.style.startsWith( notificationStyle.carousel ) );
            this.popUpNotifications = data[0];
            this.popUpNotifications = this.popUpNotifications.filter( notification => {
                return ((notification.style == notificationStyle.popup_onece || notification.style == notificationStyle.carousel_popup_onece)
                        && !notification.isViewed) ||
                    ((notification.style == notificationStyle.popup_every_time || notification.style == notificationStyle.carousel_popup_every_time)
                        && this.localStorageService.getBooleanItem( localStorageName.isReloaded ));
            } );

            if ( this.popUpNotifications.length > 0 ) {
                this.activePopupNotificationId = this.popUpNotifications[0].id;
                if ( !this.isShowPublisherOnboardingTaskPanel && !this.isShowEmailVerificationPopup ) {
                    this.openNotificationDialog();
                }
            }

            this.latestCampaigns = data[1];
            this.promotedCampaigns = data[2];
            this.zoneId = data[3].toString();
            this.paymentSummary = data[5];
            this.availablePayment = data[5].availablePayment;
            return this.reportService.getSummaryReport( this.conditions, this.zoneId );
        } ).subscribe( ( summaryReports: SummaryReports ) => {
            this.summaryReports = summaryReports;
            this.isLoading = false;
        }, error => {
            this.isFailed = true;
            this.isLoading = false;
        } );

        this.setCurrency();
        this.getEmailCountryCode();
    }

    repairData() {

    }

    initConditions() {
        const key = localStorage.getItem( localStorageName.summaryReport );
        if ( key != null ) {
            const ranges = this.dateRangePickerService.getDateRanges();
            const momentRange = {
                start: ranges[key][0],
                end: ranges[key][1]
            };
            this.onDateRangeSelected( momentRange, false );
        } else {
            const date: string = this.momentService.getDateToday();
            const compareDate: string = this.momentService.getDateDaysBefore( this.periodForComparation );
            this.conditions = new SummaryReportConditions( date, date, compareDate, compareDate );
        }
    }

    initDateRangePicker( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, false, false );
    }

    onDateRangeSelected( momentRange: any, showReport: boolean = true ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
        if ( this.isMonthlyConditions( momentRange ) ) {
            const period: number = this.momentService.getPeriodOfMonths( momentRange.start, momentRange.end );
            this.conditions.compareFromDate = this.momentService.getStartDateOfPreviousMonth( this.conditions.fromDate, period + this.periodForComparation );
            this.conditions.compareToDate = this.momentService.getEndDateOfPreviousMonth( this.conditions.fromDate, this.periodForComparation );
        } else {
            const period: number = this.momentService.getPeriodOfDays( this.conditions.fromDate, this.conditions.toDate );
            this.conditions.compareFromDate = this.momentService.addDays( this.conditions.fromDate, -(period + this.periodForComparation) );
            this.conditions.compareToDate = this.momentService.addDays( this.conditions.fromDate, -this.periodForComparation );
        }
        this.setDateKeyToLocalStorage( momentRange );
        if ( showReport ) {
            this.showReport();
        }
    }

    isMonthlyConditions( momentRange: any ): boolean {
        const startDateOfMonth = momentRange.start.clone().startOf( this.month );
        const endDateOfMonth = momentRange.end.clone().endOf( this.month );
        return startDateOfMonth.isSame( momentRange.start, this.day ) && endDateOfMonth.isSame( momentRange.end, this.day );
    }

    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            ( minimumPaymentDetails ) => {
                this.publisherCurrency = minimumPaymentDetails.currency;
                this.paymentMinimumAmount = Number( minimumPaymentDetails.minimumAmount );
                this.setMinimumPaymentTooltip( this.publisherCurrency );
            }
        );
    }

    setMinimumPaymentTooltip( currency: string ): void {
        switch ( currency ) {
            case UserCurrencies.IDR:
                this.minimumInternationalPayment = MinimumPayment.ID_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
                break;
            case UserCurrencies.SGD:
                this.minimumInternationalPayment = MinimumPayment.SG_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_SG;
                break;
            case UserCurrencies.MYR:
                this.minimumInternationalPayment = MinimumPayment.MY_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_MY;
                break;
            case UserCurrencies.THB:
                this.minimumInternationalPayment = MinimumPayment.TH_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_TH;
                break;
            default:
                this.minimumInternationalPayment = MinimumPayment.ID_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
        }
    }

    setPopupConfiguration() {
        let canShowNoActiveSitePopup: boolean = Boolean( Number( localStorage[localStorageName.canShowNoActiveSitePopup] ) );
        if ( canShowNoActiveSitePopup && !this.hasValidSites() ) {
            this.isShowPopupAllow = true;
            this.popupConfiguration.title = defaultPopupOptions.infoTitle;
            this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
            let popupMessage: string = "Your website is currently undergoing our approval process. When it has been approved, the campaigns that you can apply for will be displayed to you. Please wait until the approval process finishes.";
            if ( this.allSitesHaveBeenRejected ) {
                popupMessage = "Your website has been rejected by our approval process. Please make sure that your website's data is correct and register it again.";
            }
            this.popupConfiguration.message = popupMessage;
        }
    }

    hasValidSites() {
        return this.hasApprovedSite || !this.allSitesHaveBeenRejected;
    }

    checkSite() {
        if ( this.siteService.getCurrentSiteId() ) {
            this.allSitesHaveBeenRejected = false;
            this.hasApprovedSite = true;
            return;
        }

        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                if ( sites.length ) {
                    for ( let i = 0; i < sites.length; i++ ) {
                        if ( sites[i].status != siteStatus.rejected ) {
                            this.allSitesHaveBeenRejected = false;
                        }
                        if ( sites[i].status == siteStatus.approved ) {
                            this.siteService.setCurrentSiteId( sites[i].id );
                            this.hasApprovedSite = true;
                            return;
                        }
                    }
                    this.setPopupConfiguration();
                    this.isShowEmailVerificationPopup = false;
                    this.enableScrollingForBody();
                }
            }
        );
    }

    setCurrency() {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    closePopup() {
        this.isShowPopupAllow = false;
        this.isShowEmailVerificationPopup = false;
        localStorage[localStorageName.canShowNoActiveSitePopup] = Number( this.isShowPopupAllow );
        this.enableScrollingForBody();
    }

    showReport() {
        this.isLoading = true;
        this.reportService.getSummaryReport( this.conditions, this.zoneId ).subscribe( ( summaryReports: SummaryReports ) => {
                this.summaryReports = summaryReports;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    setDateKeyToLocalStorage( momentRange: any ) {
        const ranges = this.dateRangePickerService.getDateRanges();
        for ( const key in ranges ) {
            const startDate = ranges[key][0];
            const endDate = ranges[key][1];
            if ( momentRange.start.isSame( startDate, this.day ) && momentRange.end.isSame( endDate, this.day ) ) {
                localStorage.setItem( localStorageName.summaryReport, key );
                break;
            }
        }
    }

    checkAccount(): Observable<any> {
        return this.publisherAccountService.getOnboardingStatus().pipe(
            switchMap( ( currentOnboardingStatus ) => {
                this.currentOnboardingStatus = currentOnboardingStatus;
                const checkState = onboardingStatus.taskCompleted === this.currentOnboardingStatus;
                return checkState ? this.checkAccountActivated() : this.checkOnboardingTaskProgress();
            } )
        );
    }

    checkAccountActivated(): Observable<any> {
        return this.publisherAccountService.isAccountActivated().pipe(
            map( res => {
                this.isShowEmailVerificationPopup = !res;
                if ( this.isShowEmailVerificationPopup ) {
                    this.disableScrollingForBody();
                    this.setEmailVerificationPopupConfiguration();
                }
            } )
        );
    }

    checkOnboardingTaskProgress(): Observable<any> {
        return this.publisherAccountService.getOnboardingTaskProgress().pipe(
            map( res => {
                this.onboardingTaskProgress = res;
                this.setOnboardingProgress();
                this.checkOnboardingStatus();
                this.checkTaskProgress();
            } ) );
    }

    setOnboardingProgress() {
        this.onboardingProgress = progressForEachTask;
        if ( this.onboardingTaskProgress.isQuickQuestionsAnswered ) {
            this.onboardingProgress += progressForEachTask;
        }
        if ( this.onboardingTaskProgress.isCampaignAppliedOrAffiliated ) {
            this.onboardingProgress += progressForEachTask;
        }
    }

    checkOnboardingStatus() {
        if ( onboardingStatus.affiliateLinkRetrieved == this.currentOnboardingStatus
            || this.onboardingTaskProgress.isCreativeAccessed ) {
            this.updateOnboardingStatus();
        } else {
            this.isShowPublisherOnboardingTaskPanel = true;
        }
    }

    isAccountActivated() {
        this.publisherAccountService.isAccountActivated().subscribe(
            ( isAccountActivated: boolean ) => {
                this.isShowEmailVerificationPopup = !isAccountActivated;
                if ( this.isShowEmailVerificationPopup ) {
                    this.disableScrollingForBody();
                    this.setEmailVerificationPopupConfiguration();
                }
            }
        );
    }

    setEmailVerificationPopupConfiguration() {
        this.emailVerificationPopupConfiguration.title = 'Please confirm your email';
        this.emailVerificationPopupConfiguration.actionConfirmationButtonName = 'Resend Activation Link';
        const message: { [key: string]: string } = {};
        message[localizationEmailVerificationSupportPageParameterName] = supportPage;
        this.localizationService.localizeWithParameters( localizationStringEmailVerificationMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.emailVerificationPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    resendActivationLinkEmail() {
        this.isLoading = true;
        this.authService.resendActivationLinkBy( this.emailCountryCode ).subscribe(
            success => {
                this.isResendActivationLinkSuccess = true;
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
                this.enableScrollingForBody();
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.notFound ) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
                this.enableScrollingForBody();
            }
        );
    }

    openPublisherOnboardingPopup() {
        this.isShowPublisherOnboardingPopup = true;
        this.setPublisherOnboardingPopupConfiguration();
    }

    setPublisherOnboardingPopupConfiguration() {
        this.publisherOnboardingPopupConfiguration.title = defaultPopupOptions.confirmationTitle;
        this.publisherOnboardingPopupConfiguration.actionConfirmationButtonName = 'yes-dialog';
        this.publisherOnboardingPopupConfiguration.actionCancellationButtonName = 'no-dialog';
        this.publisherOnboardingPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.publisherOnboardingPopupConfiguration.messageWithInnerHtml = this.localizationService.localize( 'Do you want to skip onboarding guides?' );
    }

    confirmSkippingOfOnboardingGuide( isConfirmed: boolean ) {
        this.isShowPublisherOnboardingPopup = false;
        if ( isConfirmed ) {
            this.isShowPublisherOnboardingTaskPanel = false;
            this.updateOnboardingStatus();
        }
    }

    showQuickQuestionsTutorial() {
        this.router.navigate( ['/dashboard/quick-questions/first-question'] );
    }

    showApplyCampaignTutorial() {
        if ( this.isShowApplyCampaignTooltip ) {
            this.startApplyCampaignTutorial();
        }
    }

    showGetAffiliateLinkTutorial() {
        if ( this.isShowGetAffiliateLinkTooltip ) {
            this.localStorageService.setBooleanItem( 'isGetAffiliateLinkTutorial', true );
            this.startGetAffiliateLinkTutorial();
        }
    }

    updateOnboardingStatus() {
        this.isLoading = true;
        this.publisherAccountService.updateOnboardingStatus( onboardingStatus.taskCompleted ).subscribe(
            () => {
                this.isLoading = false;
                this.isAccountActivated();
            }
        );
    }

    openNotifications( notificationId: number ) {
        this.popUpNotifications = this.notifications.filter( notification => {
            return notification.style != notificationStyle.default_style;
        } );
        this.activePopupNotificationId = notificationId;
        this.openNotificationDialog();
    }

    openNotificationDialog() {
        const dialogRef = this.dialog.open( NotificationComponent, {
            data: {
                notifications: this.popUpNotifications,
                activePopupNotificationId: this.activePopupNotificationId
            }
        } );

        dialogRef.afterClosed().subscribe( result => {
            this.onCloseNotifications();
        } );
    }

    onCloseNotifications() {
        this.localStorageService.setBooleanItem( localStorageName.isReloaded, false );
        const viewedNotificationIds = this.createViewedNotificationIds();
        if ( viewedNotificationIds.length > 0 ) {
            this.notificationService.insertViewedNotifications( viewedNotificationIds ).subscribe();
        }
    }

    createViewedNotificationIds() {
        return this.popUpNotifications.filter( notification => !notification.isViewed && (notification.style === notificationStyle.popup_onece || notification.style === notificationStyle.carousel_popup_onece) )
            .map( notification => notification.id );
    }

    getEmailCountryCode() {
        this.isLoading = true;
        forkJoin( [this.countryService.getPublisherCountryCode(), this.publisherAccountService.getEmail()] ).subscribe( {
            next: ( [countryCode, email] ) => {
                this.emailCountryCode = new EmailCountryCode( email, countryCode );
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            },
        } )
    }

    checkTaskProgress() {
        if ( !this.onboardingTaskProgress.isQuickQuestionsAnswered ) {
            this.shouldShowStep2Button = true;
        }
        if ( this.onboardingTaskProgress.isQuickQuestionsAnswered ) {
            this.shouldShowStep2Button = false;
            this.shouldShowStep3Button = true;
            this.step2Status = StepStatus.COMPLETED;
            this.step3Status = StepStatus.TODO;
        }
        if ( this.onboardingTaskProgress.isCampaignAppliedOrAffiliated ) {
            this.shouldShowStep3Button = false;
            this.shouldShowStep4Button = true;
            this.step3Status = StepStatus.COMPLETED;
            this.step4Status = StepStatus.TODO;
        }
        if ( this.onboardingTaskProgress.isCreativeAccessed ) {
            this.shouldShowStep4Button = false;
            this.step4Status = StepStatus.COMPLETED;
        }
    }

    doStep( step: number ) {
        switch ( step ) {
            case this.STEP2:
                this.showQuickQuestionsTutorial();
                break;
            case this.STEP3:
                this.showApplyCampaignTutorial();
                break;
            case this.STEP4:
                this.showGetAffiliateLinkTutorial();
                break;
            default:
                break;
        }
    }

    private disableScrollingForBody() {
        document.body.classList.add( 'no-scroll' );
    }

    private enableScrollingForBody() {
        document.body.classList.remove( 'no-scroll' );
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        };
    }

    getProgress(): number {
        if ( this.availablePayment > 0 ) {
            const percent = this.availablePayment / this.paymentMinimumAmount * 100;
            if ( percent > 5 ) {
                return percent;
            } else {
                return 5;
            }
        } else {
            return 0;
        }
    }
}

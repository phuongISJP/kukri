import {
    apiParamValueSeparator,
    CampaignClosure,
    CampaignClosureConditions,
    CampaignClosureSummary,
    campaignPlaceHolder,
    CampaignService,
    conversionLocalizationMessages,
    conversionPermissions,
    conversionPopupActionsButtonClass,
    conversionPopupTitleOptions,
    conversionUpdateEmailParamNames,
    conversionUpdateMessages,
    Country,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    Item,
    LocalizationService,
    MAX_IDS_MESSAGE,
    MAX_LINES,
    MomentService,
    PendingForMerchantPaymentConfiguration,
    Permissions,
    PermissionService,
    PopupConfiguration,
    ResponseStatusCodes,
    StaffAccountService,
    staffAccountSettingPage, summaryReportDecimalFormat
} from '../../shared';
import {
    campaignClosureActionType,
    campaignClosureStatus,
    lastMonth,
    MAX_RETRIES, REQUEST_TIMEOUT,
    statusToChanges,
    tablePageSizes
} from '../../shared/constants/campaign-closure';
import { Component, OnInit } from '@angular/core';
import { env } from '../../../environments/environment';
import { forkJoin, of, Subject } from 'rxjs';
import { ItemValuesPipe } from 'src/app/shared/pipes/common/item-values.pipe';
import {
    CampaignClosureService
} from 'src/app/shared/services/campaign-closure/campaign.closure.service';
import {
    ValidatingActionComponent
} from './validating-action/validating-action.component';
import { MatDialog } from '@angular/material/dialog';
import {
    catchError,
    debounceTime,
    distinctUntilChanged,
    filter,
    tap,
    timeout
} from 'rxjs/operators';

@Component({
    selector: 'app-campaign-closure',
    templateUrl: './campaign-closure.component.html',
    styleUrls: ['./campaign-closure.component.css']
})

export class CampaignClosureComponent implements OnInit {

    constructor(
        private countryService: CountryService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private campaignService: CampaignService,
        private campaignClosureService: CampaignClosureService,
        protected itemValuesPipe: ItemValuesPipe,
        protected staffAccountService: StaffAccountService,
        protected localizationService: LocalizationService,
        protected permissionService: PermissionService,
        private dialog: MatDialog) { }
    isLoading: boolean;
    isCampaignClosureSummaryLoading = false;
    isCampaignClosureTableLoading = false;
    countries: Country[] = [];
    selectedCountryCode = '';
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    conditions: CampaignClosureConditions;
    selectedCampaignNames: Item[] = [];
    monthRangePicker: any;
    dateRangePicker: any;
    campaignClosureStatus = campaignClosureStatus;
    selectedCampaignClosureStatus = campaignClosureStatus.validating;
    campaignNames: Item[] = [];
    isFailed = false;
    campaignPlaceHolder: string = campaignPlaceHolder;
    campaignClosures: CampaignClosure[] = [];
    currencyCode = '';
    campaignClosureSummary: CampaignClosureSummary = new CampaignClosureSummary();
    currentPageSize: number = tablePageSizes[0];
    currentPage = 1;
    currentPageData: CampaignClosure[] = [];
    itemGroups: CampaignClosure[][] = [];
    totalItems: number;
    statusToChange: string;
    showCloseCampaignPopup = false;
    showFinishValidatePopup = false;
    closeConfirmationPopupConfiguration = new PopupConfiguration();
    finishValidateConfirmationPopupConfiguration = new PopupConfiguration();
    checkList: boolean[] = [];
    isAllChecked = false;
    email: string;
    emailCheckPopupConfiguration = new PopupConfiguration();
    isShowEmailCheckPopup = false;
    pendingForMerchantPaymentConfigurations: PendingForMerchantPaymentConfiguration[] = [];
    campaignClosureActionType = '';
    isShowDownloadConfirmationPopup = false;
    isShowDownloadInformationPopup = false;
    isShowDownloadFailPopup = false;
    isShowEmailUpdatePopup = false;
    downloadConfirmationPopupConfiguration = new PopupConfiguration();
    downloadInformationPopupConfiguration = new PopupConfiguration();
    downloadFailPopupConfiguration = new PopupConfiguration();
    isSearched = false;
    emailUpdatePopupConfiguration = new PopupConfiguration();
    selectedCampaignIds = '';
    selectedFromMonth = '';
    selectedToMonth = '';
    campaignKeyword$: Subject<string> = new Subject<string>();
    campaignLoading = false;
    dueTime = 1000;
    hasPermission = false;
    errorMessage = '';
    isTimeOut = false;

    protected readonly summaryReportDecimalFormat = summaryReportDecimalFormat;
    protected readonly maxLines = MAX_LINES;
    protected readonly MAX_IDS_MESSAGE = MAX_IDS_MESSAGE;
    ngOnInit(): void {
        this.hasViewCampaignClosurePermission();
        this.initCountryCode();
        this.initDefaultCondition();
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.setPendingForMerchantPaymentConfigurations();
        this.setStatusToChange();
        this.handleCampaignSearch();
    }

    handleCampaignSearch(  ): void {
        this.campaignKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.campaignLoading = true ),
        ).subscribe( keyword => this.loadCampaigns( keyword ) );
    }

    hasViewCampaignClosurePermission() {
        this.permissionService.hasPermission(Permissions.viewCampaignClosure).subscribe(
            res => {
                if (res) {
                    this.hasPermission = true;
                } else {
                    this.errorMessage = conversionPermissions.noPermissions;
                }
            },
            error => {
                this.errorMessage = error.error.errorMessage;
            }
        );
    }

    initCountryCode(): void {
        this.isLoading = true;
        const countriesIndex = 0;
        const countryCodeIndex = 1;
        forkJoin( [this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                this.selectedCountryCode = responseData[countryCodeIndex];
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            } );
    }

    initDefaultCondition(): void {
        const fromDate: string = this.momentService.getMonthMonthsBefore( lastMonth );
        const toDate: string = this.momentService.getMonthMonthsBefore( lastMonth );
        this.conditions = new CampaignClosureConditions( fromDate, toDate );
    }

    onCampaignChanged( selectedCampaignNames: any ): void {
        this.selectedCampaignNames = selectedCampaignNames;
    }

    onMonthRangeSelected( momentRange: any ) {
        this.selectedFromMonth = this.momentService.formatMonth( momentRange.start );
        this.selectedToMonth = this.momentService.formatMonth( momentRange.end );
    }

    initMonthRangePicker( fromMonth: string, toMonth: string ): void {
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerCampaignClosureOptions( fromMonth, toMonth );
    }

    initCheckList() {
        this.checkList = [];
        this.campaignClosures.forEach(() => this.checkList.push( false ) );
    }

    loadCampaigns( inputCondition: string ): void {
        this.campaignService.getCampaigns( inputCondition, this.selectedCountryCode )
            .subscribe( campaignNames => {
                this.campaignNames = campaignNames;
                this.campaignLoading = false;
            },
            error => {
                this.isFailed = true;
                this.campaignLoading = false;
            } );
    }

    hasApprovedAndPendingCountry(): boolean {
        if ( this.pendingForMerchantPaymentConfigurations.length === 0 ) { return false; }
        return this.pendingForMerchantPaymentConfigurations.find( config =>
            config.countryCode === this.selectedCountryCode ).hasPendingMerchantPayment;
    }

    setPendingForMerchantPaymentConfigurations(): void {
        this.isLoading = true;
        this.campaignClosureService.getPendingForMerchantPaymentConfigurations().subscribe(
            result => {
                this.pendingForMerchantPaymentConfigurations = result;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
        this.isLoading = false;
    }

    changeCountry( countryCode: any ) {
        this.selectedCountryCode = countryCode;
        const selectedCampaignClosureStatus = this.selectedCampaignClosureStatus;
        this.selectedCampaignClosureStatus = ( !this.hasApprovedAndPendingCountry()
            && selectedCampaignClosureStatus === campaignClosureStatus.approvedAndPendingForMerchantPayment )
            ? campaignClosureStatus.validating : selectedCampaignClosureStatus;
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
    }

    pageChanged( event: any ): void {
        if ( this.currentPage !== event ) {
            this.isCampaignClosureTableLoading = true;
            this.currentPage = event;
            this.conditions.page = event;
            this.conditions.limit = this.currentPageSize;
            this.setPage( event );
            this.loadCampaignClosureDetail(this.currentPageSize, event);
            this.initCheckList();
            this.isAllChecked = false;
        }
    }

    pageSizesChanged(event: any ): void {
        this.currentPageSize = event;
        this.currentPage = 1;
        this.conditions = {
            ...this.conditions,
            page: this.currentPage,
            limit: this.currentPageSize };
        this.loadCampaignClosureDetail(this.currentPageSize, this.currentPage);
    }

    search() {
        this.isSearched = true;
        this.setStatusToChange();
        this.prepareCampaignClosureConditions();
        this.isCampaignClosureSummaryLoading = true;
        this.currentPage = 1;
        this.conditions = { ...this.conditions, page: this.currentPage, limit: this.currentPageSize};
        this.loadCampaignClosureDetail(this.currentPageSize, this.currentPage);
        this.requestCampaignClosureSummary();
    }

    searchBy(campaignId: number) {
        this.setStatusToChange();
        this.prepareCampaignClosureConditions();
        this.conditions.campaignIds = campaignId.toString();
        this.selectedCampaignIds = campaignId.toString();
        this.isCampaignClosureSummaryLoading = true;
        this.requestCampaignClosureSummary();
        this.currentPage = 1;
        this.loadCampaignClosureDetail(this.currentPageSize, this.currentPage);
    }

    loadCampaignClosureDetail(pageSize: number, pageNo: number): void {
        this.isCampaignClosureTableLoading = true;
        this.campaignClosureService.getDefaultCampaignClosures(this.conditions, pageSize, pageNo).subscribe(campaignClosure => {
            this.campaignClosures = campaignClosure.content;
            this.totalItems = campaignClosure.totalCount;
            this.isCampaignClosureTableLoading = false;
            this.initCheckList();
        });
    }

    requestCampaignClosureSummary(): void {
        this.isTimeOut = false;
        this.isCampaignClosureSummaryLoading = true;
        this.campaignClosureService.requestSummary(this.conditions).pipe(
            timeout(REQUEST_TIMEOUT),
            catchError(err => {
                if (err.name === 'TimeoutError') {
                    this.isTimeOut = true;
                } else {
                    this.isFailed = true;
                }
                this.isCampaignClosureTableLoading = false;
                this.isCampaignClosureSummaryLoading = false;
                this.isLoading = false;
                return of(null);
            })
        ).subscribe(key => {
            if ( !key ) { return; }
            const cacheKey = key;
            let numberOfRetries = 0;
            const retryInterval = setInterval(() => {
                this.campaignClosureService.findSummary(cacheKey).subscribe( data => {
                        numberOfRetries++;
                        if (data && data.loadedTime) {
                        clearInterval(retryInterval);
                        this.campaignClosureSummary = data;
                        this.currencyCode = data.currency;
                        this.isCampaignClosureSummaryLoading = false;
                        this.isTimeOut = false;
                    } else {
                            if (numberOfRetries > MAX_RETRIES) {
                                clearInterval(retryInterval);
                                this.isCampaignClosureSummaryLoading = false;
                                this.isTimeOut = false;
                            }
                        }
                },
                error => {
                    clearInterval(retryInterval);
                    this.isCampaignClosureSummaryLoading = false;
                });
            }, env.findCampaignClosureSummaryInterval);
        });
    }

    confirm() {
        this.staffAccountService.getEmail().subscribe(
            ( email: string ) => {
                if ( email ) {
                    this.email = email;
                    if ( this.statusToChange === statusToChanges.close ) {
                        this.setCloseCampaignPopup();
                    } else {
                        this.setFinishValidationPopup();
                    }
                } else {
                    this.setEmailCheckPopupConfiguration();
                }
            },
            error => {
                this.isFailed = true;
            } );
    }

    confirmPopup( confirmed: any ) {
        if ( confirmed ) {
            this.processUpdateStatus();
        } else {
            this.showCloseCampaignPopup = false;
            this.showFinishValidatePopup = false;
        }
    }

    checkItem( index: number ) {
        this.checkList[index] = !this.checkList[index];
        this.isAllChecked = this.checkList.filter( item => item === true ).length === this.checkList.length;
    }

    checkAll() {
        this.isAllChecked = !this.isAllChecked;
        if ( this.isAllChecked ) {
            this.checkList = this.checkList.map( item => item = true );
        } else {
            this.checkList = this.checkList.map( item => item = false );
        }
    }

    processUpdateStatus() {
        this.isLoading = true;
        const campaignClosureIds: number[] = [];
        for ( let index = 0; index < this.checkList.length; index++ ) {
            if ( this.checkList[index] ) {
                campaignClosureIds.push( this.campaignClosures[index].id );
            }
        }
        this.campaignClosureService.updateCampaignClosureStatus( campaignClosureIds, this.campaignClosureActionType, this.selectedCountryCode ).subscribe(
            ( responseStatus: number ) => {
                if ( responseStatus ) {
                    this.search();
                    this.currentPage = 1;
                    this.isLoading = false;
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            ( error: Response ) => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
        this.showCloseCampaignPopup = false;
        this.showFinishValidatePopup = false;
    }

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    }

    setStatusToChange() {
        this.statusToChange = this.hasApprovedAndPendingCountry()
            ? (this.selectedCampaignClosureStatus === campaignClosureStatus.validating ? statusToChanges.finish : statusToChanges.close)
            : statusToChanges.close;
    }

    showDownloadConfirmationPopup(): void {
        this.staffAccountService.getEmail().subscribe(
            ( email: string ) => {
                if ( email ) {
                    this.email = email;
                    this.isShowDownloadConfirmationPopup = true;
                    this.setDownloadConfirmationPopupConfiguration();
                } else {
                    this.setEmailUpdatePopupConfiguration();
                }
            },
            error => {
                this.processError( error );
            }
        );
    }

    confirmDownloadProcess( isConfirmed: boolean ) {
        this.isLoading = true;
        if ( isConfirmed ) {
            this.isShowDownloadConfirmationPopup = false;
            this.prepareCampaignClosureConditions();
            this.campaignClosureService.asyncExport( this.conditions ).subscribe(
                success => {
                    this.isLoading = false;
                    this.setDownloadProcessInformationPopConfiguration();
                },
                error => {
                    this.isLoading = false;
                    this.setDownloadFailPopupConfiguration( error );
                }
            );
        } else {
            this.isLoading = false;
            this.isShowDownloadConfirmationPopup = false;
        }
    }

    confirmDownloadInformationPopup() {
        this.isLoading = false;
        this.isShowDownloadInformationPopup = false;
    }

    confirmDownloadFailPopup() {
        this.isShowDownloadFailPopup = false;
    }

    confirmEmailUpdatePopup() {
        this.isLoading = false;
        this.isShowEmailUpdatePopup = false;
        this.isShowDownloadInformationPopup = false;
    }

    processError( error: any ): void {
        if ( !(error instanceof Response) || error.status != ResponseStatusCodes.notFound ) {
            this.isFailed = true;
        }
        this.isLoading = false;
    }

    private setCloseCampaignPopup() {
        this.showCloseCampaignPopup = true;
        this.closeConfirmationPopupConfiguration.title = 'Close Campaign';
        this.closeConfirmationPopupConfiguration.messageWithInnerHtml = `Are you sure you'd like to close the selected campaigns? <br> It will take a little time, We will inform you ( ${this.email} ) when it's done!`;
        this.closeConfirmationPopupConfiguration.actionConfirmationButtonName = 'OK';
        this.closeConfirmationPopupConfiguration.actionCancellationButtonName = 'Cancel';
        this.closeConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.closeConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.campaignClosureActionType = campaignClosureActionType.closeCampaign;
    }

    private setFinishValidationPopup() {
        this.showFinishValidatePopup = true;
        this.finishValidateConfirmationPopupConfiguration.title = 'Finish validation';
        this.finishValidateConfirmationPopupConfiguration.messageWithInnerHtml = `Are you sure you'd like to finish validation and pend the selected campaigns for merchant's payment? <br> It will take a little time, We will inform you ( ${this.email} ) when it's done!`;
        this.finishValidateConfirmationPopupConfiguration.actionConfirmationButtonName = 'OK';
        this.finishValidateConfirmationPopupConfiguration.actionCancellationButtonName = 'Cancel';
        this.finishValidateConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.finishValidateConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.campaignClosureActionType = campaignClosureActionType.finishVadidation;
    }

    private setEmailCheckPopupConfiguration() {
        this.emailCheckPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.emailCheckPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.emailCheckPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: string } = {};
        message[conversionUpdateEmailParamNames.updateStaffEmailUrl] = env.istoolsUrl + conversionUpdateMessages.updateStaffEmailUrl;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.updateEmailMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.isShowEmailCheckPopup = true;
                this.emailCheckPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    setDownloadConfirmationPopupConfiguration() {
        this.downloadConfirmationPopupConfiguration.title = 'Download';
        this.downloadConfirmationPopupConfiguration.messageWithInnerHtml = `A download link will be sent to your email address ${this.email} when the report is ready.`;
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonName = 'OK';
        this.downloadConfirmationPopupConfiguration.actionCancellationButtonName = 'Cancel';
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.downloadConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
    }

    setDownloadProcessInformationPopConfiguration() {
        this.isShowDownloadInformationPopup = true;
        this.downloadInformationPopupConfiguration.title = 'Your request has been accepted!';
        this.downloadInformationPopupConfiguration.messageWithInnerHtml = 'It may take several minutes for the system to prepare the report. Please kindly wait for the email. Thank you.';
        this.downloadInformationPopupConfiguration.actionConfirmationButtonName = 'OK';
        this.downloadInformationPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    setDownloadFailPopupConfiguration( errorResponse: any ) {
        this.isShowDownloadFailPopup = true;
        this.downloadFailPopupConfiguration.title = 'Sorry! Your request failed.';
        this.downloadFailPopupConfiguration.messageWithInnerHtml = `<span class='wrapped-err-msg'>Error code: ${errorResponse.status}<br><br>Error message: ${errorResponse.error.errorMessage}</span>`;
        this.downloadFailPopupConfiguration.actionConfirmationButtonName = 'OK';
        this.downloadFailPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    setEmailUpdatePopupConfiguration() {
        this.isShowEmailUpdatePopup = true;
        this.emailUpdatePopupConfiguration.title = 'Download';
        this.emailUpdatePopupConfiguration.messageWithInnerHtml = `An available email address is required to download the report. Please <a href="${staffAccountSettingPage}" target="_blank">update your email address</a> and try again.`;
        this.emailUpdatePopupConfiguration.actionConfirmationButtonName = 'OK';
        this.emailUpdatePopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    showPopupValidatingAction( campaignClosure: CampaignClosure ) {
        this.dateRangePicker = this.dateRangePickerService.generateDateSinglePickerCampaignClosureOptions(
            campaignClosure.closedFrom,
            this.momentService.slashDateEndWithYearFormat
        );
        const dialogRef = this.dialog.open( ValidatingActionComponent );
        dialogRef.componentInstance.campaignClosure = campaignClosure;
        dialogRef.componentInstance.dateRangePicker = this.dateRangePicker;
        dialogRef.afterClosed().subscribe( result => {
            if ( result && result.event == 'Create' ) {
                this.searchBy( result.campaignId );
            }
        } );
    }

    isSameOrAfter( closedFrom: string ): boolean {
        const today = this.momentService.getMomentDate( this.momentService.getDateToday() );
        const from = this.momentService.getMomentDate( closedFrom.split( ' ' )[0] );
        return from.isSameOrAfter( today );
    }

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.currentPage = 1;
        if ( this.isSearched ) {
            this.loadCampaignClosureDetail( this.currentPageSize, this.currentPage );
        }
        this.isAllChecked = false;
    }

    prepareCampaignClosureConditions() {
        this.conditions.selectedCampaignClosureStatus = this.selectedCampaignClosureStatus;
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        this.conditions.campaignIds = this.selectedCampaignIds;
        this.conditions.fromMonth = this.selectedFromMonth ? this.selectedFromMonth : this.conditions.fromMonth;
        this.conditions.toMonth = this.selectedToMonth ? this.selectedToMonth : this.conditions.toMonth;
    }

    protected readonly Number = Number;
}

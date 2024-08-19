import { CampaignClosureSummary } from './../../shared/models/campaign-closure/campaign-closure-summary.model';
import { CampaignClosure } from './../../shared/models/campaign-closure/campaign-closure.model';
import {
    campaignClosureActionType,
    campaignClosureStatus,
    lastMonth,
    statusToChanges,
    MAX_RETRIES,
    tablePageSizes,
    MAX_RETRIES_WITH_CAMPAIGN
} from './../../shared/constants/campaign-closure';
import { Component, OnInit } from '@angular/core';
import { env } from "../../../environments/environment";
import {
    CampaignService,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from '../../shared/services';
import {
    hasCampaignChildren,
    hasSearchCampaignButton,
    campaignPlaceHolder,
    campaignElementId,
    apiParamValueSeparator,
    conversionPopupTitleOptions,
    conversionPopupActionsButtonClass,
    defaultPopupActionsButtonName,
    conversionUpdateMessages,
    conversionUpdateEmailParamNames,
    conversionLocalizationMessages,
    ResponseStatusCodes,
    staffAccountSettingPage,
    Permissions,
    conversionPermissions
} from '../../shared/constants';
import {
    CampaignClosureConditions,
    Country,
    Item,
    PopupConfiguration,
} from '../../shared/models';
import { forkJoin, Subject } from "rxjs";
import { ItemValuesPipe } from 'src/app/shared/pipes/common/item-values.pipe';
import { CampaignClosureService } from 'src/app/shared/services/campaign-closure/campaign.closure.service';
import { PendingForMerchantPaymentConfiguration } from 'src/app/shared/models/campaign-closure/pending-for-merchant-payment-configurations.model';
import { ValidatingActionComponent } from './validating-action/validating-action.component';
import { MatDialog } from '@angular/material';
import { debounceTime, distinctUntilChanged, filter, tap } from "rxjs/operators";

@Component({
    selector: 'app-campaign-closure',
    templateUrl: './campaign-closure.component.html',
    styleUrls: ['./campaign-closure.component.css']
})

export class CampaignClosureComponent implements OnInit {
    isLoading: boolean;
    isCampaignClosureSummaryLoading: boolean = false;
    isCampaignClosureTableLoading: boolean = false;
    countries: Country[] = [];
    selectedCountryCode: string = "";
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    conditions: CampaignClosureConditions;
    hasCampaignChildren: boolean = hasCampaignChildren;
    selectedCampaignNames: Item[] = [];
    monthRangePicker: any;
    dateRangePicker: any;
    campaignClosureStatus = campaignClosureStatus;
    selectedCampaignClosureStatus = campaignClosureStatus.validating;
    hasSearchCampaignButton: boolean = hasSearchCampaignButton;
    campaignNames: Item[] = [];
    isFailed: boolean = false;
    campaignPlaceHolder: string = campaignPlaceHolder;
    campaignElementId: string = campaignElementId;
    campaignClosures: CampaignClosure[] = [];
    currencyCode: string;
    campaignClosureSummary: CampaignClosureSummary = new CampaignClosureSummary();
    currentPageSize: number = tablePageSizes[0];
    currentPage: number = 1;
    firstText: string = 'First';
    lastText: string = 'Last';
    totalItems: number;
    tablePageSizes = tablePageSizes;
    statusToChange: string;
    showCloseCampaignPopup = false;
    showFinishValidatePopup = false;
    closeConfirmationPopupConfiguration = new PopupConfiguration();
    finishValidateConfirmationPopupConfiguration = new PopupConfiguration();
    checkList: boolean[] = [];
    isAllChecked: boolean = false;
    campaignClosurePages: Record<string, string>;
    email: string;
    emailCheckPopupConfiguration = new PopupConfiguration();
    isShowEmailCheckPopup: boolean = false;
    pendingForMerchantPaymentConfigurations: PendingForMerchantPaymentConfiguration[] = [];
    campaignClosureActionType: string = '';
    isShowDownloadConfirmationPopup: boolean = false;
    isShowDownloadInformationPopup: boolean = false;
    isShowDownloadFailPopup: boolean = false;
    isShowEmailUpdatePopup: boolean = false;
    downloadConfirmationPopupConfiguration = new PopupConfiguration();
    downloadInformationPopupConfiguration = new PopupConfiguration();
    downloadFailPopupConfiguration = new PopupConfiguration();
    isSearched: boolean = false;
    emailUpdatePopupConfiguration = new PopupConfiguration();
    selectedCampaignIds: string = '';
    selectedFromMonth: string = '';
    selectedToMonth: string = '';
    campaignKeyword$: Subject<string> = new Subject<string>();
    campaignLoading: boolean = false;
    dueTime = 1000;
    hasPermission: boolean = false;
    errorMessage: string = '';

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

    ngOnInit(): void {
        this.hasViewCampaignClosurePermission();
        this.initCountryCode();
        this.initDefaultCondition();
        this.initMonthRangePicker( this.conditions.fromMonth, this.conditions.toMonth );
        this.setPendingForMerchantPaymentConfigurations();
        this.setStatusToChange();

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
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        forkJoin( [this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                this.selectedCountryCode = responseData[countryCodeIndex];
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
            )
    }

    initDefaultCondition(): void {
        let fromDate: string = this.momentService.getMonthMonthsBefore( lastMonth );
        let toDate: string = this.momentService.getMonthMonthsBefore( lastMonth );
        this.conditions = new CampaignClosureConditions( fromDate, toDate );
    }

    onCampaignChanged( selectedCampaignNames: Item[] ): void {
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
        if (this.pendingForMerchantPaymentConfigurations.length === 0) {
            return false;
        }
        return this.pendingForMerchantPaymentConfigurations.find(config => config.countryCode === this.selectedCountryCode).hasPendingMerchantPayment;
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
        this.campaignClosureService.getPagingCampaignClosures(this.campaignClosurePages[pageNo]).subscribe(
            result => {
                this.campaignClosures = result.content;
                this.isCampaignClosureTableLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isCampaignClosureTableLoading = false;
            });
    }

    pageChanged( event: any ): void {

        if ( this.currentPage != event.currentPage ) {
            this.isCampaignClosureTableLoading = true;
            this.setPage( event.currentPage );
            this.initCheckList();
            this.isAllChecked = false;
        }
    }

    search() {
        this.isSearched = true;
        this.setStatusToChange();
        this.prepareCampaignClosureConditions();
        this.isCampaignClosureSummaryLoading = true;
        this.currentPage = 1;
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
    
    loadCampaignClosureDetail(pageSize: number, pageNo: number) : void {
        this.isCampaignClosureTableLoading = true;
        this.campaignClosureService.getDefaultCampaignClosures(this.conditions, pageSize, pageNo).subscribe(campaignClosure => {
            this.campaignClosures = campaignClosure.content;
            this.campaignClosurePages = campaignClosure.pages;
            this.totalItems = Object.keys(this.campaignClosurePages).length * this.currentPageSize;
            this.isCampaignClosureTableLoading = false;
            this.initCheckList();
        });
    }

    requestCampaignClosureSummary() : void {
        this.campaignClosureService.requestSummary(this.conditions).subscribe(key => {
            const cacheKey = key;
            let numberOfRetries = 0;
            let isHasCampaignId = this.conditions.campaignIds.length > 0;
            const maxRetries = isHasCampaignId ? MAX_RETRIES_WITH_CAMPAIGN : MAX_RETRIES;
            let retryInterval = setInterval(() => {
                this.campaignClosureService.findSummary(cacheKey).subscribe( data => {
                        numberOfRetries++;
                        if(data && data.loadedTime) {
                        clearInterval(retryInterval);
                        this.campaignClosureSummary = data;
                        this.currencyCode = data.currency;
                        this.isCampaignClosureSummaryLoading = false;
                    } else {
                            if (numberOfRetries > maxRetries) {
                                clearInterval(retryInterval);
                                this.isCampaignClosureSummaryLoading = false;
                                if (!isHasCampaignId) {
                                    alert('Something went wrong, please retry');
                                }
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
            });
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
        if ( this.checkList.filter( item => item === true ).length === this.checkList.length ) {
            this.isAllChecked = true;
        } else {
            this.isAllChecked = false;
        }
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
        let campaignClosureIds: number[] = [];
        for (let index = 0; index < this.checkList.length; index++) {
            if (this.checkList[index]) {
                campaignClosureIds.push(this.campaignClosures[index].id);
            }
        }
        this.campaignClosureService.updateCampaignClosureStatus(campaignClosureIds, this.campaignClosureActionType, this.selectedCountryCode).subscribe(
            (responseStatus: number) => {
                if (responseStatus) {
                    this.search();
                    this.currentPage = 1;
                    this.isLoading = false;
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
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
            ? ( this.selectedCampaignClosureStatus === campaignClosureStatus.validating ? statusToChanges.finish : statusToChanges.close )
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
        if( isConfirmed ) {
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
        if ( !( error instanceof Response ) || error.status != ResponseStatusCodes.notFound ) {
            this.isFailed = true;
        }
        this.isLoading = false;
    }

    private setCloseCampaignPopup() {
        this.showCloseCampaignPopup = true;
        this.closeConfirmationPopupConfiguration.title = "Close Campaign";
        this.closeConfirmationPopupConfiguration.messageWithInnerHtml = "Are you sure you'd like to close the selected campaigns? <br> It's will take a little time, We will inform you (" + this.email + ") when it's done!";
        this.closeConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.closeConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.closeConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.closeConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.campaignClosureActionType = campaignClosureActionType.closeCampaign;
    }

    private setFinishValidationPopup() {
        this.showFinishValidatePopup = true;
        this.finishValidateConfirmationPopupConfiguration.title = "Finish validation";
        this.finishValidateConfirmationPopupConfiguration.messageWithInnerHtml = "Are you sure you'd like to finish validation and pend the selected campaigns for merchant's payment? <br> It's will take a little time, We will inform you (" + this.email + ") when it's done!";
        this.finishValidateConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.finishValidateConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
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
        this.downloadConfirmationPopupConfiguration.title = "Download";
        this.downloadConfirmationPopupConfiguration.messageWithInnerHtml = "A download link will be sent to your email address " + this.email + " when the report is ready.";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadConfirmationPopupConfiguration.actionCancellationButtonName = "Cancel";
        this.downloadConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.downloadConfirmationPopupConfiguration.isActionConfirmationButtonLeft = false;
    }

    setDownloadProcessInformationPopConfiguration() {
        this.isShowDownloadInformationPopup = true;
        this.downloadInformationPopupConfiguration.title = "Your request has been accepted!";
        this.downloadInformationPopupConfiguration.messageWithInnerHtml = "It may take several minutes for the system to prepare the report. Please kindly wait for the email. Thank you.";
        this.downloadInformationPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadInformationPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    setDownloadFailPopupConfiguration( errorResponse: any ) {
        this.isShowDownloadFailPopup = true;
        this.downloadFailPopupConfiguration.title = "Sorry! Your request failed.";
        this.downloadFailPopupConfiguration.messageWithInnerHtml = "<span class='wrapped-err-msg'>"+ "Error code: " + errorResponse.status + "<br><br>" + "Error message: " + errorResponse.error.errorMessage +"</span>";
        this.downloadFailPopupConfiguration.actionConfirmationButtonName = "OK";
        this.downloadFailPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    setEmailUpdatePopupConfiguration() {
        this.isShowEmailUpdatePopup = true;
        this.emailUpdatePopupConfiguration.title = "Download";
        this.emailUpdatePopupConfiguration.messageWithInnerHtml = "An available email address is required to download the report. Please " + `<a href=` + staffAccountSettingPage + ` target='_blank'>update your email address</a>`
            + " and try again.";
        this.emailUpdatePopupConfiguration.actionConfirmationButtonName = "OK";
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
        dialogRef.afterClosed().subscribe(result => {
            if(result && result.event == 'Create'){
                this.searchBy(result.campaignId);
            }
        });
    }

    private isSameOrAfter( closedFrom: string ): boolean {
        const today = this.momentService.getMomentDate(this.momentService.getDateToday());
        const from = this.momentService.getMomentDate( closedFrom.split(" ")[0] );
        return from.isSameOrAfter(today);
    }

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.currentPage = 1;
        if(this.isSearched){
            this.loadCampaignClosureDetail(this.currentPageSize, this.currentPage);
        }
        this.isAllChecked = false;
    }

    prepareCampaignClosureConditions(){
        this.conditions.selectedCampaignClosureStatus = this.selectedCampaignClosureStatus;
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform(this.selectedCampaignNames, apiParamValueSeparator);
        this.conditions.campaignIds = this.selectedCampaignIds;
        this.conditions.fromMonth = this.selectedFromMonth ? this.selectedFromMonth : this.conditions.fromMonth;
        this.conditions.toMonth = this.selectedToMonth ? this.selectedToMonth : this.conditions.toMonth;
    }
}

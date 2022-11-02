import {Component, Input, OnInit} from '@angular/core';
import {
    BonusProps,
    BonusReportItem,
    bonusReportLocalizationMessages,
    bonusReportPopupActionsButtonClass,
    bonusReportPopupActionsButtonName,
    bonusReportPopupTitleOptions,
    bonusReportUpdateConfirmParamNames,
    bonusReportUpdateEmailParamNames, bonusReportUpdateMessages,
    conversionLocalizationMessages,
    conversionPopupActionsButtonClass,
    conversionPopupTitleOptions,
    conversionStatus,
    conversionUpdateFailParamNames,
    conversionUpdateMessages,
    defaultPopupActionsButtonName,
    LocalizationService,
    messageIgnoreApprove,
    messageIgnoreReject,
    MomentService,
    PopupConfiguration,
    StaffAccountService
} from '../../../../shared';
import {MatCheckboxChange} from '@angular/material/checkbox';
import {MatDialog, MatSelectChange} from '@angular/material';
import * as moment from 'moment';
import {mockReportData} from '../mockReportData';
import {Router} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';
import {env} from '../../../../../environments/environment';

@Component({
    selector: 'bonus-table',
    templateUrl: './bonus-table.component.html',
    styleUrls: ['../bonus-report.component.scss']
})
export class BonusTableComponent implements OnInit {
    @Input() hasMapping: boolean = false;
    @Input() isFixedBonus = false;
    @Input() bonusProps: BonusProps;
    selectedItems: BonusReportItem[] = [];
    page: number = 1;
    pageSizes: number[] = [10, 20, 50, 100];
    fromItem: number = 1;
    currentPageSize: number = 10;
    toItem: number = this.currentPageSize;
    totalItems: number = 0;
    maxSize: number = 10;
    currentPage: number = 1;
    email: string;
    isFailed: boolean = false;
    multiUpdateStatusConfirmPopupConfiguration = new PopupConfiguration();
    emailCheckPopupConfiguration = new PopupConfiguration();
    multiUpdateStatusSuccessPopupConfiguration = new PopupConfiguration();
    multiUpdateStatusFailPopupConfiguration = new PopupConfiguration();
    bonusCount: number;
    isShowEmailCheckPopup: boolean = false;
    isShowUpdateConfirmPopup: boolean = false;
    isShowUpdateFailPopup: boolean = false;
    isShowUpdateSuccessPopup: boolean = false;

    constructor(
        protected momentService: MomentService,
        protected localizationService: LocalizationService,
        protected staffAccountService: StaffAccountService,
        public dialog: MatDialog,
        public router: Router,
        public snackBar: MatSnackBar
    ) {
    }

    ngOnInit() {
        this.totalItems = mockReportData.length;
        this.bonusProps.reportItems = mockReportData;
        this.setCurrentPageData();
        this.fromItem = this.page * this.currentPageSize - this.currentPageSize + 1;
        this.toItem = this.fromItem + this.currentPageSize - 1;
    };

    toggleCheckbox = (item, event: MatCheckboxChange): void => {
        if (event.checked) {
            this.selectedItems.push(item);
        } else {
            const index = this.selectedItems.indexOf(item);
            if (index >= 0) {
                this.selectedItems.splice(index, 1);
            }
        }
    };

    selectAll(event: MatCheckboxChange): void {
        if (event.checked) {
            this.bonusProps.currentPageData.forEach(row => {
                if (!this.exists(row)) {
                    this.selectedItems.push(row);
                }
            });
        } else {
            this.selectedItems.length = 0;
        }
    };

    formatToLongDate = (date: Date): string => {
        return this.momentService.formatDate(moment(date, moment.defaultFormat), this.momentService.slashDateTimeFormat);
    };

    allChecked = (): boolean => this.selectedItems.length > 0 && this.selectedItems.length === this.bonusProps.currentPageData.length;
    isIndeterminate = (): boolean => this.selectedItems.length > 0 && !this.allChecked();
    exists = (item: BonusReportItem): boolean => this.selectedItems.indexOf(item) > -1;
    openMapping = (bonusID: number): void => {
        const targetLink = '#/istools/report/bonus/mapping/' + bonusID;
        window.open(targetLink, '_blank');
    };

    pageChanged(event: any): void {
        event.itemsPerPage = this.currentPageSize;
        this.setPage(event.currentPage);
        this.fromItem = (event.currentPage - 1) * event.itemsPerPage + 1;
        this.toItem = this.fromItem + event.itemsPerPage - 1;
        if (this.toItem > this.totalItems) {
            this.toItem = this.totalItems;
        }
    };

    pageSizesChanged(event: MatSelectChange) {
        this.currentPageSize = event.value;
        this.setPage(1);
        this.fromItem = 1;
        this.toItem = this.currentPageSize;
    };

    setCurrentPageData(): void {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.bonusProps.currentPageData = this.bonusProps.reportItems.slice(endPoint - this.currentPageSize, endPoint);
    };

    setPage(pageNo: number): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };

    transformTextToTitleCase = (text: string): string => {
        return text.charAt(0).toUpperCase() + text.substr(1).toLowerCase();
    };

    onSelectStatus(status: string) {
        this.bonusProps.reportItems = mockReportData;
        this.bonusProps.reportItems = this.bonusProps.reportItems.filter(item => item.status === status);
        this.totalItems = this.bonusProps.reportItems.length;
        this.setPage(1);
        this.fromItem = 1;
        this.toItem = this.currentPageSize;
    };

    handleMultiUpdate(action: string) {
        let numberOfBonus = this.selectedItems.filter(item => item.status === action).length > 0;
        if (numberOfBonus) {
            const actionMessage = action === conversionStatus.approved ? messageIgnoreApprove : messageIgnoreReject;
            this.snackBar.open(actionMessage, '', {
                duration: 2000,
                horizontalPosition: 'center',
                verticalPosition: 'top',
            });
        } else {
            this.bonusCount = this.selectedItems.length;
            this.handleUpdate();
        }
    };

    private handleUpdate(): void {
        this.staffAccountService.getEmail().subscribe(
            (email: string) => {
                if (email) {
                    this.email = email;
                    this.setUpdateConfirmPopupConfiguration();
                } else {
                    this.setEmailCheckPopupConfiguration();
                }
            },
            error => {
                this.isFailed = true;
            });
    };

    confirmUpdateProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowUpdateConfirmPopup = false;
            //TODO call api
        } else {
            this.isShowUpdateConfirmPopup = false;
        }
    };


    setUpdateConfirmPopupConfiguration() {
        this.multiUpdateStatusConfirmPopupConfiguration.title = bonusReportPopupTitleOptions.updateTitle;
        this.multiUpdateStatusConfirmPopupConfiguration.actionConfirmationButtonName = bonusReportPopupActionsButtonName.confirmation;
        this.multiUpdateStatusConfirmPopupConfiguration.actionCancellationButtonName = bonusReportPopupActionsButtonName.cancellation;
        this.multiUpdateStatusConfirmPopupConfiguration.actionConfirmationButtonClass = bonusReportPopupActionsButtonClass.xsW30;
        this.multiUpdateStatusConfirmPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: number | string } = {};
        message[bonusReportUpdateConfirmParamNames.email] = this.email;
        message[bonusReportUpdateConfirmParamNames.bonusCount] = this.bonusCount;
        this.localizationService.localizeWithParameters(bonusReportLocalizationMessages.updateConfirmMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowUpdateConfirmPopup = true;
                this.multiUpdateStatusConfirmPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    setEmailCheckPopupConfiguration() {
        this.emailCheckPopupConfiguration.title = bonusReportPopupTitleOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.emailCheckPopupConfiguration.actionConfirmationButtonClass = bonusReportPopupActionsButtonClass.xsW30;
        this.emailCheckPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: string } = {};
        message[bonusReportUpdateEmailParamNames.updateStaffEmailUrl] = env.istoolsUrl + conversionUpdateMessages.updateStaffEmailUrl;
        this.localizationService.localizeWithParameters(bonusReportLocalizationMessages.updateEmailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowEmailCheckPopup = true;
                this.emailCheckPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    setUpdateFailPopupConfiguration(error: any) {
        this.multiUpdateStatusFailPopupConfiguration.title = bonusReportPopupTitleOptions.requestFailedTitle;
        this.multiUpdateStatusFailPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.multiUpdateStatusFailPopupConfiguration.actionConfirmationButtonClass = bonusReportPopupActionsButtonClass.xsW30;
        this.multiUpdateStatusFailPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.multiUpdateStatusFailPopupConfiguration.messageWithInnerHtml = bonusReportUpdateMessages.updateFailMessage;
        const message: { [key: string]: string } = {};
        message[conversionUpdateFailParamNames.errorCode] = error.status;
        message[conversionUpdateFailParamNames.errorMessage] = error.error.errorMessage;
        this.localizationService.localizeWithParameters(bonusReportLocalizationMessages.updateFailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowUpdateFailPopup = true;
                this.multiUpdateStatusFailPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    setUpdateSuccessPopupConfiguration() {
        this.multiUpdateStatusSuccessPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
        this.multiUpdateStatusSuccessPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.multiUpdateStatusSuccessPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.multiUpdateStatusSuccessPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.multiUpdateStatusSuccessPopupConfiguration.messageWithInnerHtml = bonusReportUpdateMessages.updateSuccessMessage;
        this.isShowUpdateSuccessPopup = true;
    };

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    };

    closeFailPopup() {
        this.isShowUpdateFailPopup = false;
    };

    closeSuccessPopup() {
        this.isShowUpdateSuccessPopup = false;
    };
}
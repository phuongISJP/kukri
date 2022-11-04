import {Component, Input, OnInit} from '@angular/core';
import {
    BonusProps,
    BonusReportItem,
    bonusReportLocalizationMessages,
    bonusReportPopupActionsButtonClass,
    bonusReportPopupActionsButtonName,
    bonusReportPopupTitleOptions,
    bonusReportUpdateConfirmParamNames,
    bonusReportUpdateEmailParamNames,
    bonusReportUpdateFailParamNames,
    bonusReportUpdateMessages,
    conversionStatus,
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
    toItem: number = 10;
    totalItems: number = 0;
    maxSize: number = 10;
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
    messageForCannotUpdateStatus: string;
    alertSwitch : boolean = false;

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
        this.bonusProps.setCurrentPageData();
        this.fromItem = this.page * this.bonusProps.currentPageSize - this.bonusProps.currentPageSize + 1;
        this.toItem = this.fromItem + this.bonusProps.currentPageSize - 1;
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
        event.itemsPerPage = this.bonusProps.currentPageSize;
        this.bonusProps.setPage(event.currentPage);
        this.fromItem = (event.currentPage - 1) * event.itemsPerPage + 1;
        this.toItem = this.fromItem + event.itemsPerPage - 1;
        if (this.toItem > this.totalItems) {
            this.toItem = this.totalItems;
        }
        this.selectedItems = [];
    };

    pageSizesChanged(event: MatSelectChange) {
        this.bonusProps.currentPageSize = event.value;
        this.bonusProps.setPage(1);
        this.fromItem = 1;
        this.toItem = this.bonusProps.currentPageSize;
    };

    transformTextToTitleCase = (text: string): string => {
        return text.charAt(0).toUpperCase() + text.substr(1).toLowerCase();
    };

    onSelectStatus(status: string) {
        this.bonusProps.reportItems = mockReportData;
        this.bonusProps.reportItems = this.bonusProps.reportItems.filter(item => item.status === status);
        this.totalItems = this.bonusProps.reportItems.length;
        this.bonusProps.setPage(1);
        this.fromItem = 1;
        this.toItem = this.bonusProps.currentPageSize;
    };

    handleMultiUpdateStatus(action: string) {
        let numberOfBonus = this.selectedItems.filter(item => item.status === action).length > 0;
        if (numberOfBonus) {
            this.alertSwitch = !this.alertSwitch;
            this.messageForCannotUpdateStatus = action === conversionStatus.approved ? messageIgnoreApprove : messageIgnoreReject;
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
            this.selectedItems = [];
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
        message[bonusReportUpdateEmailParamNames.updateStaffEmailUrl] = env.istoolsUrl + bonusReportUpdateMessages.updateStaffEmailUrl;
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
        message[bonusReportUpdateFailParamNames.errorCode] = error.status;
        message[bonusReportUpdateFailParamNames.errorMessage] = error.error.errorMessage;
        this.localizationService.localizeWithParameters(bonusReportLocalizationMessages.updateFailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowUpdateFailPopup = true;
                this.multiUpdateStatusFailPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    setUpdateSuccessPopupConfiguration() {
        this.multiUpdateStatusSuccessPopupConfiguration.title = bonusReportPopupTitleOptions.requestAcceptedTitle;
        this.multiUpdateStatusSuccessPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.multiUpdateStatusSuccessPopupConfiguration.actionConfirmationButtonClass = bonusReportPopupActionsButtonClass.xsW30;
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
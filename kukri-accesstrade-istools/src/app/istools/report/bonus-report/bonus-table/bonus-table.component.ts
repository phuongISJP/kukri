import {AfterViewChecked, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatDialog, MatSelectChange} from '@angular/material';
import {MatCheckboxChange} from '@angular/material/checkbox';
import {Router} from '@angular/router';
import {Angular5Csv} from 'angular5-csv/dist/Angular5-csv';
import * as XLSX from 'xlsx';
import {env} from '../../../../../environments/environment';
import {
    BonusProps, BonusReportConditions,
    BonusReportItem,
    bonusReportLocalizationMessages,
    bonusReportPopupActionsButtonClass,
    bonusReportPopupActionsButtonName,
    bonusReportPopupTitleOptions, BonusReportResponse,
    bonusReportUpdateConfirmParamNames,
    bonusReportUpdateEmailParamNames,
    bonusReportUpdateMessages,
    bonusTableColumnNames,
    conversionStatus,
    defaultPopupActionsButtonName,
    emptyCell,
    LocalizationService,
    messageIgnoreApprove,
    messageIgnoreReject,
    MomentService,
    PopupConfiguration, ReportService,
    SharedFunctions,
    StaffAccountService
} from '../../../../shared';

@Component({
    selector: 'bonus-table',
    templateUrl: './bonus-table.component.html',
    styleUrls: ['../bonus-report.component.scss']
})
export class BonusTableComponent implements AfterViewChecked, OnInit {
    @Input() hasMapping: boolean = false;
    @Input() isFixedBonus = false;
    @Input() bonusProps: BonusProps;
    @Input() bonusItems: BonusReportItem[];
    @Input() totalItems: number = 0;
    @Output() updateData: any = new EventEmitter();
    selectedItems: BonusReportItem[] = [];
    currentPageData: BonusReportItem[] = [];
    pageSizes: number[] = [10, 20, 50, 100];
    fromItem: number = 1;
    toItem: number = 10;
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
    alertSwitch: boolean = false;
    currentPage: number = 1;
    currentPageSize: number = 10;
    selectedStatusLabels: string[] = [];

    constructor(
        protected momentService: MomentService,
        protected localizationService: LocalizationService,
        protected staffAccountService: StaffAccountService,
        protected reportService: ReportService,
        public dialog: MatDialog,
        public router: Router,
        public fn: SharedFunctions,
        private cdr: ChangeDetectorRef
    ) {
    }

    ngOnInit(): void {
        this.selectedStatusLabels = [...this.bonusProps.selectedStatusLabels];
        this.setConversionBonusReportData();
        this.setFixedBonusReportData();
    }

    ngAfterViewChecked(): void {
        this.cdr.detectChanges();
    }

    setFixedBonusReportData() {
        if ( this.isFixedBonus ) {
            let dataByStatus = this.bonusItems;
            if ( this.selectedStatusLabels && this.selectedStatusLabels.length > 0 ) {
                dataByStatus = this.bonusItems.filter( item => this.selectedStatusLabels.indexOf( item.status ) >= 0 );
            } else {
                dataByStatus = [];
            }
            this.totalItems = dataByStatus.length;
            this.currentPageData = dataByStatus;
        }
    }

    setConversionBonusReportData(): void {
        if (this.bonusItems && this.bonusItems.length > 0) {
            this.currentPageData = this.bonusItems;
        } else {
            this.currentPageData = [];
        }
        this.setToItem();
    }

    toggleSelectStatus(status: string, event: MatCheckboxChange) {
        if (event.checked) {
            this.selectedStatusLabels.push(status);
        } else {
            const index = this.selectedStatusLabels.indexOf(status);
            if (index >= 0) {
                this.selectedStatusLabels.splice(index, 1);
            }
        }
        this.setFixedBonusReportData();
    }

    toggleCheckbox = (item: BonusReportItem, event: MatCheckboxChange): void => {
        if (event.checked) {
            this.selectedItems.push(item);
        } else {
            const index = this.selectedItems.indexOf(item);
            if (index >= 0) {
                this.selectedItems.splice(index, 1);
            }
        }
    }

    selectAll(event: MatCheckboxChange): void {
        if (event.checked) {
            this.currentPageData.forEach(row => {
                if (!this.existsItems(row)) {
                    this.selectedItems.push(row);
                }
            });
        } else {
            this.resetSelectedItems();
        }
    }

    pageChanged(event: any): void {
        const conditions = this.bonusProps.getConditions();
        if (event.currentPage !== this.currentPage || conditions.limit !== this.currentPageSize) {
            conditions.page = event.currentPage;
            conditions.limit = this.currentPageSize;
            this.getCurrentPageData(conditions);
        }
        event.itemsPerPage = this.currentPageSize;
        this.setPage(event.currentPage);
        this.fromItem = (event.currentPage - 1) * event.itemsPerPage + 1;
        this.toItem = this.fromItem + event.itemsPerPage - 1;
        this.setToItem();
        this.resetSelectedItems();
    }

    getCurrentPageData(conditions: BonusReportConditions) {
        this.reportService.getBonusReport(conditions, this.bonusProps.zoneId).subscribe((response: BonusReportResponse) => {
                this.currentPageData = response.reports;
                this.totalItems = response.totalCount;
            },
            error => {
                this.fn.processError(error, 3, ['response-fail']);
            });
    }

    pageSizesChanged(event: MatSelectChange) {
        this.currentPageSize = event.value;
        this.setPage(1);
        this.fromItem = 1;
        this.toItem = this.currentPageSize;
        this.setToItem();
    }

    handleMultiUpdateStatus(action: string) {
        const numberOfBonus = this.selectedItems.filter(item => item.status === action).length > 0;
        if (numberOfBonus) {
            this.alertSwitch = !this.alertSwitch;
            this.messageForCannotUpdateStatus = action === conversionStatus.approved ? messageIgnoreApprove : messageIgnoreReject;
        } else {
            this.bonusCount = this.selectedItems.length;
            this.confirmUpdate();
        }
    }

    confirmUpdate(): void {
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
    }

    confirmUpdateProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowUpdateConfirmPopup = false;
            this.resetSelectedItems();
            // todo: handle action batch update status
        } else {
            this.isShowUpdateConfirmPopup = false;
        }
    }

    exportBonusReport(fileType: string): void {
        const periodFrom = this.bonusProps.getConditions().fromDate;
        const periodTo = this.bonusProps.getConditions().toDate;
        const fileName = `BonusReport_${periodFrom}_${periodTo}`;
        const data = this.getDataForExport();
        const options = {
            fieldSeparator: ',',
            quoteStrings: '"',
            decimalSeparator: '.',
            showLabels: true,
            showTitle: false,
            useTextFile: false,
            useBom: true,
            headers: Object.keys(data[0]),
            useKeysAsHeaders: true
        };

        switch (fileType) {
            case 'csv':
                new Angular5Csv(data, fileName, options);
                break;
            case 'xlsx':
                this.excelFile(data, fileName);
                break;
            default:
                break;
        }
    }

    getDataForExport(): { [p: string]: number | string | Date }[] {
        return this.bonusItems.map(exportHeader => {
            return {
                [this.isFixedBonus ? bonusTableColumnNames.bonusId : bonusTableColumnNames.conversionId]: exportHeader.id || emptyCell,
                [bonusTableColumnNames.status]: exportHeader.status || emptyCell,
                [bonusTableColumnNames.campaignId]: exportHeader.campaignId || emptyCell,
                [bonusTableColumnNames.confirmationTime]: exportHeader.confirmationTime || emptyCell,
                [bonusTableColumnNames.publisherBonus]: exportHeader.publisherBonus || emptyCell,
                [bonusTableColumnNames.atBonus]: exportHeader.atBonus || emptyCell,
                [bonusTableColumnNames.publisherAgentBonus]: exportHeader.publisherAgentBonus || emptyCell,
                [bonusTableColumnNames.merchantAgentBonus]: exportHeader.merchantAgentBonus || emptyCell,
                [bonusTableColumnNames.siteId]: exportHeader.siteId || emptyCell,
                [bonusTableColumnNames.bonusSettingId]: exportHeader.bonusSettingId || emptyCell
            };
        });
    }

    excelFile = (data, fileName) => {
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'bonus_report');
        XLSX.writeFile(wb, fileName + '.xlsx');
    }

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
    }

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
    }

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    }

    closeFailPopup() {
        this.isShowUpdateFailPopup = false;
    }

    closeSuccessPopup() {
        this.isShowUpdateSuccessPopup = false;
    }

    setPage(pageNo: number): void {
        this.currentPage = pageNo;
        !this.isFixedBonus ? this.setConversionBonusReportData() : this.setFixedBonusReportData();
    }

    setToItem = () => {
        if (this.toItem > this.totalItems) {
            this.toItem = this.totalItems;
        }
    };
    resetSelectedItems = () => this.selectedItems = [];
    allChecked = (): boolean => this.selectedItems.length > 0 && this.selectedItems.length === this.currentPageData.length;
    isIndeterminate = (): boolean => this.selectedItems.length > 0 && !this.allChecked();
    existsItems = (item: BonusReportItem): boolean => this.selectedItems.indexOf(item) > -1;
    existsLabel = (label: string): boolean => this.selectedStatusLabels.indexOf(label) > -1;
    openMapping = (bonusID: number): void => {
        const targetLink = '#/istools/report/bonus/mapping/' + bonusID;
        window.open(targetLink, '_blank');
    }
}

import {Component} from '@angular/core';
import {
    BonusReportConditions,
    BonusReportItem,
    CampaignService,
    CategoryService,
    CheckboxFilterPipe,
    CheckboxService,
    ConversionReportItem,
    conversionStatusNames,
    CountryService,
    dailyReportMaxDays,
    DateRangePickerService,
    EmailService,
    FileService,
    GoogleChartsService,
    ItemValuesPipe,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    ResponseStatusCodes,
    SiteService
} from '../../../shared';
import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar, MatSnackBarConfig, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition} from '@angular/material/snack-bar';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {DateBasedReportComponent} from '../date-based-report.component';

@Component({
    selector: 'at-bonus-report',
    templateUrl: './bonus-report.component.html',
    styleUrls: ['./bonus-report.component.scss']
})
export class BonusReportComponent extends DateBasedReportComponent<BonusReportItem, BonusReportConditions> {
    alertMessage: string = '';
    alertClass: string | string[] = '';
    alertConfig: MatSnackBarConfig = {};
    horizontalPosition: MatSnackBarHorizontalPosition = 'center';
    verticalPosition: MatSnackBarVerticalPosition = 'top';
    currentPageSize: number = 10;
    currentPage: number = 1;
    totalItems: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    conversionStatuses: any[] = [
        {name: 'Pending', value: 'Pending'},
        {name: 'Approved', value: 'Approved'},
        {name: 'Rejected', value: 'Rejected'},
    ];
    currentPageData: BonusReportItem[];
    bonusTypes: string[] = ['All', 'Conversion Bonus', 'Fixed Bonus'];
    searchBonusConfig: FormGroup = this.formBuilder.group({
        period: new FormControl('', [Validators.required]),
        bonusType: new FormControl('', [Validators.required]),
        bonusSettingId: new FormControl('', [Validators.required]),
        campaignName: new FormControl('', [Validators.required]),
        campaignId: new FormControl('', [Validators.required]),
        dateType: new FormControl('', [Validators.required]),
        conversionStatus: new FormControl('', [Validators.required]),
        siteName: new FormControl('', [Validators.required]),
        siteIds: new FormControl('', [Validators.required]),
    });

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected checkboxService: CheckboxService,
        protected checkboxFilterPipe: CheckboxFilterPipe,
        protected itemValuesPipe: ItemValuesPipe,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected publisherAgencyService: PublisherAgencyService,
        protected countryService: CountryService,
        protected emailService: EmailService,
        protected permissionService: PermissionService,
        protected snackBar: MatSnackBar,
        protected dialog: MatDialog,
        protected formBuilder: FormBuilder,
    ) {
        super(dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService,
            permissionService);
    }

    handleSearch() {
        console.log(this.searchBonusConfig.value);
    };

    processError = (error: any) => {
        this.alertClass = ['alert-danger', 'tax-alert'];
        this.alertConfig = {
            duration: 3000,
            horizontalPosition: this.horizontalPosition,
            verticalPosition: this.verticalPosition,
            panelClass: this.alertClass
        };
        if (error.error && error.error.statusCode) {
            this.alertMessage = error.error.errorMessage;
            this.snackBar.open(this.alertMessage, '', this.alertConfig);
        }
        if (error.status != ResponseStatusCodes.notFound) {
            this.alertMessage = 'Something went wrong!';
            this.snackBar.open(this.alertMessage, '', this.alertConfig);
        }
    };

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new BonusReportConditions(fromDate, toDate);
    };

    setCurrentPageData(): void {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = this.reportItems.slice(endPoint - this.currentPageSize, endPoint);
    };

    setPage(pageNo: number): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };

    pageChanged(event: any): void {
        this.setPage(event.currentPage);
    };

    addHeadersToExportData(flattenedData: Object[], exportHeaders: { [key: string]: string }, exportHeaderLabels: string[]): Object[] {
        const exportData = flattenedData.map(item => exportHeaderLabels.map(label => {
            const key = exportHeaders[label];
            return item[key] != null ? item[key] : ' -- ';
        }));
        return [].concat([exportHeaderLabels]).concat(exportData);
    };

    getConditions(): BonusReportConditions {
        return this.conditions;
    };

    flattenParametersOf(conversionReportWithFlattenedParameters: ConversionReportItem[]): Object[] {
        return conversionReportWithFlattenedParameters.map(conversionReportItem => {
            const flattenedConversionReportItem: Object = Object();
            Object.keys(conversionReportItem).forEach(key => {
                const conversionReportItemAttribute = conversionReportItem[key];
                if (conversionReportItemAttribute instanceof Object) {
                    Object.keys(conversionReportItemAttribute).forEach(attributeKey => {
                        const attributeValue = conversionReportItemAttribute[attributeKey];
                        if (attributeValue.name) {
                            flattenedConversionReportItem[attributeValue.name] = attributeValue.value ? attributeValue.value : '-empty-parameter-';
                        } else {
                            flattenedConversionReportItem[key] = conversionReportItemAttribute;
                        }
                    });
                } else {
                    flattenedConversionReportItem[key] = this.bonusReportItem(conversionReportItem, key);
                }
            });
            return flattenedConversionReportItem;
        });
    };

    resetReportData(): void {
        this.currentPageData = [];
    };

    bonusReportItem(reportRow: Object, columnName: string): any {
        let convertedItem: any;
        if (columnName == 'status') {
            convertedItem = conversionStatusNames[reportRow[columnName]];
        } else {
            convertedItem = reportRow[columnName];
        }
        return convertedItem;
    };

    ngOnInit() {
        this.enablePublisherType();
        this.initConditions();
        this.initDateRangePicker(this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays);
    }
}

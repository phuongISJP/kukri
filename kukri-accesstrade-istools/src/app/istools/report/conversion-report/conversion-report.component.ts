import { Component, OnInit } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
    apiParamValueSeparator,
    CampaignConversionBranchCodeMapping,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    ConversionReportConditions,
    ConversionReportItem,
    conversionStatus,
    conversionStatusNames,
    CountryService,
    conversionReportMaxDays,
    DateRangePickerService,
    deviceTypeNames,
    EmailService,
    FileService,
    FieldMappingService,
    fixedExportHeaderLabels,
    fixedExportHeaders,
    GoogleChartsService,
    ItemValuesPipe,
    LocalizationService,
    MAX_IDS_MESSAGE,
    MAX_LINES,
    MerchantAccountService,
    MomentService,
    PendingForMerchantPaymentConfiguration,
    PermissionService,
    PopupConfiguration,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService, summaryReportDecimalFormat, MAX_CONVERSION_REPORT_ITEM_DISPLAY
} from '../../../shared';
import { DateBasedReportComponent } from '../date-based-report.component';
@Component( {
    selector: 'app-conversion-report',
    templateUrl: './conversion-report.component.html',
    styleUrls: [ './conversion-report.component.css' ]
})
export class ConversionReportComponent extends DateBasedReportComponent<ConversionReportItem, ConversionReportConditions> implements OnInit {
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
        protected fieldMappingService: FieldMappingService
    ) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService,
            permissionService );
    }

    selectedConversionIndex = '';
    currentPageSize = 10;
    currentPage = 1;
    currentPageData: ConversionReportItem[];
    currentPageReportItems: ConversionReportItem[];
    totalItems = 0;
    fromItem = 1;
    toItem = 10;
    deviceTypeNames = deviceTypeNames;
    deviceTypes: Checkbox[] = [];
    email: string;
    isShowDownloadExceedPopup = false;
    downloadExceedsConfirmationPopupConfiguration = new PopupConfiguration();
    showBranchCodeColumn = false;
    branchCodeMappingByCampaignId: { [campaignId: number]: CampaignConversionBranchCodeMapping } = {};

    protected readonly summaryReportDecimalFormat = summaryReportDecimalFormat;
    protected readonly maxLines = MAX_LINES;
    protected readonly maxTableRowsReport = MAX_CONVERSION_REPORT_ITEM_DISPLAY;
    protected readonly MAX_IDS_MESSAGE = MAX_IDS_MESSAGE;

    ngOnInit(): void {
        this.getActiveCountriesAndSetDefaultSelectedCountryCode();
        this.enablePublisherType();
        this.initConditions();
        this.initDateRangePicker( this.getConditions().fromDate, this.getConditions().toDate, conversionReportMaxDays );
        this.deviceTypes = this.checkboxService.initCheckboxesAllChecked( this.deviceType );
        this.loadPublisherAgency();
        this.selectedPublisherAgency = this.defaultItem;
        this.initConversionStatuses();

        this.handlePublisherNameSearch();
        this.handlePublisherSiteSearch();
        this.handleMerchantSearch();
        this.handleCampaignSearch();
    }

    initConditions(): void {
        const fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        const toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport(): void {
        this.isFailed = false;
        this.isHide = true;
        this.showBranchCodeColumn = false;
        this.prepareReportConditions();
        this.conditions.page = 1;
        this.setPage( 1 );
        this.loadData( this.doNext );
    }

    loadData( doNext ) {
        this.loadReportItems( this.reportService.getConversionReport( this.conditions, this.findZoneId() ), () => {
            this.resolveBranchCodeColumnVisibility( this.reportItems, () => {
                if ( doNext ) {
                    doNext();
                }
            });
        });
    }

    getPageReportData(): void {
        const start = (this.currentPage - 1) * this.currentPageSize;
        const end = start + this.currentPageSize;
        this.currentPageReportItems = this.reportItems.slice(start, end);
    }

    toggleConversion( targetConversionIndex: string ): void {
        if ( this.selectedConversionIndex != targetConversionIndex ) {
            this.selectedConversionIndex = targetConversionIndex;
        } else {
            this.selectedConversionIndex = '';
        }
    }

    setTablePageSize( size: number ): void {
        this.conditions.page = 1;
        this.conditions.limit = size;
        this.currentPageSize = size;
        this.setPage( 1 );
        this.getPageReportData();
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
    }

    pageChanged( event: any ): void {
        if ( this.currentPage !== event ) {
            this.conditions.page = event;
            this.conditions.limit = this.currentPageSize;
            this.setPage(event);
            this.getPageReportData();
        }
    }

    isLastPage(): boolean {
        if (!this.summary) {
            return false;
        }
        const totalPages = Math.ceil(this.maxTableRowsReport / this.currentPageSize);
        return this.summary.rows > this.maxTableRowsReport && this.currentPage >= totalPages;
    }

    setDownloadExceedsPopupConfiguration() {
        this.downloadExceedsConfirmationPopupConfiguration.title = 'Download';
        this.downloadExceedsConfirmationPopupConfiguration.message = 'The number of conversions exceeds 100.000 ' +
            'so it cannot be downloaded. Please change the search criteria or use the download via email feature.';
        this.downloadExceedsConfirmationPopupConfiguration.actionConfirmationButtonName = 'OK';
        this.downloadExceedsConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center';
    }

    confirmDownloadExceeds() {
        this.isShowDownloadExceedPopup = false;
    }

    exportConversionReportDataToCSV(): void {
        const downloadLimit = 100000;
        if ( this.summary.conversions > downloadLimit ) {
            this.setDownloadExceedsPopupConfiguration();
            this.isShowDownloadExceedPopup = true;
            return;
        }
        this.isLoading = true;
        this.reportService.getAllConversion( this.conditions, this.findZoneId() ).subscribe(
            ( conversionItems: ConversionReportItem[] ) => {
                this.resolveBranchCodeColumnVisibilityForExport( conversionItems, ( showBranchCodeColumn: boolean ) => {
                    const dataWithFlattenedParameters: object[] = this.flattenParametersOf( conversionItems );
                    const [exportHeaders, exportHeaderLabels] = this.addAllParametersNameToHeader(
                        conversionItems, showBranchCodeColumn );
                    const dataForExport: object[] = this.addHeadersToExportData( dataWithFlattenedParameters, exportHeaders, exportHeaderLabels );
                    const periodFrom = this.getConditions().fromDate;
                    const periodTo = this.getConditions().toDate;
                    const fileName = `ConversionReport_${periodFrom}-${periodTo}`;
                    this.fileService.downloadCSVFile( dataForExport, fileName );
                    this.isLoading = false;
                });
            },
            error => {
                this.resetReportData();
                this.processError( error );
                this.isLoading = false;
            }
        );
    }

    addAllParametersNameToHeader( conversionReport: ConversionReportItem[],
            showBranchCodeColumn: boolean = this.showBranchCodeColumn ): any[] {
        const exportHeaders = {};
        const exportHeaderLabels = [];
        fixedExportHeaderLabels.forEach( headerLabel => {
            exportHeaderLabels.push( headerLabel );
            exportHeaders[headerLabel] = fixedExportHeaders[headerLabel];
            if ( headerLabel == 'Transaction ID' && showBranchCodeColumn ) {
                exportHeaderLabels.push( 'Branch Code' );
                exportHeaders['Branch Code'] = 'branchCode';
            }
        });
        conversionReport.forEach( r => {
            if ( r.parameters ) {
                r.parameters.forEach( p => {
                    const parameterName = p.name;
                    if ( !exportHeaders[parameterName] ) {
                        exportHeaderLabels.push( parameterName );
                        exportHeaders[parameterName] = parameterName;
                    }
                });
            }
        });
        return [exportHeaders, exportHeaderLabels];
    }

    resolveBranchCodeColumnVisibility( conversionReportItems: ConversionReportItem[],
            doNext: () => void = null ): void {
        this.applyBranchCodeMappings( conversionReportItems,
            ( showBranchCodeColumn: boolean ) => {
                this.showBranchCodeColumn = showBranchCodeColumn;
                if ( doNext ) {
                    doNext();
                }
            });
    }

    resolveBranchCodeColumnVisibilityForExport( conversionReportItems: ConversionReportItem[],
            doNext: ( showBranchCodeColumn: boolean ) => void ): void {
        this.applyBranchCodeMappings( conversionReportItems, doNext );
    }

    private hasBranchCodeInReportItems( conversionReportItems: ConversionReportItem[] ): boolean {
        return !!conversionReportItems && conversionReportItems.some( item => !!item.branchCode );
    }

    private applyBranchCodeMappings( conversionReportItems: ConversionReportItem[],
            doNext: ( showBranchCodeColumn: boolean ) => void ): void {
        const campaignIds = this.getCampaignIdsFrom( conversionReportItems )
            .filter( campaignId => this.branchCodeMappingByCampaignId[campaignId] === undefined );
        if ( campaignIds.length == 0 ) {
            this.setBranchCodes( conversionReportItems );
            doNext( this.hasBranchCodeInReportItems( conversionReportItems ) );
            return;
        }
        this.isLoading = true;
        forkJoin( campaignIds.map( campaignId =>
            this.fieldMappingService.getBranchCodeMapping( campaignId ).pipe(
                catchError( () => of( null ) )
            ) ) ).subscribe(
            ( branchCodeMappings: CampaignConversionBranchCodeMapping[] ) => {
                campaignIds.forEach( ( campaignId: number, index: number ) => {
                    this.branchCodeMappingByCampaignId[campaignId] =
                        branchCodeMappings[index];
                });
                this.setBranchCodes( conversionReportItems );
                this.isLoading = false;
                doNext( this.hasBranchCodeInReportItems( conversionReportItems ) );
            },
            error => {
                campaignIds.forEach( campaignId => {
                    this.branchCodeMappingByCampaignId[campaignId] = null;
                });
                this.setBranchCodes( conversionReportItems );
                this.isLoading = false;
                doNext( this.hasBranchCodeInReportItems( conversionReportItems ) );
            }
        );
    }

    private getCampaignIdsFrom( conversionReportItems: ConversionReportItem[] ): number[] {
        if ( !conversionReportItems ) {
            return [];
        }
        return Array.from( new Set( conversionReportItems
            .filter( item => item.campaignId != null )
            .map( item => item.campaignId ) ) );
    }

    private setBranchCodes( conversionReportItems: ConversionReportItem[] ): void {
        if ( !conversionReportItems ) {
            return;
        }
        conversionReportItems.forEach( item => {
            item.branchCode = this.extractBranchCode(
                item.verificationId,
                this.branchCodeMappingByCampaignId[item.campaignId] );
        });
    }

    private extractBranchCode( verificationId: string,
            branchCodeMapping: CampaignConversionBranchCodeMapping ): string {
        if ( !verificationId || !branchCodeMapping
                || branchCodeMapping.targetIndex == null
                || branchCodeMapping.length == null
                || branchCodeMapping.length <= 0 ) {
            return '';
        }
        return verificationId.substring( branchCodeMapping.targetIndex,
            branchCodeMapping.targetIndex + branchCodeMapping.length );
    }

    flattenParametersOf( conversionReportWithFlattenedParameters: ConversionReportItem[] ): {}[] {
        return conversionReportWithFlattenedParameters.map( conversionReportItem => {
            const flattenedConversionReportItem = {};
            Object.keys( conversionReportItem ).forEach( key => {
                const conversionReportItemAttribute = conversionReportItem[key];
                if ( conversionReportItemAttribute instanceof Object ) {
                    Object.keys( conversionReportItemAttribute ).forEach( attributeKey => {
                        const attributeValue = conversionReportItemAttribute[attributeKey];
                        if ( attributeValue.name ) {
                            flattenedConversionReportItem[attributeValue.name] = attributeValue.value ? attributeValue.value : '-empty-parameter-';
                        } else {
                            flattenedConversionReportItem[key] = conversionReportItemAttribute;
                        }
                    });
                } else {
                    flattenedConversionReportItem[key] = this.convertReportItem( conversionReportItem, key );
                }
            });
            return flattenedConversionReportItem;
        });
    }

    convertReportItem( reportRow: {}, columnName: string ): any {
        let convertedItem: any;
        if ( columnName == 'status' ) {
            convertedItem = conversionStatusNames[reportRow[columnName]];
        } else if ( columnName == 'deviceType' ) {
            convertedItem = deviceTypeNames[reportRow[columnName]];
        } else {
            convertedItem = reportRow[columnName];
        }
        return convertedItem;
    }

    addHeadersToExportData( flattenedData: any[], exportHeaders: { [key: string]: string }, exportHeaderLabels: string[] ): any[] {
        const exportData = flattenedData.map( item => exportHeaderLabels.map( label => {
            const key = exportHeaders[label];
            return item[key] != null ? item[key] : ' -- ';
        }) );
        return [].concat( [exportHeaderLabels] ).concat( exportData );
    }

    getConditions(): ConversionReportConditions {
        return this.conditions;
    }

    doNext = () => {
        this.totalItems = this.summary.rows < this.maxTableRowsReport ? this.summary.rows : this.maxTableRowsReport;
        this.setPage( 1 );
        this.getPageReportData();
    };

    downloadReport(): void {
        this.prepareReportConditions();
        this.showDownloadConfirmationPopup( this.getConditions() );
    }

    resetReportData(): void {
        this.currentPageData = [];
    }

    prepareReportConditions() {
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform( this.conversionStatuses );
        this.conditions.selectedDeviceTypes = this.checkboxFilterPipe.transform( this.deviceTypes );
        this.conditions.selectedMerchants = this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        this.conditions.selectedPublishers = this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        this.conditions.selectedSites = this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );
    }

    setConversionStatuses() {
        const statuses = Object.assign([],this.conversionStatus);
        this.countriesHasPendingForMerchantPayment.forEach((item: PendingForMerchantPaymentConfiguration) => {
            if (item.countryCode == this.selectedCountryCode && item.hasPendingMerchantPayment) {
                statuses.push(conversionStatus.pendingForMerchantPayment);
            }
        });
        this.merchantPaymentApprovedEnableConfiguration.some( item => {
            if ( item.countryCode == this.selectedCountryCode && item.isMerchantPaymentApprovedEnabled )
                return true;
        }) ? statuses.push( conversionStatus.merchantPaymentApproved ) : statuses;
        this.conversionStatuses = this.checkboxService.initCheckboxesAllChecked(statuses);
    }
}

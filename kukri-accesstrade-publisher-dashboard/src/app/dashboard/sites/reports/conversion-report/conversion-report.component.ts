import { Component, OnInit } from '@angular/core';
import {
    ConversionReport,
    ConversionReportConditions,
    ConversionReportDetails,
    Email,
    Item,
    ItemGroup,
    PopupConfiguration
} from '../../../../shared/models';
import { ActivatedRoute, Router } from '@angular/router';
import {
    campaignPlaceHolder,
    conversionStatus,
    defaultPeriodForDailyReport,
    exportConversionHeaderKeys,
    exportFileLocalizationNames,
    fixedExportConversionPostbacHeaderLabels,
    fixedExportConversionPostbackHeaders,
    fixedExportHeaderLabels,
    fixedExportHeaders,
    localStorageName,
    periodBase,
    periodExportLocalizationNames,
    ResponseStatusCodes,
    supportPage
} from '../../../../shared/constants';
import {
    AuthService,
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    PublisherAccountService,
    ReferralService,
    ReportService,
    SiteService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { ConversionSummary } from 'src/app/shared/models/reports/conversion-report/conversion-summary.model';
import { MatDialog } from '@angular/material';
import { ConversionDetailsComponent } from './conversion-details/conversion-details.component';

const localizationStringEmailVerificationMessage: string = "emailVerificationMessage";
const localizationEmailVerificationResendActivationPageParameterName: string = "resendActivationPage";
const localizationEmailVerificationSupportPageParameterName: string = "supportPage";

@Component({
    templateUrl: 'conversion-report.component.html',
    styleUrls: ['./conversion-report.component.css']
})

export class ConversionReportComponent extends DateBasedReportComponent implements OnInit {
    conversionReports: ConversionReport[];
    conversionReportsTemp: ConversionSummary[] = this.createConversions();
    createConversions(): ConversionSummary[] {
        let result: ConversionSummary[] = [];
        for (var i = 0; i < 250; i++) {
            let conversionSummary = new ConversionSummary();
            conversionSummary.completed = false;
            conversionSummary.campaignName = "Campaign" + i;
            conversionSummary.transactionCount = 3;
            conversionSummary.customerType = "customerType1";
            conversionSummary.clickTimeCount = 3;
            conversionSummary.conversionTimeCount = 3;
            conversionSummary.validatedTimeCount = 2;
            conversionSummary.reward = 590.07;

            let conversionReport1 = new ConversionReport();
            conversionReport1.verificationId = "VerificationId" + i;
            conversionReport1.customerType = "customerType1";
            conversionReport1.clickTime = new Date();
            conversionReport1.conversionTime = new Date();
            conversionReport1.reward = 196.69;
            conversionReport1.status = "PENDING";

            let conversionReport2 = new ConversionReport();
            conversionReport2.verificationId = "VerificationId" + i;
            conversionReport2.customerType = "customerType1";
            conversionReport2.clickTime = new Date();
            conversionReport2.conversionTime = new Date();
            conversionReport2.confirmationTime = new Date();
            conversionReport2.reward = 196.69;
            conversionReport2.status = "APPROVED";

            let conversionReport3 = new ConversionReport();
            conversionReport3.verificationId = "VerificationId" + i;
            conversionReport3.customerType = "customerType1";
            conversionReport3.clickTime = new Date();
            conversionReport3.conversionTime = new Date();
            conversionReport3.confirmationTime = new Date();
            conversionReport3.reward = 196.69;
            conversionReport3.status = "REJECTED";

            let conversionReports: ConversionReport[] = [conversionReport1, conversionReport2, conversionReport3];
            conversionSummary.conversionReports = conversionReports;
            result.push(conversionSummary);
        }
        return result;
    }
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    selectedConversionIndex: string = "";
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData:ConversionSummary[];
    totalConversionsCount: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';
    totalReward: number = 0;
    currencyCode: string = '';
    pickerRangeSwitch: boolean = false;
    refreshPickerRangeCharacter: string = ' ';
    paymentDate: string = '';
    paramValue: string = '';
    isPostbackEnabled: boolean = false;
    emailVerificationPopupConfiguration: PopupConfiguration;
    isShowEmailVerificationPopup: boolean = false;
    emailToResend = new Email();
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
    showFrom: number = 1;
    showTo: number = 10;
    isDefaultResult: boolean = true;
    allItemsCount: number = this.conversionReportsTemp.length;
    isSelectedPaidDate: boolean = false;
    invoiceNumber: string = "";
    campaignPlaceHolder = campaignPlaceHolder;
    readonly dateTypes: ItemGroup[] = [
        new ItemGroup( 'Conversion Date' ),
        new ItemGroup( 'Confirmation Date' ),
        new ItemGroup( 'Paid Date' )
    ];
    selectedDateType: Item = this.dateTypes[0];

    campaignNames: Item[] = [];
    selectedCampaigns: ItemGroup[] = [];

    readonly statuses: ItemGroup[] = [
        new ItemGroup( 'All Status' ),
        new ItemGroup( 'APPROVED' ),
        new ItemGroup( 'PENDING' ),
        new ItemGroup( 'REJECTED' )
    ];
    selectedStatus: Item = this.statuses[0];

    readonly pageSizes: ItemGroup[] = [
        new ItemGroup( '10', 10 ),
        new ItemGroup( '20', 20 ),
        new ItemGroup( '30', 30 ),
        new ItemGroup( '50', 50 ),
        new ItemGroup( '100', 100 )
    ];
    selectedPageSize: ItemGroup = this.pageSizes[0];
    allComplete: boolean = false;

    constructor(
            creativeService: CreativeService,
            siteService: SiteService,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            googleChartsService: GoogleChartsService,
            protected referralService: ReferralService,
            reportService: ReportService,
            localizationService: LocalizationService,
            fileService: FileService,
            countryService: CountryService,
            protected publisherAccountService: PublisherAccountService,
            private authService: AuthService,
            private route: ActivatedRoute,
            private router: Router,
            private dialog: MatDialog
            ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.conversionReport );
        this.setRangePicker();
        this.loadCampaigns();
        this.loadZoneId();
        this.setCurrency();
        this.findReportByInvoiceAndPaymentDate();
        this.initConversionStatus();
        this.checkAccountActivated();
        this.setEmail();
    }

    checkAccountActivated() {
        this.emailVerificationPopupConfiguration = new PopupConfiguration();
        this.publisherAccountService.isAccountActivated().subscribe(
            ( isAccountActivated: boolean ) => {
                this.isShowEmailVerificationPopup = !isAccountActivated;
                if ( this.isShowEmailVerificationPopup ) {
                    this.setEmailVerificationPopupConfiguration();
                }
            }
        );
    }

    setEmailVerificationPopupConfiguration() {
        this.emailVerificationPopupConfiguration.title = "Please confirm your email";
        this.emailVerificationPopupConfiguration.actionConfirmationButtonName = "Resend Activation Link";
        let message: { [key: string]: string } = {};
        message[localizationEmailVerificationSupportPageParameterName] = supportPage;
        this.localizationService.localizeWithParameters( localizationStringEmailVerificationMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.emailVerificationPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    resendActivationLinkEmail() {
        this.isLoading = true;
        this.authService.resendActivationLinkByEmail( this.emailToResend ).subscribe(
            success => {
                this.isResendActivationLinkSuccess = true;
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.notFound ) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
            }
        );
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.isDefaultResult = false;

        this.reportService.getConversionReport( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( conversionReportDetails: ConversionReportDetails ) => {
                localStorage.setItem( localStorageName.conversionReport, JSON.stringify( this.conditions ) );
                this.conversionReports = conversionReportDetails.conversionReportItems;
                this.totalReward = conversionReportDetails.totalReward;
                // this.totalConversionsCount = conversionReportDetails.totalConversionsCount;
                this.totalConversionsCount = this.conversionReportsTemp.length;
                this.isPostbackEnabled = conversionReportDetails.isPostbackEnabled;
                this.setPage( 1 );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    toggleConversion( conversionSummary: ConversionSummary ) {
        if( conversionSummary.expanded == false) {
            this.conversionReportsTemp.forEach( conversion => conversion.expanded = false );
        }
        conversionSummary.expanded = !conversionSummary.expanded;
    }

    exportConversionReportDataToCSV() {
        const dataWithFlattenedParameters: Object[] = this.flattenParametersOf(this.conversionReports);
        const flattenData: { [index: number]: Object } = this.reportService.flattenPropertyOfReport( dataWithFlattenedParameters, exportConversionHeaderKeys[exportConversionHeaderKeys.products] );
        const [exportHeaders, exportHeaderLabels] = this.addAllParametersNameToHeader(this.conversionReports);
        const dataForExport: { [index: number]: Object } = this.addHeadersToExportData( flattenData, exportHeaders, exportHeaderLabels );

        const localizationParameters: { [key: string]: string } = {};
        localizationParameters [periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        localizationParameters [periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
            fileName => {
                this.fileService.downloadCSVFile(dataForExport, fileName);
            });
    }

    flattenParametersOf(conversionReportWithFlattenedParameters: ConversionReport[]): Object[] {
        return conversionReportWithFlattenedParameters.map( conversionReportItem => {
            const flattenedConversionReportItem: Object = Object();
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
                    flattenedConversionReportItem[key] = conversionReportItemAttribute;
                }
            });
            return flattenedConversionReportItem;
        });
    }

    addHeadersToExportData( flattenedData: { [index: number]: Object }, exportHeaders: { [key: string]: string }, exportHeaderLabels: string[] ): Object[] {
        const exportData = Object.keys( flattenedData ).map( index => {
            const item = flattenedData[index];
            return exportHeaderLabels.map( label => {
                const key = exportHeaders[label];
                let value = item[key];
                if ( !value && key === exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice] ) {
                    value = item[exportConversionHeaderKeys[exportConversionHeaderKeys.transactionAmount]];
                }
                return value != null ? value : ' -- ';
            })
        });
        const localizedExportHeaderLabels = exportHeaderLabels.map( label => this.localizationService.localize( label ) );
        return [].concat( [localizedExportHeaderLabels] ).concat( exportData );
    }

    addAllParametersNameToHeader( conversionReport: ConversionReport[] ): any[] {
        let exportHeaders;
        let exportHeaderLabels;
        if (this.isPostbackEnabled) {
            exportHeaders = Object.assign( {}, fixedExportConversionPostbackHeaders );
            exportHeaderLabels = [].concat( fixedExportConversionPostbacHeaderLabels );
        } else {
            exportHeaders = Object.assign( {}, fixedExportHeaders );
            exportHeaderLabels = [].concat( fixedExportHeaderLabels );
        }
        conversionReport.forEach( r => r.parameters.forEach( p => {
            const parameterName = p.name;
            if ( !exportHeaders[parameterName] ) {
                exportHeaderLabels.push( parameterName );
                exportHeaders[parameterName] = parameterName;
            }
        }) );
        return [exportHeaders, exportHeaderLabels];
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = conversionStatus.all;
            this.selectedConversionStatus = new Item(conversionStatus.all);
        }
    }

    changeConversionStatusSelector(){
        if( this.conditions.selectedPeriodBase == periodBase.conversionDate){
            this.changeConversionStatusSelectorForConversionDate();
        } else if( this.conditions.selectedPeriodBase == periodBase.confirmationDate){
            this.changeConversionStatusSelectorForConfirmationDate();
             this.changePendingStatusToAll();
        } else if( this.conditions.selectedPeriodBase == periodBase.paidDate ){
            this.changeConversionStatusSelectorForPaidDate();
            this.changeStatusToApproved();
        }
    }

    changeStatusToApproved() {
        this.conditions.selectedConversionStatus = conversionStatus.approved;
        this.selectedConversionStatus = new Item( conversionStatus.approved );
    }

    setRangePicker() {
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
        this.setRangePicker();
    }

    /**
     * Background: When mixing date and month picker in the same Directory, sometimes it will not display the range as we expected.
     * So we need to change the picker range value a little bit every time we touch the date time picker.
     * that make Directory will display the correct range.
     */
    refreshPickerRangeValue() {
        this.dateRangePicker.range = this.dateRangePicker.range.replace( '-', '~' ).trim();
        if ( this.pickerRangeSwitch ) {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter + this.refreshPickerRangeCharacter;
        } else {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter;
        }
        this.pickerRangeSwitch = !this.pickerRangeSwitch;
    }

    setTablePageSize( size: number ): void {
        this.currentPageSize = size;
        this.setPage(1);
    }

    public setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };

    setCurrentPageData() {
        let endPoint: number = this.currentPage * this.currentPageSize;
        this.currentPageData = null;
        // this.currentPageData = this.conversionReports.slice( endPoint - this.currentPageSize, endPoint );
        this.currentPageData = this.conversionReportsTemp.slice( endPoint - this.currentPageSize, endPoint );
    }

    setCurrency() {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    public pageChanged( event: any ): void {
        this.setPage( event.currentPage );
        let pageSize = this.selectedPageSize.value as number;
        this.showFrom = (this.currentPage - 1) * pageSize + 1;
        this.showTo = this.showFrom + pageSize - 1; 
    };

    getInvoiceNumberAndPaymentDate() {
        this.route.params.subscribe( params => {
            this.conditions.invoiceNumber = params['invoiceNumber'];
            this.paymentDate = params['paymentDate'];
        });
    }

    setSelectedPeriodBaseToPaidDate(): void {
        this.conditions.selectedPeriodBase = periodBase.paidDate;
    }

    setRangePickerByPaymentDate() {
        this.conditions.fromDate = this.paymentDate;
        this.conditions.toDate = this.paymentDate;
    }

    findReportByInvoiceAndPaymentDate() {
        this.getInvoiceNumberAndPaymentDate();
        if ( this.conditions.invoiceNumber && this.paymentDate ) {
            this.setRangePickerByPaymentDate();
            this.setSelectedPeriodBaseToPaidDate();
            this.changeStatusToApproved();
            this.setRangePicker();
            this.showReport();
        }
    }

    loadCampaigns() {
        this.campaignService.listAffiliatedCampaignsName( this.siteService.getCurrentSiteId() ).subscribe(
            ( campaigns: ItemGroup[] ) => {
                this.campaignsForSelector = campaigns;
                this.route.params.subscribe( params => {
                    this.paramValue = params['target'];
                    if ( this.paramValue === "referral" ) {
                        this.setSelectedReferralCampaign();
                    }
                });
            },
            error => {
                this.isFailed = true;
            }
        );
    }

    setSelectedReferralCampaign() {
        const defaultReferralCampaignId = 0;
        this.referralService.findReferralCampaignId().subscribe(
            ( referralCampaignId ) => {
                if ( referralCampaignId != defaultReferralCampaignId ) {
                        for ( let i = 0; i < this.campaignsForSelector.length; i++ ) {
                            if ( this.campaignsForSelector[i].value === referralCampaignId ) {
                                this.selectedCampaign = this.campaignsForSelector[i];
                                this.conditions.selectedCampaignId = Number(this.selectedCampaign.value);
                                this.conditions.selectedCampaignName = this.selectedCampaign.name;
                            }
                        }
                    }
                }
        );
    }

    downloadReport(): void {
        localStorage.setItem( localStorageName.conversionReport, JSON.stringify( this.conditions ) );
        this.showDownloadConfirmationPopup( this.conditions );
    }
    
    confirmDownloadProcess( isConfirmed: boolean ) {
        this.isLoading = true;
        if ( isConfirmed ) {
            this.isShowDownloadConfirmationPopup = false;
            this.reportService.requestConversionReportForAsyncExport( this.siteService.getCurrentSiteId(), this.conditions,
                this.zoneId, localStorage.getItem( localStorageName.locale ) ).subscribe(
                success => {
                    this.isLoading = false;
                    this.setDownloadProcessInformationPopupConfiguration();
                },
                error => {
                    this.isLoading = false;
                } );
        } else {
            this.isLoading = false;
            this.isShowDownloadConfirmationPopup = false;
        }
    }

    setEmail() {
        this.publisherAccountService.getEmail().subscribe(
          ( email: string ) => {
              this.emailToResend.email = email;
          }
        );
    }

    onCampaignNameChanged( selectedCampaigns: ItemGroup[] ) {
        this.selectedCampaigns = selectedCampaigns;
    }

    onDateTypeChanged( selectedDateType: Item ) {
        if (selectedDateType === this.dateTypes[2]) {
            this.isSelectedPaidDate = true;
        } else {
            this.isSelectedPaidDate = false;
        }
        this.selectedDateType = selectedDateType;
    }

    onStatusChanged( selectedStatus: Item ) {
        this.selectedStatus = selectedStatus;
    }

    onPageSizeChanged( selectedPageSize: ItemGroup ) {
        this.selectedPageSize = selectedPageSize;
        let pageSize = this.selectedPageSize.value as number;
        this.setTablePageSize( pageSize );
        this.showFrom = (this.currentPage - 1) * pageSize + 1;
        this.showTo = this.showFrom + pageSize - 1;
    }

    someComplete() {
        if (this.conversionReportsTemp == null) {
            return false;
        }

        return (
            this.conversionReportsTemp.filter((t) => t.completed).length > 0 && !this.allComplete
        );
    }

    setAll(completed: boolean) {
        this.allComplete = completed;
        if (this.conversionReportsTemp == null) { 
            return; 
        }
        this.conversionReportsTemp.forEach((t) => t.completed = completed);
    }

    updateAllComplete() {
        this.allComplete = this.conversionReportsTemp != null && this.conversionReportsTemp.every((t) => t.completed);
    }

    showConversionDetails() {
        this.dialog.open(ConversionDetailsComponent);
    }
}

import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
    DailyDeviceReport,
    DailyDeviceReportConditions,
    GoogleTableOptions,
    Item,
    ItemGroup
} from '../../../../../shared/models';
import {
    reportColumnName,
    localStorageName,
    exportFileLocalizationNames,
    dailyDeviceReportChartSeriesNames,
    reportChartSeriesByConfirmationDate,
    dailyDeviceReportTableColumnNames,
    defaultPeriodForDailyReport,
    dailyDeviceReportTableColumnNamesByConfirmationDate
} from '../../../../../shared/constants';
import {
    ReportService,
    CampaignService,
    SiteService,
    CreativeService,
    GoogleChartsService,
    DateRangePickerService,
    MomentService,
    FileService,
    LocalizationService,
    CountryService,
    PublisherAccountService
} from '../../../../../shared/services';
import { DateBasedReportComponent } from '../../date-based-report.component';
import { TranslateService } from '@ngx-translate/core';
import { periodBase } from '../../../../../shared/constants/reports/report-conditions';

@Component( {
    templateUrl: 'daily-device-report.component.html',
    styleUrls: ['./daily-device-report.component.css']
} )

export class DailyDeviceReportComponent extends DateBasedReportComponent {
    conditions: DailyDeviceReportConditions;
    periodBase = periodBase;

    // Goolge charts table
    report: DailyDeviceReport[];
    tableOptions: GoogleTableOptions;

    // Goolge charts chart
    chartMajorAxis: string;
    chartSeriesName: string;
    chartSeriesNames: string[];
    chartOptions: GoogleTableOptions;
    currentTablePageSize: number;
    dailyDeviceReportTableColumnNames = dailyDeviceReportTableColumnNames;
    exportFileLocalizationNames = exportFileLocalizationNames;
    needToBeFlattenedReportPropertyName: string = 'report';
    constructor( private route: ActivatedRoute,
                 creativeService: CreativeService,
                 siteService: SiteService,
                 campaignService: CampaignService,
                 dateRangePickerService: DateRangePickerService,
                 momentService: MomentService,
                 private translate: TranslateService,
                 protected googleChartsService: GoogleChartsService,
                 protected reportService: ReportService,
                 protected localizationService: LocalizationService,
                 protected fileService: FileService,
                 protected countryService: CountryService,
                 protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );

        this.chartMajorAxis = reportColumnName[ reportColumnName.date ];
        this.chartSeriesName = reportColumnName[ reportColumnName.clicks ];
        this.dateTypeForSelector = [
            new ItemGroup(periodBase.conversionDate),
            new ItemGroup(periodBase.confirmationDate)
        ];
        this.selectedDateType = new Item(periodBase.conversionDate);
        this.selectedConversionStatus = new Item(this.conversionStatus.all);
    }

    ngOnInit() {
        this.initConditions();
        this.loadCampaigns();
        this.updateReportTableAndChartOnLanguageChange();
        this.loadZoneId();
        this.route.params.subscribe( params => {
            let month: string = params[ 'month' ];
            
            if ( month ) {
                this.loadConditions( localStorageName.monthlyDeviceReport );
                this.conditions.fromDate = this.momentService.getStartDateOfMonth( month );
                this.conditions.toDate = this.momentService.getEndDateOfMonthByGivenDate( this.conditions.fromDate );
                this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
                this.showReport();
            } else {
                this.loadConditions( localStorageName.dailyDeviceReport );
                this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
            }
        } );
        this.initConversionStatus();
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForDailyReport );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyDeviceReportConditions( fromDate, toDate );
    }

    onChartSeriesChanged( selectedChartSeriesName: string ) {
        this.chartSeriesName = selectedChartSeriesName;
        this.drawLineChart();
    }

    showReport() {
        this.isLoading = true;
        if ( this.conditions.selectedPeriodBase == periodBase.conversionDate ) {
            this.dailyDeviceReportTableColumnNames = dailyDeviceReportTableColumnNames;
            this.chartSeriesNames = dailyDeviceReportChartSeriesNames;
        } else {
            this.dailyDeviceReportTableColumnNames = dailyDeviceReportTableColumnNamesByConfirmationDate;
            this.chartSeriesNames = reportChartSeriesByConfirmationDate;
            this.chartSeriesName = reportColumnName[ reportColumnName.conversions ];
        }
        this.reportService.getDailyDeviceReport( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( monthlyDeviceReports: DailyDeviceReport[] ) => {
                this.report = monthlyDeviceReports;
                this.saveConditions( localStorageName.dailyDeviceReport );
                if ( !this.report || this.report.length == 0 ) {
                    this.isLoading = false;
                    return;
                }

                this.drawTable();
                this.drawLineChart();

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    drawTable() {
        this.tableOptions = this.googleChartsService.getDailyDeviceTableOptions( this.report, this.dailyDeviceReportTableColumnNames );
        this.currentTablePageSize = this.tableOptions.options.pageSize;
    }

    drawLineChart() {
        this.chartOptions = this.googleChartsService.getDailyDeviceLineChartOptions( this.report, this.chartMajorAxis, this.chartSeriesName );
    }

    setTablePageSize( size: number ): void {
        this.tableOptions.options.pageSize = size;
        this.drawTable();
    }

    updateReportTableAndChartOnLanguageChange() {
        this.translate.onLangChange.subscribe( () => {
            if ( this.tableOptions ) {
                this.drawTable();
                this.drawLineChart();
            }
        } );
    }

    changePendingStatusToAll() {
        if ( this.conditions.selectedConversionStatus == this.conversionStatus.pending ) {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
            this.selectedConversionStatus = new Item(this.conversionStatus.all);
        }
    }

    initConversionStatus() {
        this.countryService.hasAprrovedAndPendingForMerchantPayment().subscribe(isPendingAndApprovedForMerchantPayment => {
            this.isPendingAndApprovedForMerchantPayment = isPendingAndApprovedForMerchantPayment;
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
            if (this.isPendingAndApprovedForMerchantPayment && this.conditions.selectedPeriodBase == periodBase.confirmationDate ) {
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant));
            }
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending));
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
        },
            error => {
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending));
                this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
            });
    }
    
    onStatusChanged( selectedStatus: Item ) {
        this.selectedConversionStatus = selectedStatus;
        this.conditions.selectedConversionStatus = selectedStatus.name;
    }

    onDateTypeChanged(selectedDateType : Item){
        this.selectedDateType = selectedDateType;
        this.conditions.selectedPeriodBase = selectedDateType.name;
        this.changeConversionStatusSelector();
    }

    changeConversionStatusSelector(){
        if( this.conditions.selectedPeriodBase == periodBase.conversionDate){
            this.changeConversionStatusSelectorForConversionDate();
        } else if( this.conditions.selectedPeriodBase == periodBase.confirmationDate){
            this.changeConversionStatusSelectorForConfirmationDate();
             this.changePendingStatusToAll();
        }
    }

    changeConversionStatusSelectorForConversionDate(){
        this.conversionStatuses =[];
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.pending));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
        if(this.conditions.selectedConversionStatus == this.conversionStatus.approvedAndPendingForMerchant){
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
            this.selectedConversionStatus = new Item(this.conversionStatus.all);
        }
    }

    changeConversionStatusSelectorForConfirmationDate(){
        this.conversionStatuses = [];
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.all));
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approved));
        if( this.isPendingAndApprovedForMerchantPayment ){
            this.conversionStatuses.push(new ItemGroup(this.conversionStatus.approvedAndPendingForMerchant));
        }
        this.conversionStatuses.push(new ItemGroup(this.conversionStatus.rejected));
    }
}
import {Component, EventEmitter, Input, Output} from '@angular/core';
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService
} from '../../services';
import {
    DateBasedReportComponent
} from '../../../dashboard/sites/reports/date-based-report.component';
import {
    CustomCreativeLinksSearchCondition
} from '../../models';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-custom-creative-links-search',
  templateUrl: './custom-creative-links-search.component.html',
  styleUrls: ['./custom-creative-links-search.component.css']
})
export class CustomCreativeLinksSearchComponent extends DateBasedReportComponent {

    @Output() isExpanded = new EventEmitter<boolean>();
    @Input() isShowing: boolean;
    @Input() groupedCustomCreativesSize: number;
    @Input() conditions: CustomCreativeLinksSearchCondition;
    @Output() searchEvent = new EventEmitter<CustomCreativeLinksSearchCondition>();

    keyword: string;
    isSearchingConditionExpanded: boolean;
    pickerRangeSwitch = false;
    refreshPickerRangeCharacter = ' ';

    constructor(
        private datePipe: DatePipe,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        googleChartsService: GoogleChartsService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService) {
        super(creativeService, siteService, campaignService, dateRangePickerService,
            momentService, googleChartsService, reportService, localizationService,
            fileService, countryService, publisherAccountService);
        }

    ngOnInit() {
        this.initConditions();
        this.setRangePicker();
    }

    initConditions() {
        if (this.isShowing) {
            let fromDate: string;
            if (this.conditions.fromDate) {
                fromDate = this.datePipe.transform(this.conditions.fromDate, 'yyyy-MM-dd');
            } else {
                fromDate = this.momentService.getMoment();
            }
            const toDate: string = this.momentService.getMoment();
            this.conditions = new CustomCreativeLinksSearchCondition (this.keyword, fromDate, toDate);
            this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
        }
    }

    search() {
        this.conditions = new CustomCreativeLinksSearchCondition(this.keyword, this.conditions.fromDate, this.conditions.toDate);
        this.searchEvent.emit(this.conditions);
    }

    showHideSearchCondition() {
        this.isSearchingConditionExpanded = !this.isSearchingConditionExpanded;
        this.isExpanded.emit(this.isSearchingConditionExpanded);
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
        this.setRangePicker();
    }

    setRangePicker() {
        this.initDateRangePickerWithoutShowCalendar(this.conditions.fromDate, this.conditions.toDate);
    }

    refreshPickerRangeValue() {
        this.dateRangePicker.range = this.dateRangePicker.range.replace( '-', '~' ).trim();
        if ( this.pickerRangeSwitch ) {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter + this.refreshPickerRangeCharacter;
        } else {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter;
        }
        this.pickerRangeSwitch = !this.pickerRangeSwitch;
    }
}

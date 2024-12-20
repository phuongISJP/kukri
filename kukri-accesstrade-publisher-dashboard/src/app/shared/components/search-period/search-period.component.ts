import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

import { DateRangePickerService, MomentService } from '../../services';

declare let $: any;

@Component({
  selector: 'app-search-period',
  templateUrl: './search-period.component.html',
  styleUrls: ['./search-period.component.scss']
})
export class SearchPeriodComponent implements OnInit, OnChanges {
  @Input() fromDate = '';
  @Input() toDate = '';
  @Input() elementId = '';
  @Input() selectorName = '';
  @Input() customClass = '';
  @Output() changePeriod: EventEmitter<any> = new EventEmitter<any>();

  dateRangePicker: any;
  pickerRangeSwitch = false;
  refreshPickerRangeCharacter = ' ';

  constructor(
    private readonly dateRangePickerService: DateRangePickerService,
    private readonly momentService: MomentService,
  ) { }

  ngOnInit() {
    this.buildDateRangePicker(this.fromDate, this.toDate);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes) {
      this.refreshDateRangePickerOptions();
      setTimeout(() => {
        this.buildDateRangePicker(this.fromDate, this.toDate);
      }, 0);
    }
  }

  buildDateRangePicker(fromDate: string, toDate: string) {
    this.dateRangePicker = this.dateRangePickerService.generateOptionsForReportSearch(fromDate, toDate, 'period-wrapper');
  }

  onDateRangeSelected(momentRange: any) {
    this.changePeriod.emit({
      fromDate: this.momentService.formatDate(momentRange.start),
      toDate: this.momentService.formatDate(momentRange.end),
    });
  }

  refreshDateRangePickerOptions() {
    this.buildDateRangePicker('2000-01-01', '2099-12-31');
  }

  /**
   * Background: When mixing date and month picker in the same Directory, sometimes it will not display the range as we expected.
   * So we need to change the picker range value a little bit every time we touch the date time picker.
   * that make Directory will display the correct range.
   */
  refreshPickerRangeValue() {
    this.dateRangePicker.range = this.dateRangePicker.range.replace('-', '~').trim();
    if (this.pickerRangeSwitch) {
      this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter + this.refreshPickerRangeCharacter;
    } else {
      this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter;
    }
    this.pickerRangeSwitch = !this.pickerRangeSwitch;
  }
}

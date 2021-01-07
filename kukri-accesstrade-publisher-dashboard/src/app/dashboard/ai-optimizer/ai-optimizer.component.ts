import { Component, OnInit } from '@angular/core';
import { monthlyReportDefaultFromMonthsBefore } from 'src/app/shared/constants';
import { DateRangePickerService, MomentService } from 'src/app/shared/services';

@Component({
  selector: 'app-ai-optimizer',
  templateUrl: './ai-optimizer.component.html',
  styleUrls: ['./ai-optimizer.component.css']
})
export class AiOptimizerComponent implements OnInit {

  monthRangePicker: any;
  fromMonth: string = "";
  toMonth: string = "";
  constructor(
    private momentService: MomentService,
    private dateRangePickerService: DateRangePickerService
    ) { }

  ngOnInit() {
    this.initMonthRangePicker();
  }

  initMonthRangePicker() {
    this.fromMonth = this.momentService.getDateTimeInMinute();
    this.toMonth = this.momentService.getDateTimeInMinute();
    this.monthRangePicker = this.dateRangePickerService.generateDateTimeInMinuteRangePickerOptions( this.fromMonth, this.toMonth );
  }
  onMonthRangeSelected( momentRange: any ) {
    this.fromMonth = this.momentService.formatMonth( momentRange.start );
    this.toMonth = this.momentService.formatMonth( momentRange.end );
  }
}

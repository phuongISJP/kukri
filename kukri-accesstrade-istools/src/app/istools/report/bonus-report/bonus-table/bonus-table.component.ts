import {Component, Input} from '@angular/core';
import {BonusReportItem} from '../../../../shared';

@Component({
  selector: 'bonus-table',
  templateUrl: './bonus-table.component.html',
  styleUrls: ['../bonus-report.component.scss']
})
export class BonusTableComponent {
  @Input() data: BonusReportItem[];
  @Input() totalItems: number;
  @Input() currentPage: number;
  @Input() currentPageSize: number;
  @Input() hasMapping : boolean = false;

  constructor() { }

  ngOnInit() {
  }

}
import { TestBed, inject, async } from '@angular/core/testing';
import { GoogleChartsService } from "./google-charts.service";
import { PercentPipe } from '@angular/common';
import { MomentService, LocalizationService } from './';
import * as moment from 'moment';

export class MockLocalizationService {
    localizeMultiple( messages: string[] ): void {}
    localize( message: string ): string {
        return message;
    }
}

export class TestReport {
    public date: Date;
    public clicks: number;
    public conversions: number;

    constructor(date: Date, clicks: number, conversions: number) {
        this.date = date;
        this.clicks = clicks;
        this.conversions = conversions;
    }
}

export class TestPercentage {
    public percentage: string;

    constructor(percentage: string) {
        this.percentage = percentage;
    }
}

describe('GoogleChartsService Test', () => {
  const columnNames: string[] = [ 'date', 'clicks', 'conversions' ];
  let underTest: GoogleChartsService;
  let percentPipe: PercentPipe;
  let momentService: MomentService;
  let mockLocalizationService = new MockLocalizationService();

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ GoogleChartsService, PercentPipe, MomentService,
             { provide: LocalizationService, useValue: mockLocalizationService }
         ]
     });
  });

  beforeEach(inject([GoogleChartsService, PercentPipe, MomentService], (
          googleChartsService: GoogleChartsService,
          percentPipeInjection: PercentPipe,
          momentServiceInjection: MomentService) => {
      underTest = googleChartsService;
      percentPipe = percentPipeInjection;
      momentService = momentServiceInjection;
  }));

  it('#getTableOptions should return corect table options when given period comparion is false', () => {
      // given
      let fromDate = new Date('2018-01-01 00:00:00');
      let toDate = new Date('2018-01-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];

      // when
      let actual = underTest.getTableOptions(report, columnNames);

      // then
      expect(actual).not.toBeNull();
      expect(actual.chartType).toBe('Table');
      expect(actual.options.width).toBe('100%');
      expect(actual.options.height).toBe('100%');
      expect(actual.options.page).toBe('enable');
      expect(actual.options.pageSize).toBe(10);
      expect(actual.options.allowHtml).toBe(true);
      expect(actual.options.sort).toBe('enable');
      expect(actual.dataTable[0]).toEqual(columnNames);
      expect(actual.dataTable[1]).toEqual([fromDate, 3, 0]);
      expect(actual.dataTable[2]).toEqual([toDate, 1, 2]);
  });

  it('#getTableOptions should return corect table options when given period comparion is true', () => {
      // given
      let fromDate = new Date('2018-01-01 00:00:00');
      let toDate = new Date('2018-01-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];

      // when
      let actual = underTest.getTableOptions(report, columnNames, true);

      // then
      expect(actual).not.toBeNull();
      expect(actual.chartType).toBe('Table');
      expect(actual.options.width).toBe('100%');
      expect(actual.options.height).toBe('100%');
      expect(actual.options.page).toBe('enable');
      expect(actual.options.pageSize).toBe(10);
      expect(actual.options.allowHtml).toBe(true);
      expect(actual.options.sort).toBe('disable');
      expect(actual.dataTable[0]).toEqual(columnNames);
      expect(actual.dataTable[1]).toEqual([fromDate, 3, 0]);
      expect(actual.dataTable[2]).toEqual([toDate, 1, 2]);
  });
  
  it('#getComparisonChartOptions should return correct comparision chart options when called', () => {
      // given
      let from = '2018-02-01';
      let to = '2018-02-02';
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];
      let compareFrom = '2018-01-01';
      let compareTo = '2018-01-02';
      let compareFromDate = new Date('2018-01-01 00:00:00');
      let compareToDate = new Date('2018-01-02 00:00:00');
      let comparisonReport = [ new TestReport(compareFromDate, 2, 4),
                               new TestReport(compareToDate, 5, 1) ];
      
      // when
      let actual = underTest.getComparisonChartOptions(report, comparisonReport, from, to, compareFrom,
              compareTo, 'YYYY-MM-DD', 'date', 'conversions', 'clicks', false, false, false);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual.chartType).toBe('LineChart');
      expect(actual.dataTable[0]).toEqual(['date', 'conversions', {role: 'tooltip'}, 'clicks', {role: 'tooltip'}]);
      expect(actual.dataTable[1]).toEqual([compareFromDate, 0, '0 (Feb 2018)', 2, '2 (Jan 2018)']);
      expect(actual.dataTable[2]).toEqual([compareToDate, 2, '2 (Feb 2018)', 5, '5 (Jan 2018)']);
  });

});

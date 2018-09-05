import { TestBed, inject } from '@angular/core/testing';
import { GoogleChartsService, MomentService, LocalizationService } from "../../../../app";
import { PercentPipe } from '@angular/common';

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

  it('Method getTableOptions SHOULD return corect table options WHEN given period comparison is false', () => {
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

  it('Method getTableOptions SHOULD return corect table options WHEN given period comparison is true', () => {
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
  
  it('Method getComparisonChartOptions SHOULD return correct comparision chart options WHEN called', () => {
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

  it('Method getBarChartOptions SHOULD return correct bar chart options WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];
      
      // when
      let actual = underTest.getBarChartOptions(report, 'date', 'conversions', false, 2);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual['chartType']).toBe('BarChart');
      expect(actual['dataTable'][0]).toEqual(['date', 'conversions']);
      expect(actual['dataTable'][1]).toEqual([toDate, 2]);
      expect(actual['dataTable'][2]).toEqual([fromDate, 0]);
  });
  
  it('Method jsonArrayToDataTable SHOULD return correct array WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];
      
      // when
      let actual = underTest.jsonArrayToDataTable(report, columnNames);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual.length).toBe(2);
      expect(actual[0]).toEqual([fromDate, 3, 0]);
      expect(actual[1]).toEqual([toDate, 1, 2]);
  })

  it('Method jsonArraysToDataTableForComparisonChart SHOULD return correct comparision chart options WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];
      let compareFromDate = new Date('2018-01-01 00:00:00');
      let compareToDate = new Date('2018-01-02 00:00:00');
      let comparisonReport = [ new TestReport(compareFromDate, 2, 4),
                               new TestReport(compareToDate, 5, 1) ];
      
      // when
      let actual = underTest.jsonArraysToDataTableForComparisonChart(report, comparisonReport,
              'date', 'MMM YYYY', 'conversions', 'clicks', false, false);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual.length).toBe(2);
      expect(actual[0]).toEqual([compareFromDate, 0, '0 (Feb 2018)', 2, '2 (Jan 2018)']);
      expect(actual[1]).toEqual([compareToDate, 2, '2 (Feb 2018)', 5, '5 (Jan 2018)']);
  });
  
  it('Method jsonArraysToDataTableForChart SHOULD return correct data table WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let report = [ new TestReport(fromDate, 3, 0), new TestReport(toDate, 1, 2) ];
      
      // when
      let actual = underTest.jsonArraysToDataTableForChart(
              report, 'date', 'MMM YYYY', 'conversions', false);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual.length).toBe(2);
      expect(actual[0]).toEqual([fromDate, 0]);
      expect(actual[1]).toEqual([toDate, 2]);
  });

  it('Method formatToPercentageForTable SHOULD set correct data WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let data = [ [1, 3, 0], [0.5, 1, 4] ];
      
      // when
      underTest.formatToPercentageForTable(data, [0, 1]);
      
      // then
      expect(data[0]).toEqual([{v: 1, f: '100.00%'}, {v: 0, f: '--'}, 0]);
      expect(data[1]).toEqual([{v: 0.5, f: '50.00%'}, {v: 1, f: '100.00%'}, 4]);
  });

  it('Method formatToStringForTable SHOULD set correct data WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let data = [ [1, 3, 0], [2, 1, 4] ];
      
      // when
      underTest.formatToStringForTable(data, [0, 1]);
      
      // then
      expect(data[0]).toEqual(['1', '3', 0]);
      expect(data[1]).toEqual(['2', '1', 4]);
  });
  
  it('Method formatToPercentageForChart SHOULD set correct data WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let data = [ [2, 3, 0], [3, 1, 4] ];
      
      // when
      underTest.formatToPercentageForChart(data, [0, 1]);
      
      // then
      expect(data[0]).toEqual([1, 1, 0]);
      expect(data[1]).toEqual([1, 1, 4]);
  })

  it('Method formatToDate SHOULD set correct data WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let compareFromDate = new Date('2018-03-01 00:00:00');
      let compareToDate = new Date('2018-03-02 00:00:00');
      let data = [ [fromDate, compareFromDate, 0], [toDate, compareToDate, 4] ];
      
      // when
      underTest.formatToDate(data, [0, 1]);
      
      // then
      expect(data[0]).toEqual([fromDate, compareFromDate, 0]);
      expect(data[1]).toEqual([toDate, compareToDate, 4]);
  })

  it('Method formatToMonth SHOULD set correct data WHEN called', () => {
      // given
      let fromDate = new Date('2018-02-01 00:00:00');
      let toDate = new Date('2018-02-02 00:00:00');
      let compareFromDate = new Date('2018-03-01 00:00:00');
      let compareToDate = new Date('2018-03-02 00:00:00');
      let data = [ ['2018-02-01 00:00:00', '2018-02-02 00:00:00', 0],
                   ['2018-03-01 00:00:00', '2018-03-02 00:00:00', 4] ];
      
      // when
      underTest.formatToMonth(data, [0, 1]);
      
      // then
      expect(data[0]).toEqual([{v: fromDate, f: 'Feb 2018'}, {v: toDate, f: 'Feb 2018'}, 0]);
      expect(data[1]).toEqual([{v: compareFromDate, f: 'Mar 2018'}, {v: compareToDate, f: 'Mar 2018'}, 4]);
  })

  it('Method sortDataDescending SHOULD return correct data WHEN called', () => {
      // given
      let data = [[3, 1, 2], [5, 0, 4]];

      // when
      underTest.sortDataDescending(data, 2);

      // then
      expect(data).toEqual([[5, 0, 4], [3, 1, 2]]);
  });
});

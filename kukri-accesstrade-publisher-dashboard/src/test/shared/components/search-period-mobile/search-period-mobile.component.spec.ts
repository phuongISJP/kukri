import { inject, TestBed } from '@angular/core/testing';

import * as moment from 'moment';

import {
  DateRangePickerService,
  MomentService,
  SearchPeriodMobileComponent,
} from '../../../../app';

class MockDateRangePickerService {
  generateOptions(startDate: string, endDate: string, alwaysShowCalendars: boolean = true, showCustomRangeLabel: boolean = true): any {
    return null;
  }

  generateOptionsForReportSearch(startDate: string, endDate: string, parentElement?: string): any {
    return null;
  }
}

class MockMomentService {
  formatDate(momentDate: any, dateFormat: string = 'YYYY-MM-DD'): string {
    return null;
  }
}

describe('SearchPeriodMobileComponent Test', () => {
  let underTest: SearchPeriodMobileComponent;
  const mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService: MockMomentService = new MockMomentService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: DateRangePickerService, useValue: mockDateRangePickerService },
        { provide: MomentService, useValue: mockMomentService },
      ]
    });
  });
  beforeEach(
    inject([ DateRangePickerService, MomentService ], (
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
      ) => {
        underTest = new SearchPeriodMobileComponent(dateRangePickerService, momentService);
      },
    ));

  it('Method buildDateRangePicker SHOULD call generateOptionsForReportSearch and set correct data for dateRangePicker WHEN called', () => {
    // given
    const fromDate = '2024-12-01';
    const toDate = '2024-12-31';
    const expected = {};
    spyOn(mockDateRangePickerService, 'generateOptionsForReportSearch').and.returnValue(expected);

    // when
    underTest.buildDateRangePicker(fromDate, toDate);

    // then
    expect(mockDateRangePickerService.generateOptionsForReportSearch).toHaveBeenCalledWith(fromDate, toDate);
    expect(underTest.dateRangePicker).toBe(expected);
  });

  it('Method onDateRangeSelected SHOULD emit correct data WHEN called', () => {
    // given
    const momentRange = {
      start: moment('2024-12-01'),
      end: moment('2024-12-01'),
    };
    const expected = {
      fromDate: '2024-12-01',
      toDate: '2024-12-01',
    };
    spyOn(mockMomentService, 'formatDate').and.returnValue('2024-12-01');
    spyOn(underTest.changePeriod, 'emit');

    // when
    underTest.onDateRangeSelected(momentRange);

    // then
    expect(underTest.changePeriod.emit).toHaveBeenCalledWith(expected);
  });

  it( 'Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is true', () => {
    // given
    underTest.pickerRangeSwitch = true;
    underTest.dateRangePicker = [];
    underTest.dateRangePicker.range = 'Nov 2018 - Dec 2018';
    const expected: string = 'Nov 2018 ~ Dec 2018  ';

    // when
    underTest.refreshPickerRangeValue();

    // then
    expect( underTest.dateRangePicker.range ).toBe( expected );
    expect( underTest.pickerRangeSwitch ).toBeFalsy();
  } );

  it( 'Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is false', () => {
    // given
    underTest.pickerRangeSwitch = false;
    underTest.dateRangePicker = [];
    underTest.dateRangePicker.range = 'Nov 2018 ~ Dec 2018';
    const expected: string = 'Nov 2018 ~ Dec 2018 ';

    // when
    underTest.refreshPickerRangeValue();

    // then
    expect( underTest.dateRangePicker.range ).toBe( expected );
    expect( underTest.pickerRangeSwitch ).toBeTruthy();
  } );
});

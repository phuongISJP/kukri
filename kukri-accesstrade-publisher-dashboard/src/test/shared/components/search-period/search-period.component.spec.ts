import { inject, TestBed } from '@angular/core/testing';

import {
  DateRangePickerService,
  MomentService, SearchPeriodComponent,
} from '../../../../app';

class MockDateRangePickerService {
}

class MockMomentService {
}

describe('SearchPeriodComponent Test', () => {
  let underTest: SearchPeriodComponent;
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
        underTest = new SearchPeriodComponent(dateRangePickerService, momentService);
      },
    ));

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

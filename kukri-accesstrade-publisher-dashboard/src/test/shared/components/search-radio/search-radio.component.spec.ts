import { inject, TestBed } from '@angular/core/testing';

import {
  DateRangePickerService, LocalizationService,
  MomentService, SearchPeriodComponent, SearchRadioComponent,
} from '../../../../app';

class MockDateRangePickerService {
}

class MockMomentService {
}

class MockLocalizationService {
}

describe('SearchRadioComponent Test', () => {
  let underTest: SearchRadioComponent;
  const mockLocalizationService: MockLocalizationService = new MockLocalizationService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LocalizationService, useValue: mockLocalizationService },
      ]
    });
  });
  beforeEach(
    inject([ LocalizationService ], (localizationService: LocalizationService) => {
        underTest = new SearchRadioComponent(localizationService);
      },
    ));

  it('Method search SHOULD update correct searchedItemGroups WHEN keyword is empty', () => {
    // given
    underTest.keyword = '';
    underTest.originalItemGroups = [
      { name: 'name1', value: '1', checked: false, items: null },
      { name: 'name2', value: '2', checked: false, items: null },
    ];

    // when
    underTest.search();

    // then
    expect(underTest.searchedItemGroups.length).toBe(2);
    expect(underTest.searchedItemGroups[0].name).toBe('name1');
    expect(underTest.searchedItemGroups[1].name).toBe('name2');
  });

  it('Method search SHOULD update correct searchedItemGroups WHEN keyword is not empty', () => {
    // given
    underTest.keyword = '2';
    underTest.originalItemGroups = [
      { name: 'name1', value: '1', checked: false, items: null },
      { name: 'name2', value: '2', checked: false, items: null },
    ];

    // when
    underTest.search();

    // then
    expect(underTest.searchedItemGroups.length).toBe(1);
    expect(underTest.searchedItemGroups[0].name).toBe('name2');
  });
});

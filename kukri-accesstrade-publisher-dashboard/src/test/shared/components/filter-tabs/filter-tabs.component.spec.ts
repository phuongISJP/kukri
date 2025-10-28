import { inject, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FilterTabsComponent, FilterTab } from '../../../../app/shared/components/filter-tabs/filter-tabs.component';

class MockElementRef {
  nativeElement = {
    offsetLeft: 100,
    scrollLeft: 0,
    style: {
      cursor: 'grab'
    },
    addEventListener: jasmine.createSpy('addEventListener'),
    removeEventListener: jasmine.createSpy('removeEventListener')
  };
}

describe('FilterTabsComponent Test', () => {
  let underTest: FilterTabsComponent;
  const mockElementRef = new MockElementRef();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: []
    });
  });

  beforeEach(inject([], () => {
    const mockOverlay = jasmine.createSpyObj('Overlay', ['position', 'create', 'scrollStrategies']);
    const mockViewContainerRef = jasmine.createSpyObj('ViewContainerRef', ['createComponent']);
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.events = of();

    underTest = new FilterTabsComponent(mockOverlay, mockViewContainerRef, mockRouter);
    underTest.filterTabsSection = mockElementRef as any;
  }));

  afterEach(() => {
    if (underTest) {
      underTest.filterTabs = [];
      underTest.enableDragScroll = true;
      underTest.showSelectedCount = true;
      underTest.showClearButton = true;
      underTest.showSaveButton = true;
      underTest.clearButtonText = 'Clear';
      underTest.saveButtonText = 'Save Filters';
      underTest.sessionStorageKey = 'selectedFilterTabs';
    }
    
    try {
      sessionStorage.clear();
    } catch (e) {
    }
    
    mockElementRef.nativeElement.addEventListener.calls.reset();
    mockElementRef.nativeElement.removeEventListener.calls.reset();
    // Avoid manipulating Jasmine clock here; it interferes with Zone.js async tests
    
    jasmine.getEnv().currentSpec = null;
  });

  it('SHOULD create component WHEN instantiated', () => {
    // then
    expect(underTest).toBeTruthy();
  });

  it('SHOULD have default input values WHEN component is initialized', () => {
    // then
    expect(underTest.filterTabs).toEqual([]);
    expect(underTest.enableDragScroll).toBe(true);
    expect(underTest.showSelectedCount).toBe(true);
    expect(underTest.showClearButton).toBe(true);
    expect(underTest.showSaveButton).toBe(true);
    expect(underTest.clearButtonText).toBe('Clear');
    expect(underTest.saveButtonText).toBe('Save Filters');
  });

  it('Method selectedFiltersCount SHOULD return 0 WHEN no filters are selected', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: false },
      { name: 'Tab 2', key: 'tab2', selected: false }
    ];

    // when
    const result = underTest.selectedFiltersCount;

    // then
    expect(result).toBe(0);
  });

  it('Method selectedFiltersCount SHOULD return correct count WHEN some filters are selected', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: false },
      { name: 'Tab 3', key: 'tab3', selected: true }
    ];

    // when
    const result = underTest.selectedFiltersCount;

    // then
    expect(result).toBe(2);
  });

  it('Method onFilterTabClick SHOULD toggle filter tab selection and emit event WHEN called', () => {
    // given
    const filterTab: FilterTab = { name: 'Tab 1', key: 'tab1', selected: false };
    spyOn(underTest.filterTabClick, 'emit');

    // when
    underTest.onFilterTabClick(filterTab);

    // then
    expect(filterTab.selected).toBe(true);
    expect(underTest.filterTabClick.emit).toHaveBeenCalledWith(filterTab);
  });

  it('Method onFilterTabClick SHOULD toggle from selected to unselected WHEN filter tab is already selected', () => {
    // given
    const filterTab: FilterTab = { name: 'Tab 1', key: 'tab1', selected: true };
    spyOn(underTest.filterTabClick, 'emit');

    // when
    underTest.onFilterTabClick(filterTab);

    // then
    expect(filterTab.selected).toBe(false);
    expect(underTest.filterTabClick.emit).toHaveBeenCalledWith(filterTab);
  });

  it('Method onClearFilters SHOULD clear all filter selections and emit event WHEN called', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true },
      { name: 'Tab 3', key: 'tab3', selected: false }
    ];
    spyOn(underTest.clearFilters, 'emit');

    // when
    underTest.onClearFilters();

    // then
    expect(underTest.filterTabs[0].selected).toBe(false);
    expect(underTest.filterTabs[1].selected).toBe(false);
    expect(underTest.filterTabs[2].selected).toBe(false);
    expect(underTest.clearFilters.emit).toHaveBeenCalled();
  });

  it('Method onSaveFilters SHOULD emit only selected filters WHEN called', () => {
    // given
    const selectedTab1: FilterTab = { name: 'Tab 1', key: 'tab1', selected: true };
    const unselectedTab: FilterTab = { name: 'Tab 2', key: 'tab2', selected: false };
    const selectedTab3: FilterTab = { name: 'Tab 3', key: 'tab3', selected: true };

    underTest.filterTabs = [selectedTab1, unselectedTab, selectedTab3];
    spyOn(underTest.saveFilters, 'emit');

    // when
    underTest.onSaveFilters();

    // then
    expect(underTest.saveFilters.emit).toHaveBeenCalledWith([selectedTab1, selectedTab3]);
  });

  it('Method onSaveFilters SHOULD emit empty array WHEN no filters are selected', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: false },
      { name: 'Tab 2', key: 'tab2', selected: false }
    ];
    spyOn(underTest.saveFilters, 'emit');

    // when
    underTest.onSaveFilters();

    // then
    expect(underTest.saveFilters.emit).toHaveBeenCalledWith([]);
  });

  it('Method ngAfterViewInit SHOULD setup drag scrolling WHEN enableDragScroll is true', () => {
    // given
    underTest.enableDragScroll = true;
    spyOn(underTest as any, 'setupDragScrolling');

    // when
    underTest.ngAfterViewInit();

    // then
    expect((underTest as any).setupDragScrolling).toHaveBeenCalled();
  });

  it('Method ngAfterViewInit SHOULD not setup drag scrolling WHEN enableDragScroll is false', () => {
    // given
    underTest.enableDragScroll = false;
    spyOn(underTest as any, 'setupDragScrolling');

    // when
    underTest.ngAfterViewInit();

    // then
    expect((underTest as any).setupDragScrolling).not.toHaveBeenCalled();
  });

  it('Method ngOnDestroy SHOULD remove event listeners WHEN enableDragScroll is true and filterTabsSection exists', () => {
    // given
    underTest.enableDragScroll = true;

    // when
    underTest.ngOnDestroy();

    // then
    expect(mockElementRef.nativeElement.removeEventListener).toHaveBeenCalledTimes(7);
  });

  it('Method ngOnDestroy SHOULD not remove event listeners WHEN enableDragScroll is false', () => {
    // given
    underTest.enableDragScroll = false;
    mockElementRef.nativeElement.removeEventListener.calls.reset();

    // when
    underTest.ngOnDestroy();

    // then
    expect(mockElementRef.nativeElement.removeEventListener).not.toHaveBeenCalled();
  });

  it('Method setupDragScrolling SHOULD add event listeners WHEN filterTabsSection exists', () => {
    // given

    // when
    (underTest as any).setupDragScrolling();

    // then
    expect(mockElementRef.nativeElement.addEventListener).toHaveBeenCalledTimes(7);
  });

  it('Method onMouseDown SHOULD set dragging state and cursor WHEN called', () => {
    // given
    (underTest as any).isDragging = false;
    (underTest as any).startX = 0;
    (underTest as any).scrollLeft = 0;
    const mockEvent = { pageX: 200 } as MouseEvent;

    // when
    (underTest as any).onMouseDown(mockEvent);

    // then
    expect((underTest as any).isDragging).toBe(true);
    expect((underTest as any).startX).toBe(100); 
    expect((underTest as any).scrollLeft).toBe(0);
    expect(mockElementRef.nativeElement.style.cursor).toBe('grabbing');
  });

  it('Method onMouseLeave SHOULD reset dragging state and cursor WHEN called', () => {
    // given
    (underTest as any).isDragging = true;

    // when
    (underTest as any).onMouseLeave();

    // then
    expect((underTest as any).isDragging).toBe(false);
    expect(mockElementRef.nativeElement.style.cursor).toBe('grab');
  });

  it('Method onMouseUp SHOULD reset dragging state and cursor WHEN called', () => {
    // given
    (underTest as any).isDragging = true;

    // when
    (underTest as any).onMouseUp();

    // then
    expect((underTest as any).isDragging).toBe(false);
    expect(mockElementRef.nativeElement.style.cursor).toBe('grab');
  });

  it('Method onMouseMove SHOULD update scroll position WHEN dragging', () => {
    // given
    (underTest as any).isDragging = true;
    (underTest as any).startX = 100;
    (underTest as any).scrollLeft = 50;
    const mockEvent = {
      pageX: 150,
      preventDefault: jasmine.createSpy('preventDefault')
    } as any;

    // when
    (underTest as any).onMouseMove(mockEvent);

    // then
    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockElementRef.nativeElement.scrollLeft).toBe(150);
  });

  it('Method onMouseMove SHOULD not update scroll position WHEN not dragging', () => {
    // given
    (underTest as any).isDragging = false;
    const initialScrollLeft = mockElementRef.nativeElement.scrollLeft;
    const mockEvent = {
      pageX: 150,
      preventDefault: jasmine.createSpy('preventDefault')
    } as any;

    // when
    (underTest as any).onMouseMove(mockEvent);

    // then
    expect(mockEvent.preventDefault).not.toHaveBeenCalled();
    expect(mockElementRef.nativeElement.scrollLeft).toBe(initialScrollLeft);
  });

  it('Method onTouchStart SHOULD set dragging state WHEN called', () => {
    // given
    const mockEvent = {
      touches: [{ pageX: 200 }]
    } as unknown as TouchEvent;

    // when
    (underTest as any).onTouchStart(mockEvent);

    // then
    expect((underTest as any).isDragging).toBe(true);
    expect((underTest as any).startX).toBe(100); 
    expect((underTest as any).scrollLeft).toBe(mockElementRef.nativeElement.scrollLeft);
  });

  it('Method onTouchEnd SHOULD reset dragging state WHEN called', () => {
    // given
    (underTest as any).isDragging = true;

    // when
    (underTest as any).onTouchEnd();

    // then
    expect((underTest as any).isDragging).toBe(false);
  });

  it('Method onTouchMove SHOULD update scroll position WHEN dragging', () => {
    // given
    (underTest as any).isDragging = true;
    (underTest as any).startX = 100;
    (underTest as any).scrollLeft = 50;
    const mockEvent = {
      touches: [{ pageX: 150 }],
      preventDefault: jasmine.createSpy('preventDefault')
    } as any;

    // when
    (underTest as any).onTouchMove(mockEvent);

    // then
    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockElementRef.nativeElement.scrollLeft).toBe(150); 
  });

  it('Method onTouchMove SHOULD not update scroll position WHEN not dragging', () => {
    // given
    (underTest as any).isDragging = false;
    const initialScrollLeft = mockElementRef.nativeElement.scrollLeft;
    const mockEvent = {
      touches: [{ pageX: 150 }],
      preventDefault: jasmine.createSpy('preventDefault')
    } as any;

    // when
    (underTest as any).onTouchMove(mockEvent);

    // then
    expect(mockEvent.preventDefault).not.toHaveBeenCalled();
    expect(mockElementRef.nativeElement.scrollLeft).toBe(initialScrollLeft);
  });

  it('Method restoreSelectionFromFieldNames SHOULD restore selection state based on field names WHEN called', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: false },
      { name: 'City', key: 'city', selected: true },
      { name: 'Country', key: 'country', selected: false },
      { name: 'Device', key: 'device', selected: true }
    ];
    const fieldNames = ['browser', 'country'];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);  
    expect(underTest.filterTabs[1].selected).toBe(false); 
    expect(underTest.filterTabs[2].selected).toBe(true); 
    expect(underTest.filterTabs[3].selected).toBe(false); 
  });

  it('Method restoreSelectionFromFieldNames SHOULD unselect all tabs WHEN called with empty array', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: true },
      { name: 'City', key: 'city', selected: true },
      { name: 'Country', key: 'country', selected: true }
    ];
    const fieldNames: string[] = [];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(false);
    expect(underTest.filterTabs[1].selected).toBe(false);
    expect(underTest.filterTabs[2].selected).toBe(false);
  });

  it('Method restoreSelectionFromFieldNames SHOULD handle field names not in filter tabs WHEN called', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: false },
      { name: 'City', key: 'city', selected: false }
    ];
    const fieldNames = ['browser', 'nonexistent', 'city'];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(true); 
    expect(underTest.filterTabs[1].selected).toBe(true); 
    
  });

  it('SHOULD have default sessionStorageKey WHEN component is initialized', () => {
    // then
    expect(underTest.sessionStorageKey).toBe('selectedFilterTabs');
  });

  it('Method ngOnInit SHOULD call loadSelectedTabsFromSessionStorage WHEN called', () => {
    // given
    underTest.filterTabs = [{ name: 'Tab 1', key: 'tab1', selected: false }];
    spyOn(underTest as any, 'restoreSelectionFromSessionStorage').and.stub();

    // when
    underTest.ngOnInit();

    // then
    expect((underTest as any).restoreSelectionFromSessionStorage).toHaveBeenCalled();
  });

  it('Method onFilterTabClick SHOULD call saveSelectedTabsToSessionStorage WHEN called', () => {
    // given
    const filterTab: FilterTab = { name: 'Tab 1', key: 'tab1', selected: false };
    spyOn(underTest as any, 'saveSelectedTabsToSessionStorage').and.stub();
    spyOn(underTest.filterTabClick, 'emit').and.stub();

    // when
    underTest.onFilterTabClick(filterTab);

    // then
    expect((underTest as any).saveSelectedTabsToSessionStorage).toHaveBeenCalled();
    expect(underTest.filterTabClick.emit).toHaveBeenCalledWith(filterTab);
  });

  it('Method onClearFilters SHOULD call saveSelectedTabsToSessionStorage WHEN called', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    spyOn(underTest as any, 'saveSelectedTabsToSessionStorage').and.stub();
    spyOn(underTest.clearFilters, 'emit').and.stub();

    // when
    underTest.onClearFilters();

    // then
    expect((underTest as any).saveSelectedTabsToSessionStorage).toHaveBeenCalled();
    expect(underTest.clearFilters.emit).toHaveBeenCalled();
  });

  it('Method saveSelectedTabsToSessionStorage SHOULD save selected field names to sessionStorage WHEN called', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: false },
      { name: 'Tab 3', key: 'tab3', selected: true }
    ];
    underTest.sessionStorageKey = 'test-key';
    spyOn(sessionStorage, 'setItem').and.stub();

    // when
    (underTest as any).saveSelectedTabsToSessionStorage();

    // then
    expect(sessionStorage.setItem).toHaveBeenCalledWith(
      'test-key',
      JSON.stringify(['tab1', 'tab3'])
    );
  });

  it('Method saveSelectedTabsToSessionStorage SHOULD handle sessionStorage errors gracefully WHEN sessionStorage fails', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true }
    ];
    spyOn(sessionStorage, 'setItem').and.throwError('Storage error');
    spyOn(console, 'warn').and.stub();

    // when
    (underTest as any).saveSelectedTabsToSessionStorage();

    // then
    expect(console.warn).toHaveBeenCalledWith('Failed to save filter tabs to sessionStorage:', jasmine.any(Error));
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD load and restore selection from sessionStorage WHEN valid data exists', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: false },
      { name: 'Tab 2', key: 'tab2', selected: false },
      { name: 'Tab 3', key: 'tab3', selected: false }
    ];
    underTest.sessionStorageKey = 'test-key';
    const fieldNames = ['tab1', 'tab3'];
    spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(fieldNames));

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(false);
    expect(underTest.filterTabs[2].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle empty sessionStorage gracefully WHEN no data exists', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    spyOn(sessionStorage, 'getItem').and.returnValue(null);

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle empty string sessionStorage gracefully WHEN sessionStorage contains empty string', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    spyOn(sessionStorage, 'getItem').and.returnValue('');

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle invalid JSON gracefully WHEN sessionStorage contains invalid data', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    underTest.sessionStorageKey = 'test-key';
    spyOn(sessionStorage, 'getItem').and.returnValue('invalid json');
    spyOn(sessionStorage, 'removeItem').and.stub();
    spyOn(console, 'warn').and.stub();

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(sessionStorage.removeItem).toHaveBeenCalledWith('test-key');
    expect(console.warn).toHaveBeenCalledWith('Failed to restore filter tabs selection:', jasmine.any(Error));
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle non-array data gracefully WHEN sessionStorage contains non-array data', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    spyOn(sessionStorage, 'getItem').and.returnValue('"not an array"');

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle non-string field names gracefully WHEN sessionStorage contains non-string elements', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    const invalidFieldNames = [123, 'tab1', null];
    spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(invalidFieldNames));

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle whitespace-only sessionStorage gracefully WHEN sessionStorage contains only whitespace', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    spyOn(sessionStorage, 'getItem').and.returnValue('   ');

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method saveSelectedTabsToSessionStorage SHOULD save empty array WHEN no tabs are selected', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: false },
      { name: 'Tab 2', key: 'tab2', selected: false }
    ];
    underTest.sessionStorageKey = 'test-key';
    spyOn(sessionStorage, 'setItem').and.stub();

    // when
    (underTest as any).saveSelectedTabsToSessionStorage();

    // then
    expect(sessionStorage.setItem).toHaveBeenCalledWith(
      'test-key',
      JSON.stringify([])
    );
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle sessionStorage errors gracefully WHEN sessionStorage throws error', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    spyOn(sessionStorage, 'getItem').and.throwError('Storage error');
    spyOn(console, 'warn').and.stub();

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(console.warn).toHaveBeenCalledWith('Failed to restore filter tabs selection:', jasmine.any(Error));
    expect(underTest.filterTabs[0].selected).toBe(true);
    expect(underTest.filterTabs[1].selected).toBe(true);
  });

  it('Method loadSelectedTabsFromSessionStorage SHOULD handle empty array in sessionStorage WHEN sessionStorage contains empty array', () => {
    // given
    underTest.filterTabs = [
      { name: 'Tab 1', key: 'tab1', selected: true },
      { name: 'Tab 2', key: 'tab2', selected: true }
    ];
    const emptyArray: string[] = [];
    spyOn(sessionStorage, 'getItem').and.returnValue(JSON.stringify(emptyArray));

    // when
    (underTest as any).restoreSelectionFromSessionStorage();

    // then
    expect(underTest.filterTabs[0].selected).toBe(false);
    expect(underTest.filterTabs[1].selected).toBe(false);
  });

  it('Method restoreSelectionFromFieldNames SHOULD be called from parent component WHEN parent calls it', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: false },
      { name: 'City', key: 'city', selected: true },
      { name: 'Country', key: 'country', selected: false }
    ];
    const fieldNames = ['browser', 'country'];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);  // browser
    expect(underTest.filterTabs[1].selected).toBe(false); // city
    expect(underTest.filterTabs[2].selected).toBe(true); // country
  });

  it('Method restoreSelectionFromFieldNames SHOULD handle empty field names array WHEN called with empty array', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: true },
      { name: 'City', key: 'city', selected: true }
    ];
    const fieldNames: string[] = [];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(false);
    expect(underTest.filterTabs[1].selected).toBe(false);
  });

  it('Method restoreSelectionFromFieldNames SHOULD handle field names not matching any tabs WHEN called with non-matching names', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: true },
      { name: 'City', key: 'city', selected: true }
    ];
    const fieldNames = ['nonexistent1', 'nonexistent2'];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(false);
    expect(underTest.filterTabs[1].selected).toBe(false);
  });

  it('Method restoreSelectionFromFieldNames SHOULD handle partial field names match WHEN called with mixed matching and non-matching names', () => {
    // given
    underTest.filterTabs = [
      { name: 'Browser', key: 'browser', selected: false },
      { name: 'City', key: 'city', selected: false },
      { name: 'Country', key: 'country', selected: false }
    ];
    const fieldNames = ['browser', 'nonexistent', 'country'];

    // when
    underTest.restoreSelectionFromFieldNames(fieldNames);

    // then
    expect(underTest.filterTabs[0].selected).toBe(true);  // browser
    expect(underTest.filterTabs[1].selected).toBe(false);   // city
    expect(underTest.filterTabs[2].selected).toBe(true);   // country
  });
});

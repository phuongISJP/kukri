import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimpleChanges } from '@angular/core';
import { CustomPaginationComponent } from '../../../../app';

describe('CustomPaginationComponent', () => {
  let component: CustomPaginationComponent;
  let fixture: ComponentFixture<CustomPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomPaginationComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomPaginationComponent);
    component = fixture.componentInstance;
  });

  it('SHOULD create WHEN instantiated', () => {
    // then
    expect(component).toBeTruthy();
  });

  it('SHOULD have default values WHEN component is initialized', () => {
    // then
    expect(component.currentPage).toBe(1);
    expect(component.totalItems).toBe(0);
    expect(component.pageSize).toBe(10);
    expect(component.pageSizeOptions).toEqual([10, 25, 50, 100]);
    expect(component.showPageSizeSelector).toBe(true);
    expect(component.maxVisiblePages).toBe(5);
    expect(component.itemLabel).toBe('items');
  });

  it('Method ngOnChanges SHOULD adjust current page WHEN totalItems changes and current page exceeds total pages', () => {
    // given
    component.currentPage = 5;
    component.totalItems = 100;
    component.pageSize = 10;
    spyOn(component.pageChange, 'emit');

    const changes: SimpleChanges = {
      totalItems: {
        currentValue: 20,
        previousValue: 100,
        firstChange: false,
        isFirstChange: () => false
      }
    };

    // when
    component.totalItems = 20;
    component.ngOnChanges(changes);

    // then
    expect(component.currentPage).toBe(2);
    expect(component.pageChange.emit).toHaveBeenCalledWith(2);
  });

  it('Method ngOnChanges SHOULD adjust current page WHEN pageSize changes and current page exceeds total pages', () => {
    // given
    component.currentPage = 3;
    component.totalItems = 50;
    component.pageSize = 10;
    spyOn(component.pageChange, 'emit');

    const changes: SimpleChanges = {
      pageSize: {
        currentValue: 25,
        previousValue: 10,
        firstChange: false,
        isFirstChange: () => false
      }
    };

    // when
    component.pageSize = 25;
    component.ngOnChanges(changes);

    // then
    expect(component.currentPage).toBe(2);
    expect(component.pageChange.emit).toHaveBeenCalledWith(2);
  });

  it('Method ngOnChanges SHOULD not change current page WHEN it is within valid range', () => {
    // given
    component.currentPage = 2;
    component.totalItems = 100;
    component.pageSize = 10;
    spyOn(component.pageChange, 'emit');

    const changes: SimpleChanges = {
      totalItems: {
        currentValue: 100,
        previousValue: 50,
        firstChange: false,
        isFirstChange: () => false
      }
    };

    // when
    component.ngOnChanges(changes);

    // then
    expect(component.currentPage).toBe(2);
    expect(component.pageChange.emit).not.toHaveBeenCalled();
  });

  it('Method getTotalPages SHOULD calculate total pages correctly WHEN called', () => {
    // given & when & then
    component.totalItems = 100;
    component.pageSize = 10;
    expect(component.getTotalPages()).toBe(10);

    component.totalItems = 95;
    component.pageSize = 10;
    expect(component.getTotalPages()).toBe(10);

    component.totalItems = 91;
    component.pageSize = 10;
    expect(component.getTotalPages()).toBe(10);

    component.totalItems = 90;
    component.pageSize = 10;
    expect(component.getTotalPages()).toBe(9);
  });

  it('Method getTotalPages SHOULD return 0 WHEN totalItems is 0', () => {
    // given
    component.totalItems = 0;
    component.pageSize = 10;

    // when & then
    expect(component.getTotalPages()).toBe(0);
  });

  it('Method getFromIndex SHOULD return 0 WHEN totalItems is 0', () => {
    // given
    component.totalItems = 0;

    // when & then
    expect(component.getFromIndex()).toBe(0);
  });

  it('Method getFromIndex SHOULD calculate from index correctly WHEN called', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;

    // when & then
    component.currentPage = 1;
    expect(component.getFromIndex()).toBe(1);

    component.currentPage = 2;
    expect(component.getFromIndex()).toBe(11);

    component.currentPage = 5;
    expect(component.getFromIndex()).toBe(41);
  });

  it('Method getToIndex SHOULD calculate to index correctly WHEN not exceeding total items', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;

    // when & then
    expect(component.getToIndex()).toBe(50);
  });

  it('Method getToIndex SHOULD not exceed total items WHEN called', () => {
    // given
    component.totalItems = 95;
    component.pageSize = 10;
    component.currentPage = 10;

    // when & then
    expect(component.getToIndex()).toBe(95);
  });

  it('Method onPageSizeChange SHOULD update page size and reset to first page AND emit only pageSizeChange to avoid duplicate calls', () => {
    // given
    component.currentPage = 5;
    spyOn(component.pageSizeChange, 'emit');
    spyOn(component.pageChange, 'emit');

    // when
    component.onPageSizeChange(25);

    // then
    expect(component.pageSize).toBe(25);
    expect(component.currentPage).toBe(1);
    expect(component.pageSizeChange.emit).toHaveBeenCalledWith(25);
    expect(component.pageChange.emit).not.toHaveBeenCalled();
  });

  it('Method goToFirstPage SHOULD go to first page WHEN not already on first page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component, 'goToPage');

    // when
    component.goToFirstPage();

    // then
    expect(component.goToPage).toHaveBeenCalledWith(1);
  });

  it('Method goToFirstPage SHOULD not call goToPage WHEN already on first page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 1;
    spyOn(component, 'goToPage');

    // when
    component.goToFirstPage();

    // then
    expect(component.goToPage).not.toHaveBeenCalled();
  });

  it('Method goToPreviousPage SHOULD go to previous page WHEN not on first page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component, 'goToPage');

    // when
    component.goToPreviousPage();

    // then
    expect(component.goToPage).toHaveBeenCalledWith(4);
  });

  it('Method goToPreviousPage SHOULD not call goToPage WHEN on first page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 1;
    spyOn(component, 'goToPage');

    // when
    component.goToPreviousPage();

    // then
    expect(component.goToPage).not.toHaveBeenCalled();
  });

  it('Method goToNextPage SHOULD go to next page WHEN not on last page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component, 'goToPage');

    // when
    component.goToNextPage();

    // then
    expect(component.goToPage).toHaveBeenCalledWith(6);
  });

  it('Method goToNextPage SHOULD not call goToPage WHEN on last page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 10;
    spyOn(component, 'goToPage');

    // when
    component.goToNextPage();

    // then
    expect(component.goToPage).not.toHaveBeenCalled();
  });

  it('Method goToLastPage SHOULD go to last page WHEN not already on last page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component, 'goToPage');

    // when
    component.goToLastPage();

    // then
    expect(component.goToPage).toHaveBeenCalledWith(10);
  });

  it('Method goToLastPage SHOULD not call goToPage WHEN already on last page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 10;
    spyOn(component, 'goToPage');

    // when
    component.goToLastPage();

    // then
    expect(component.goToPage).not.toHaveBeenCalled();
  });

  it('Method goToPage SHOULD change page and emit event WHEN page is valid and different', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component.pageChange, 'emit');

    // when
    component.goToPage(7);

    // then
    expect(component.currentPage).toBe(7);
    expect(component.pageChange.emit).toHaveBeenCalledWith(7);
  });

  it('Method goToPage SHOULD not change page WHEN page is same as current', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component.pageChange, 'emit');

    // when
    component.goToPage(5);

    // then
    expect(component.currentPage).toBe(5);
    expect(component.pageChange.emit).not.toHaveBeenCalled();
  });

  it('Method goToPage SHOULD not change page WHEN page is less than 1', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component.pageChange, 'emit');

    // when
    component.goToPage(0);

    // then
    expect(component.currentPage).toBe(5);
    expect(component.pageChange.emit).not.toHaveBeenCalled();
  });

  it('Method goToPage SHOULD not change page WHEN page exceeds total pages', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;
    spyOn(component.pageChange, 'emit');

    // when
    component.goToPage(15);

    // then
    expect(component.currentPage).toBe(5);
    expect(component.pageChange.emit).not.toHaveBeenCalled();
  });

  it('Method getVisiblePages SHOULD return all pages WHEN total pages is less than or equal to maxVisiblePages', () => {
    // given
    component.totalItems = 30;
    component.pageSize = 10;
    component.maxVisiblePages = 5;

    // when & then
    expect(component.getVisiblePages()).toEqual([1, 2, 3]);
  });

  it('Method getVisiblePages SHOULD return correct visible pages WHEN current page is near beginning', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.maxVisiblePages = 5;
    component.currentPage = 2;

    // when & then
    expect(component.getVisiblePages()).toEqual([1, 2, 3, 4, 5]);
  });

  it('Method getVisiblePages SHOULD return correct visible pages WHEN current page is in middle', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.maxVisiblePages = 5;
    component.currentPage = 6;

    // when & then
    expect(component.getVisiblePages()).toEqual([4, 5, 6, 7, 8]);
  });

  it('Method getVisiblePages SHOULD return correct visible pages WHEN current page is near end', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.maxVisiblePages = 5;
    component.currentPage = 9;

    // when & then
    expect(component.getVisiblePages()).toEqual([6, 7, 8, 9, 10]);
  });

  it('Method isFirstPage SHOULD return true WHEN on first page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 1;

    // when & then
    expect(component.isFirstPage()).toBe(true);
  });

  it('Method isFirstPage SHOULD return false WHEN not on first page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;

    // when & then
    expect(component.isFirstPage()).toBe(false);
  });

  it('Method isLastPage SHOULD return true WHEN on last page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 10;

    // when & then
    expect(component.isLastPage()).toBe(true);
  });

  it('Method isLastPage SHOULD return false WHEN not on last page', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;
    component.currentPage = 5;

    // when & then
    expect(component.isLastPage()).toBe(false);
  });

  it('Method hasPages SHOULD return true WHEN there are multiple pages', () => {
    // given
    component.totalItems = 100;
    component.pageSize = 10;

    // when & then
    expect(component.hasPages()).toBe(true);
  });

  it('Method hasPages SHOULD return false WHEN there is only one page', () => {
    // given
    component.totalItems = 5;
    component.pageSize = 10;

    // when & then
    expect(component.hasPages()).toBe(false);
  });

  it('Method hasPages SHOULD return false WHEN there are no items', () => {
    // given
    component.totalItems = 0;
    component.pageSize = 10;

    // when & then
    expect(component.hasPages()).toBe(false);
  });
});

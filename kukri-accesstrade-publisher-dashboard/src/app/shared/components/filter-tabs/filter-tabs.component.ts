import { Component, Input, Output, EventEmitter, AfterViewInit, ElementRef, ViewChild, OnDestroy, OnInit } from '@angular/core';

export interface FilterTab {
  name: string;
  key: string;
  selected: boolean;
  disabled?: boolean;
}

@Component({
  selector: 'app-filter-tabs',
  templateUrl: './filter-tabs.component.html',
  styleUrls: ['./filter-tabs.component.scss']
})
export class FilterTabsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('filterTabsSection', { static: false }) filterTabsSection!: ElementRef;
  
  @Input() filterTabs: FilterTab[] = [];
  @Input() enableDragScroll: boolean = true;
  @Input() showSelectedCount: boolean = true;
  @Input() showClearButton: boolean = true;
  @Input() showSaveButton: boolean = true;
  @Input() clearButtonText: string = 'Clear';
  @Input() saveButtonText: string = 'Save Filters';
  @Input() sessionStorageKey: string = 'selectedFilterTabs';
  @Output() filterTabClick = new EventEmitter<FilterTab>();
  @Output() clearFilters = new EventEmitter<void>();
  @Output() saveFilters = new EventEmitter<FilterTab[]>();

  private isDragging = false;
  private startX = 0;
  private scrollLeft = 0;

  ngOnInit() {
    this.loadSelectedTabsFromSessionStorage();
  }

  ngAfterViewInit() {
    if (this.enableDragScroll) {
      this.setupDragScrolling();
    }
  }

  ngOnDestroy() {
    if (this.enableDragScroll && this.filterTabsSection) {
      const element = this.filterTabsSection.nativeElement;
      element.removeEventListener('mousedown', this.onMouseDown.bind(this));
      element.removeEventListener('mouseleave', this.onMouseLeave.bind(this));
      element.removeEventListener('mouseup', this.onMouseUp.bind(this));
      element.removeEventListener('mousemove', this.onMouseMove.bind(this));
      element.removeEventListener('touchstart', this.onTouchStart.bind(this));
      element.removeEventListener('touchend', this.onTouchEnd.bind(this));
      element.removeEventListener('touchmove', this.onTouchMove.bind(this));
    }
  }

  get selectedFiltersCount(): number {
    return this.filterTabs.filter(tab => tab.selected).length;
  }

  /**
   * Restore selection state from field names (called from parent component)
   * @param fieldNames Array of field names to select
   */
  restoreSelectionFromFieldNames(fieldNames: string[]): void {
    const validFieldNames = Array.isArray(fieldNames) ? fieldNames : [];
    
    this.filterTabs.forEach(tab => {
      tab.selected = validFieldNames.includes(tab.key);
    });
  }

  onFilterTabClick(filterTab: FilterTab): void {
    if (filterTab.disabled) {
      return;
    }

    filterTab.selected = !filterTab.selected;
    this.saveSelectedTabsToSessionStorage();
    this.filterTabClick.emit(filterTab);
  }

  onClearFilters(): void {
    this.filterTabs.forEach(tab => {
      if (!tab.disabled) {
        tab.selected = false;
      }
    });
    this.saveSelectedTabsToSessionStorage();
    this.clearFilters.emit();
  }

  onSaveFilters(): void {
    const selectedFilters = this.filterTabs.filter(tab => tab.selected);
    this.saveFilters.emit(selectedFilters);
  }

  private setupDragScrolling() {
    if (this.filterTabsSection) {
      const element = this.filterTabsSection.nativeElement;

      element.addEventListener('mousedown', this.onMouseDown.bind(this));
      element.addEventListener('mouseleave', this.onMouseLeave.bind(this));
      element.addEventListener('mouseup', this.onMouseUp.bind(this));
      element.addEventListener('mousemove', this.onMouseMove.bind(this));

      element.addEventListener('touchstart', this.onTouchStart.bind(this));
      element.addEventListener('touchend', this.onTouchEnd.bind(this));
      element.addEventListener('touchmove', this.onTouchMove.bind(this));
    }
  }

  private onMouseDown(e: MouseEvent) {
    this.isDragging = true;
    this.startX = e.pageX - this.filterTabsSection.nativeElement.offsetLeft;
    this.scrollLeft = this.filterTabsSection.nativeElement.scrollLeft;
    this.filterTabsSection.nativeElement.style.cursor = 'grabbing';
  }

  private onMouseLeave() {
    this.isDragging = false;
    this.filterTabsSection.nativeElement.style.cursor = 'grab';
  }

  private onMouseUp() {
    this.isDragging = false;
    this.filterTabsSection.nativeElement.style.cursor = 'grab';
  }

  private onMouseMove(e: MouseEvent) {
    if (!this.isDragging) return;
    e.preventDefault();
    const x = e.pageX - this.filterTabsSection.nativeElement.offsetLeft;
    const walk = (x - this.startX) * 2;
    this.filterTabsSection.nativeElement.scrollLeft = this.scrollLeft - walk;
  }

  private onTouchStart(e: TouchEvent) {
    this.isDragging = true;
    this.startX = e.touches[0].pageX - this.filterTabsSection.nativeElement.offsetLeft;
    this.scrollLeft = this.filterTabsSection.nativeElement.scrollLeft;
  }

  private onTouchEnd() {
    this.isDragging = false;
  }

  private onTouchMove(e: TouchEvent) {
    if (!this.isDragging) return;
    e.preventDefault();
    const x = e.touches[0].pageX - this.filterTabsSection.nativeElement.offsetLeft;
    const walk = (x - this.startX) * 2;
    this.filterTabsSection.nativeElement.scrollLeft = this.scrollLeft - walk;
  }

  /**
   * Save selected filter tabs to sessionStorage in simple array format
   */
  private saveSelectedTabsToSessionStorage(): void {
    try {
      const selectedFieldNames = this.filterTabs
        .filter(tab => tab.selected)
        .map(tab => tab.key);

      sessionStorage.setItem(this.sessionStorageKey, JSON.stringify(selectedFieldNames));
    } catch (error) {
      console.warn('Failed to save filter tabs to sessionStorage:', error);
    }
  }


  /**
   * Load selected filter tabs from sessionStorage and restore selection state
   */
  private loadSelectedTabsFromSessionStorage(): void {
    try {
      const savedFieldNames = sessionStorage.getItem(this.sessionStorageKey);
      if (savedFieldNames && savedFieldNames.trim() !== '') {
        const fieldNames: string[] = JSON.parse(savedFieldNames);

        if (Array.isArray(fieldNames) && fieldNames.every(name => typeof name === 'string')) {
          this.filterTabs.forEach(tab => {
            tab.selected = fieldNames.includes(tab.key);
          });
        }
      }
    } catch (error) {
      console.warn('Failed to load filter tabs from sessionStorage:', error);
      sessionStorage.removeItem(this.sessionStorageKey);
    }
  }
}

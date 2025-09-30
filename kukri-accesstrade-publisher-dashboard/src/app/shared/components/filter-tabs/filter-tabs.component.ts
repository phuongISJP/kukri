import { Component, Input, Output, EventEmitter, AfterViewInit, ElementRef, ViewChild, OnDestroy, OnInit } from '@angular/core';

export interface FilterTab {
  name: string;
  key: string;
  selected: boolean;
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

  onFilterTabClick(filterTab: FilterTab): void {
    filterTab.selected = !filterTab.selected;
    this.saveSelectedTabsToSessionStorage();
    this.filterTabClick.emit(filterTab);
  }

  onClearFilters(): void {
    this.filterTabs.forEach(tab => {
      tab.selected = false;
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
   * Save selected filter tabs to sessionStorage
   */
  private saveSelectedTabsToSessionStorage(): void {
    try {
      const selectedTabs = this.filterTabs
        .filter(tab => tab.selected)
        .map(tab => ({ name: tab.name, key: tab.key, selected: tab.selected }));

      sessionStorage.setItem(this.sessionStorageKey, JSON.stringify(selectedTabs));
    } catch (error) {
      console.warn('Failed to save filter tabs to sessionStorage:', error);
    }
  }

  /**
   * Load selected filter tabs from sessionStorage and restore selection state
   */
  private loadSelectedTabsFromSessionStorage(): void {
    try {
      const savedTabs = sessionStorage.getItem(this.sessionStorageKey);
      if (savedTabs && savedTabs.trim() !== '') {
        const selectedTabs: FilterTab[] = JSON.parse(savedTabs);

        // Validate that selectedTabs is an array
        if (Array.isArray(selectedTabs)) {
          // Restore selection state for matching tabs
          this.filterTabs.forEach(tab => {
            const savedTab = selectedTabs.find(saved =>
              saved &&
              typeof saved === 'object' &&
              saved.key === tab.key &&
              typeof saved.selected === 'boolean'
            );
            if (savedTab) {
              tab.selected = savedTab.selected;
            }
          });
        }
      }
    } catch (error) {
      console.warn('Failed to load filter tabs from sessionStorage:', error);
      // Clear corrupted data
      sessionStorage.removeItem(this.sessionStorageKey);
    }
  }
}

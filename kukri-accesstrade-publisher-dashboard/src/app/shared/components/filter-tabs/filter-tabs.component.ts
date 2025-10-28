import { Component, Input, Output, EventEmitter, AfterViewInit, ElementRef, ViewChild, OnDestroy, OnInit, OnChanges, SimpleChanges, ViewContainerRef, TemplateRef } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';

export interface FilterTab {
  name: string;
  key: string;
  selected: boolean;
  disabled?: boolean;
}

export interface GroupFilterTab {
  groupName: string;
  groupKey: string;
  selected: boolean;
  items: FilterTab[];
  disabled?: boolean;
}

@Component({
  selector: 'app-filter-tabs',
  templateUrl: './filter-tabs.component.html',
  styleUrls: ['./filter-tabs.component.scss']
})
export class FilterTabsComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  @ViewChild('filterTabsSection', { static: false }) filterTabsSection!: ElementRef;
  @ViewChild('dropdownTemplate', { static: false }) dropdownTemplate!: TemplateRef<any>;
  
  @Input() filterTabs: FilterTab[] = [];
  @Input() groupFilterTabs: GroupFilterTab[] = [];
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

  private overlayRef: OverlayRef | null = null;
  openedGroupKey: string | null = null;
  currentDropdownGroup: GroupFilterTab | null = null;
  private routerSubscription?: Subscription;

  constructor(
    private overlay: Overlay,
    private viewContainerRef: ViewContainerRef,
    private router: Router
  ) {}

  ngOnInit() {
    if (this.filterTabs.length > 0 || this.groupFilterTabs.length > 0) {
      this.restoreSelectionFromSessionStorage();
    }

    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      setTimeout(() => {
        if (this.filterTabs.length > 0 || this.groupFilterTabs.length > 0) {
          this.restoreSelectionFromSessionStorage();
        }
      }, 0);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const groupTabsChanged = changes['groupFilterTabs'];
    const filterTabsChanged = changes['filterTabs'];

    if (groupTabsChanged || filterTabsChanged) {
      if (this.groupFilterTabs.length > 0 || this.filterTabs.length > 0) {
        setTimeout(() => {
          this.restoreSelectionFromSessionStorage();
        }, 0);
      }
    }
  }

  ngAfterViewInit() {
    if (this.enableDragScroll) {
      this.setupDragScrolling();
    }
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }

    this.closeDropdown();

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
    if (this.groupFilterTabs.length > 0) {
      return this.groupFilterTabs.reduce((count, group) => {
        if (group.items.length === 0) {
          return count + (group.selected ? 1 : 0);
        }
        return count + group.items.filter(item => item.selected).length;
      }, 0);
    }
    return this.filterTabs.filter(tab => tab.selected).length;
  }

  get hasSelectedFilters(): boolean {
    return this.selectedFiltersCount > 0;
  }

  getGroupSelectedCount(group: GroupFilterTab): number {
    return group.items.filter(item => item.selected).length;
  }

  isGroupActive(group: GroupFilterTab): boolean {
    if (group.items.length === 0) {
      return group.selected;
    }
    return group.items.some(item => item.selected);
  }

  /**
   * Restore selection state from field names (called from parent component)
   * @param fieldNames Array of field names to select
   */
  restoreSelectionFromFieldNames(fieldNames: string[]): void {
    this.restoreSelectionFromSessionStorage(fieldNames);
  }

  /**
   * Consolidated method to restore selection state from sessionStorage or provided field names
   * @param fieldNames Optional array of field names to select. If not provided, loads from sessionStorage
   */
  private restoreSelectionFromSessionStorage(fieldNames?: string[]): void {
    try {
      let selectedFieldNames: string[];

      if (fieldNames !== undefined) {
        selectedFieldNames = Array.isArray(fieldNames) ? fieldNames : [];
      } else {
        const savedFieldNames = sessionStorage.getItem(this.sessionStorageKey);
        if (!savedFieldNames || savedFieldNames.trim() === '') {
          return;
        }

        selectedFieldNames = JSON.parse(savedFieldNames);
        if (!Array.isArray(selectedFieldNames) || !selectedFieldNames.every(name => typeof name === 'string')) {
          console.warn('Invalid data format in sessionStorage for key:', this.sessionStorageKey);
          sessionStorage.removeItem(this.sessionStorageKey);
          return;
        }
      }

      if (this.groupFilterTabs.length > 0) {
        this.groupFilterTabs.forEach(group => {
          if (group.items.length === 0) {
            group.selected = selectedFieldNames.includes(group.groupKey);
          } else {
            group.items.forEach(item => {
              item.selected = selectedFieldNames.includes(item.key);
            });
          }
        });
      } else {
        this.filterTabs.forEach(tab => {
          tab.selected = selectedFieldNames.includes(tab.key);
        });
      }
    } catch (error) {
      console.warn('Failed to restore filter tabs selection:', error);
      sessionStorage.removeItem(this.sessionStorageKey);
    }
  }

  onGroupFilterTabClick(group: GroupFilterTab): void {
    if (group.disabled) {
      return;
    }

    if (group.items.length === 0) {
      group.selected = !group.selected;
      this.saveSelectedTabsToSessionStorage();
      this.filterTabClick.emit({ name: group.groupName, key: group.groupKey, selected: group.selected });
    }
  }

  onGroupItemClick(group: GroupFilterTab, item: FilterTab, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }

    if (item.disabled) {
      return;
    }

    item.selected = !item.selected;
    this.saveSelectedTabsToSessionStorage();
    this.filterTabClick.emit(item);
  }

  toggleGroupDropdown(group: GroupFilterTab, triggerElement: HTMLElement, event: Event): void {
    event.stopPropagation();

    if (group.disabled || group.items.length === 0) {
      return;
    }

    if (this.openedGroupKey === group.groupKey) {
      this.closeDropdown();
      return;
    }

    this.closeDropdown();

    this.openDropdown(group, triggerElement);
  }

  private openDropdown(group: GroupFilterTab, triggerElement: HTMLElement): void {
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(triggerElement)
      .withPositions([
        {
          originX: 'start',
          originY: 'bottom',
          overlayX: 'start',
          overlayY: 'top',
          offsetY: 4
        },
        {
          originX: 'start',
          originY: 'top',
          overlayX: 'start',
          overlayY: 'bottom',
          offsetY: -4
        }
      ])
      .withPush(true);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop'
    });

    this.currentDropdownGroup = group;
    this.openedGroupKey = group.groupKey;

    const portal = new TemplatePortal(this.dropdownTemplate, this.viewContainerRef, {
      group: group
    });
    this.overlayRef.attach(portal);

    this.overlayRef.backdropClick().subscribe(() => {
      this.closeDropdown();
    });
  }

  closeDropdown(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
    this.openedGroupKey = null;
    this.currentDropdownGroup = null;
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
    if (this.groupFilterTabs.length > 0) {
      this.groupFilterTabs.forEach(group => {
        if (!group.disabled) {
          if (group.items.length === 0) {
            group.selected = false;
          } else {
            group.items.forEach(item => {
              if (!item.disabled) {
                item.selected = false;
              }
            });
          }
        }
      });
    } else {
      this.filterTabs.forEach(tab => {
        if (!tab.disabled) {
          tab.selected = false;
        }
      });
    }
    this.saveSelectedTabsToSessionStorage();
    this.clearFilters.emit();
  }

  onSaveFilters(): void {
    if (this.groupFilterTabs.length > 0) {
      const selectedFilters: FilterTab[] = [];
      this.groupFilterTabs.forEach(group => {
        if (group.items.length === 0) {
          if (group.selected) {
            selectedFilters.push({ name: group.groupName, key: group.groupKey, selected: true });
          }
        } else {
          selectedFilters.push(...group.items.filter(item => item.selected));
        }
      });
      this.saveFilters.emit(selectedFilters);
    } else {
      const selectedFilters = this.filterTabs.filter(tab => tab.selected);
      this.saveFilters.emit(selectedFilters);
    }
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

  private saveSelectedTabsToSessionStorage(): void {
    try {
      let selectedFieldNames: string[];
      
      if (this.groupFilterTabs.length > 0) {
        selectedFieldNames = [];
        this.groupFilterTabs.forEach(group => {
          if (group.items.length === 0) {
            if (group.selected) {
              selectedFieldNames.push(group.groupKey);
            }
          } else {
            selectedFieldNames.push(...group.items.filter(item => item.selected).map(item => item.key));
          }
        });
      } else {
        selectedFieldNames = this.filterTabs
          .filter(tab => tab.selected)
          .map(tab => tab.key);
      }

      sessionStorage.setItem(this.sessionStorageKey, JSON.stringify(selectedFieldNames));
    } catch (error) {
      console.warn('Failed to save filter tabs to sessionStorage:', error);
    }
  }
}

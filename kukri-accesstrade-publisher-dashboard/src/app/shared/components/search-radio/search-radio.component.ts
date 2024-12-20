import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from '@angular/core';

import { Item, ItemGroup } from '../../models';
import { LocalizationService } from '../../services';

@Component({
  selector: 'app-search-radio',
  templateUrl: './search-radio.component.html',
  styleUrls: ['./search-radio.component.scss']
})
export class SearchRadioComponent {
  @ViewChild('dropdownContainer', {static: true}) dropdownContainer: ElementRef;
  @Input() elementId = '';
  @Input() selectorName = '';
  @Input() customClass = '';
  @Input() isHiddenSearchBox = true;
  @Output() onItemChanged: EventEmitter<Item | ItemGroup> = new EventEmitter<Item | ItemGroup>();

  originalItemGroups: ItemGroup[];
  searchedItemGroups: ItemGroup[];
  keyword = '';
  selectedValue = '';
  selectedName = '';
  selectedItemGroup: ItemGroup;

  constructor(private readonly localizationService: LocalizationService) { }

  @Input()
  set itemGroups(itemGroups: ItemGroup[]) {
    this.originalItemGroups = itemGroups;
    this.searchedItemGroups = itemGroups;
  }

  @Input('selectedItemGroup')
  set setSelectedItemGroup(selectedItemGroup: ItemGroup) {
    this.selectedItemGroup = selectedItemGroup;
    this.selectedValue = selectedItemGroup.name;
    this.selectedName = this.localizationService.localize(selectedItemGroup.name);
  }

  search() {
    if (this.keyword.length > 0) {
      this.searchedItemGroups = [];
      for (const itemGroup of this.originalItemGroups) {
        let searchedItem: ItemGroup = null;
        if (itemGroup.items != undefined && itemGroup.items.length > 0) {
          for (const item of itemGroup.items) {
            if (item.name.toLowerCase().indexOf(this.keyword.toLowerCase()) > -1) {
              if (searchedItem == null) {
                searchedItem = new ItemGroup(itemGroup.name, itemGroup.value, [item], itemGroup.checked);
              } else {
                searchedItem.items.push(item);
              }
            }
          }
        }
        if (searchedItem == null && itemGroup.name.toLowerCase().indexOf(this.keyword.toLowerCase()) > -1) {
          searchedItem = itemGroup;
        }
        if (searchedItem != null && !this.isExistingSearchedItemGroups(itemGroup.name)) {
          this.searchedItemGroups.push(searchedItem);
        }
      }
    } else {
      this.searchedItemGroups = this.originalItemGroups;
    }
  }

  change(event: any) {
    this.onItemChanged.emit(new ItemGroup(event.value, event.value));
    this.closeRadioSelectDropdown();
  }

  stopPropagation( event: Event ): void {
    if (document.getElementById(this.elementId).classList.contains('open')) {
      event.stopPropagation();
    }
  }

  private isExistingSearchedItemGroups(name): boolean {
    return this.searchedItemGroups.filter(item => item.name == name).length > 0;
  }

  private closeRadioSelectDropdown(): void {
    const element = this.dropdownContainer.nativeElement;
    if ( element ) {
      element.classList.remove( 'open' );
    }
  }
}

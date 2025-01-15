import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ItemGroup, Item } from '../../models'
import { LocalizationService } from '../../services';

@Component({
    selector: "search-checkbox",
    templateUrl: 'search-checkbox.component.html',
    styleUrls: ['./search-checkbox.component.scss']
})

export class SearchCheckboxComponent {
    originalItemGroups: ItemGroup[];
    @Input() elementId: string = '';
    @Input() placeHolder: string = '';
    @Input() selectorName: string = '';
    @Input() customClass: string = '';
    @Input() isShowSelectedItemGroup = false;
    @Input() isHiddenSearchBox: boolean = true;
    @Input() isShowLabel = false;
    @Output() onItemChanged: EventEmitter<Item[]> = new EventEmitter<Item[]>();
    searchedItemGroups: ItemGroup[];
    keyword: string = '';
    selectedValue: string = '';
    selectedItemGroup: Item[];

    constructor(
        private localizationService: LocalizationService
    ) { }

    @Input()
    set itemGroups( itemGroups: ItemGroup[] ) {
        this.originalItemGroups = itemGroups;
        this.searchedItemGroups = itemGroups;
    }

    @Input( 'selectedItemGroup' )
    set setSelectedItemGroup( selectedItemGroup: Item[] ) {
        this.selectedItemGroup = selectedItemGroup;
        if (selectedItemGroup && selectedItemGroup.length === 0) {
            for (const itemGroup of this.originalItemGroups) {
                if (itemGroup.items !== undefined && itemGroup.items.length > 0) {
                    for (const item of itemGroup.items) {
                        item.checked = false;
                    }
                }
                itemGroup.checked = false;
            }
            for (const itemGroup of this.searchedItemGroups) {
                if (itemGroup.items !== undefined && itemGroup.items.length > 0) {
                    for (const item of itemGroup.items) {
                        item.checked = false;
                    }
                }
                itemGroup.checked = false;
            }
        }
        this.updatePlaceHolder();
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

    change( selectedItem: Item ) {
        if ( selectedItem.checked ) {
            this.selectedItemGroup.push( new Item(selectedItem.name, selectedItem.value)  );
        } else {
            this.selectedItemGroup.forEach((item, index) => {
                if (item.value == selectedItem.value)
                    this.selectedItemGroup.splice(index, 1);
            });
        }
        this.onItemChanged.emit( this.selectedItemGroup );
        this.updatePlaceHolder();
    }

    clearAll(): void {
        this.selectedItemGroup = [];
        this.onItemChanged.emit( this.selectedItemGroup );
        this.keyword = '';
        for (let itemGroup of this.originalItemGroups) {
            if (itemGroup.items != undefined && itemGroup.items.length > 0) {
                for (let item of itemGroup.items) {
                    item.checked = false;
                }
            }
            itemGroup.checked = false;
        }
        this.searchedItemGroups = this.originalItemGroups;
        this.updatePlaceHolder();
    }

    stopPropagation( event: Event ): void {
        if ( document.getElementById( this.elementId ).classList.contains( 'open' ) ) {
            event.stopPropagation();
        }
    }

    onRemoveSelectedItem(selectedItem: Item) {
        this.change(selectedItem);
        for (const itemGroup of this.searchedItemGroups) {
            if (itemGroup.name === selectedItem.name) {
                itemGroup.checked = false;
                break;
            }
            if (itemGroup.items !== undefined && itemGroup.items.length > 0) {
                for (const item of itemGroup.items) {
                    if (item.name === selectedItem.name) {
                        item.checked = false;
                        break;
                    }
                }
            }
        }
    }

    private updatePlaceHolder(): void {
        if ( this.selectedItemGroup.length == 0 ) {
            this.placeHolder = this.localizationService.localize(this.isShowLabel ? 'All' : this.placeHolder);
            this.selectedValue = '';
        } else if ( this.selectedItemGroup.length == 1 ) {
            const key = this.selectedItemGroup[0].name || this.selectedItemGroup[0].value.toString();
            this.selectedValue = this.localizationService.localize(key);
            if ( !this.selectedValue ) {
                this.searchedItemGroups.forEach( itemGroup => {
                    if ( itemGroup.value == this.selectedItemGroup[0].value ) {
                        this.placeHolder = this.localizationService.localize(itemGroup.name);
                        this.selectedValue = this.localizationService.localize(itemGroup.name);
                        itemGroup.checked = true;
                    } else if ( itemGroup.items ) {
                        itemGroup.items.forEach( item => {
                            if ( item.value == this.selectedItemGroup[0].value ) {
                                this.placeHolder = this.localizationService.localize(item.name);
                                this.selectedValue = this.localizationService.localize(item.name);
                                item.checked = true;
                            }
                        } )
                    }
                } )
            }
        } else {
            this.selectedValue = this.createSelectedValues( this.selectedItemGroup );
            this.searchedItemGroups.forEach( itemGroup => {
                this.selectedItemGroup.forEach( selectedItem => {
                    if ( itemGroup.value == selectedItem.value ) {
                        itemGroup.checked = true;
                    } else if ( itemGroup.items ) {
                        itemGroup.items.forEach( item => {
                            if ( item.value == selectedItem.value ) {
                                item.checked = true;
                            }
                        } )
                    }
                });
            } )
        }
    }

    private createSelectedValues(selectedItemGroup: Item[]): string {
        return selectedItemGroup.map(selectedItem => {
            const key = selectedItem.name || selectedItem.value.toString();
            return this.localizationService.localize(key);
        }).join(', ');
    }

    private isExistingSearchedItemGroups(name): boolean {
        return this.searchedItemGroups.filter(item => item.name == name).length > 0
    }

}

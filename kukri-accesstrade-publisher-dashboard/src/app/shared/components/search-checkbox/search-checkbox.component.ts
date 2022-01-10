import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models"

@Component({
    selector: "search-checkbox",
    templateUrl: 'search-checkbox.component.html',
    styleUrls: ['./search-checkbox.component.css']
})

export class SearchCheckboxComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItemGroup: Item[];
    @Input() elementId: string = '';
    @Input() placeHolder: string = '';
    @Input() selectorName: string = '';
    @Output() onItemChanged: EventEmitter<Item[]> = new EventEmitter<Item[]>();
    @Output() onSearchItemGroup: EventEmitter<string> = new EventEmitter<string>();
    searchedItemGroups: ItemGroup[];
    isHiddenSearchBox: boolean = true;

    ngOnInit() {
        this.searchedItemGroups = this.itemGroups;
    }

    search(event: Event) {
        if ((event.target as HTMLTextAreaElement).value.length > 0) {
            this.searchedItemGroups = [];
            for (const itemGroup of this.itemGroups) {
                let searchedItem: ItemGroup = null;
                if (itemGroup.items != undefined && itemGroup.items.length > 0) {
                    for (const item of itemGroup.items) {
                        if (item.name.toLowerCase().indexOf((event.target as HTMLTextAreaElement).value.toLowerCase()) > -1) {
                            if (searchedItem == null) {
                                searchedItem = new ItemGroup(itemGroup.name, itemGroup.value, [item]);
                            } else {
                                searchedItem.items.push(item);
                            }
                        }
                    }
                }
                if (searchedItem == null && itemGroup.name.toLowerCase().indexOf((event.target as HTMLTextAreaElement).value.toLowerCase()) > -1) {
                    searchedItem = itemGroup;
                }
                if (searchedItem != null && !this.isExistingSearchedItemGroups(itemGroup.name)) {
                    this.searchedItemGroups.push(searchedItem);
                }
            }
        } else {
            this.searchedItemGroups = this.itemGroups;
        }
        this.recheckCheckedData();
    }

    change( selectedItem: Item, event: Event ) {
        if ((event.target as HTMLInputElement).checked) {
            this.selectedItemGroup.push( selectedItem );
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
        for (let element of document.getElementById( this.elementId ).getElementsByClassName("checkbox")) {
            (element as HTMLInputElement).checked = false;
        }
        (document.getElementById( this.elementId ).getElementsByClassName("search-box")[0] as HTMLTextAreaElement).value = '';
        this.searchedItemGroups = this.itemGroups;
        this.updatePlaceHolder();
    }

    stopPropagation( event: Event ): void {
        if ( document.getElementById( this.elementId ).classList.contains( 'open' ) ) {
            event.stopPropagation();
        }
    }

    checkDropdownMenuSize() {
        setTimeout(() => {
            const dropdownMenu: Element = document.getElementById(this.elementId).getElementsByClassName('dropdown-menu')[0];
            if (dropdownMenu.scrollHeight > dropdownMenu.clientHeight) {
                this.isHiddenSearchBox = false;
            }
        }, 100);
    }

    private updatePlaceHolder(): void {
        if (this.selectedItemGroup.length == 0) {
            this.placeHolder = 'All ' + this.selectorName;
        } else if (this.selectedItemGroup.length == 1) {
            this.placeHolder = this.selectedItemGroup[0].name;
        } else {
            this.placeHolder = 'Multiple ' + this.selectorName;
        }
    }

    private isExistingSearchedItemGroups(name): boolean {
        console.log(this.searchedItemGroups.length);
        return this.searchedItemGroups.filter(item => item.name == name).length > 0
    }

    private recheckCheckedData(): void {
        setTimeout(() => {
            for (const selectedGroup of this.selectedItemGroup) {
                if (this.searchedItemGroups.length > 0) {
                    for (const itemGroup of this.searchedItemGroups) {
                        if (itemGroup.items != undefined && itemGroup.items.length > 0) {
                            for (const item of itemGroup.items) {
                                if (item.name == selectedGroup.name) {
                                    for (const element of document.getElementById( this.elementId ).getElementsByClassName("checkbox")) {
                                        const checkboxName = (element as HTMLInputElement).parentElement.getElementsByTagName("span")[0].textContent;
                                        if (checkboxName == item.name) {
                                            (element as HTMLInputElement).checked = true;
                                            break;
                                        }
                                    }
                                }
                            }
                        }
                        if (itemGroup.name == selectedGroup.name) {
                            for (const element of document.getElementById( this.elementId ).getElementsByClassName("checkbox")) {
                                const checkboxName = (element as HTMLInputElement).parentElement.getElementsByTagName("span")[0].textContent;
                                if (checkboxName == itemGroup.name) {
                                    (element as HTMLInputElement).checked = true;
                                    break;
                                }
                            }
                        }
                    }
                }
            }
        }, 100);
    }
}
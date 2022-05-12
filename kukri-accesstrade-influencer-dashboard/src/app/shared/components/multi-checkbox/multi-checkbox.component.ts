import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Item } from "../../models";
import { ItemGroup } from "../../models/common/item-group.model";

@Component({
    selector: "multi-checkbox",
    templateUrl: 'multi-checkbox.component.html',
    styleUrls: ['./multi-checkbox.component.css']
})

export class MultiCheckboxComponent {
    @Input() itemGroups: ItemGroup<any>[];
    @Input() selectedItemGroup: Item<any>[];
    @Input() elementId: string = '';
    @Input() limit: number;
    @Output() onItemChanged: EventEmitter<Item<any>[]> = new EventEmitter<Item<any>[]>();
    @Output() onChecked: EventEmitter<number> = new EventEmitter<number>();
    searchedItemGroups: ItemGroup<any>[];
    checked: number;
    countChecked: number;

    ngOnInit() {
        this.searchedItemGroups = this.itemGroups;
        this.checked = this.selectedItemGroup.length;
        this.countChecked = this.selectedItemGroup.length;
    }

    change(selectedItem: Item<any>, isAll: boolean) {
        if (selectedItem.checked) {
            if (isAll) {
                this.searchedItemGroups.forEach(searchedItemGroup => {
                    if (searchedItemGroup.name === selectedItem.name) {
                        searchedItemGroup.items.forEach(element => {
                            this.selectedItemGroup.forEach((item, index) => {
                                if (item.name === element.name) {
                                    this.selectedItemGroup.splice(index, 1);
                                }
                            });
                            element.checked = false;
                            element.isDisable = true;
                        });
                    }
                });
            }
            this.selectedItemGroup.push(new Item(selectedItem.name, selectedItem.value, true));
            this.countChecked++;
        } else {
            this.selectedItemGroup.forEach((item, index) => {
                if (item.value == selectedItem.value)
                    this.selectedItemGroup.splice(index, 1);
            });
            this.searchedItemGroups.forEach(searchedItemGroup => {
                if (searchedItemGroup.name === selectedItem.name) {
                    searchedItemGroup.items.forEach(element => {
                        element.checked = false;
                        element.isDisable = false;
                    });
                }
            });
            this.checked--;
        }
        this.onItemChanged.emit(this.selectedItemGroup);
        this.onChecked.emit(this.countChecked);
    }

    @Input( "checked" )
    set setChecked( checked: number ) {
        this.checked = checked;
    }

    isContainCheckedItems(itemGroups:Item<any>[]){
        return !itemGroups.some((item) =>{
            return item.checked;
        });
    }
}
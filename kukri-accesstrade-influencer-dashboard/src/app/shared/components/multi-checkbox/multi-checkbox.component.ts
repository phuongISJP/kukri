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
    @Input() placeHolder: string = '';
    @Input() selectorName: string = '';
    @Output() onItemChanged: EventEmitter<Item<any>[]> = new EventEmitter<Item<any>[]>();
    searchedItemGroups: ItemGroup<any>[];
    keyword: string = '';

    ngOnInit() {
        this.searchedItemGroups = this.itemGroups;
    }

    change(selectedItem: Item<any>) {
        if (selectedItem.checked) {
            this.selectedItemGroup.push(new Item(selectedItem.name, selectedItem.value, true));
        } else {
            this.selectedItemGroup.forEach((item, index) => {
                if (item.value == selectedItem.value)
                    this.selectedItemGroup.splice(index, 1);
            });
        }
        this.onItemChanged.emit(this.selectedItemGroup);
        
    }
}
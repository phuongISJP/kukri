import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models";

@Component({
    selector: "single-autocomplete",
    templateUrl: 'single-autocomplete.component.html'
})

export class SingleAutocompleteComponent {
    itemGroups: ItemGroup[];
    @Input('itemGroups') set setItemGroups(itemGroups: ItemGroup[]){
        this.itemGroups = itemGroups;
        this.remove();
    };
    @Input() selectedItem: Item;
    @Input() hasChildren: boolean;
    @Output() onItemChanged: EventEmitter<Item> = new EventEmitter<Item>();
    @Input() placeHolder: string = '';
    keyword: string;
    maxItemNameLength: number = 32;
    
    select(selectedItem: Item): void {
        this.selectedItem = selectedItem;
        this.onItemChanged.emit(this.selectedItem);
    }
    
    remove(): void {
        this.keyword = '';
        this.selectedItem = null;
        this.onItemChanged.emit(this.selectedItem);
    }
}
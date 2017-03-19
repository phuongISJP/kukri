import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models";

@Component({
    selector: "single-autocomplete",
    templateUrl: 'single-autocomplete.component.html'
})

export class SingleAutocompleteComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItem: Item;
    @Input() hasChildren: boolean;
    @Input() keyword: string;
    @Output() onItemChanged: EventEmitter<Item> = new EventEmitter<Item>();
    maxItemNameLength: number = 50;
    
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
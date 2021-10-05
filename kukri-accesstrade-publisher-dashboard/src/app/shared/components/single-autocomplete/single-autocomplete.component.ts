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
    @Input() showId: boolean = false;
    @Input() placeHolder: string;
    @Output() onItemChanged: EventEmitter<Item> = new EventEmitter<Item>();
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
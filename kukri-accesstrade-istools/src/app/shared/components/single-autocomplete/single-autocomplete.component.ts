import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models";

@Component({
    selector: "single-autocomplete",
    templateUrl: 'single-autocomplete.component.html'
})

export class SingleAutocompleteComponent {
    itemGroups: ItemGroup[];

    @Input( 'itemGroups' )
    set setItemGroups( itemGroups: ItemGroup[] ) {
        this.itemGroups = itemGroups;
        this.setDefaultItem();
    };
    @Input() selectedItem: Item;
    @Input() defaultItem: Item = null;
    @Input() hasChildren: boolean;
    @Input() required: boolean = false;
    @Input() showId: boolean = false;
    @Output() onItemChanged: EventEmitter<Item> = new EventEmitter<Item>();
    keyword: string;
    maxItemNameLength: number = 32;
    
    select(selectedItem: Item): void {
        this.selectedItem = selectedItem;
        this.onItemChanged.emit(this.selectedItem);
    }

    setDefaultItem() {
        this.selectedItem = this.defaultItem;
    }

    remove(): void {
        this.keyword = '';
        this.selectedItem = null;
        this.onItemChanged.emit(this.selectedItem);
    }
}
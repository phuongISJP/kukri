import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models"

@Component({
    selector: "single-selector",
    templateUrl: 'single-selector.component.html',
    styleUrls: ['single-selector.component.scss']
})

export class SingleSelectorComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItem: Item;
    @Input() hasChildren: boolean = false;
    @Input() isModernStyle: boolean = false;
    @Output() onItemChanged: EventEmitter<Item> = new EventEmitter<Item>();

    constructor() {

    }

    select( selectedItem: Item ): void {
        this.selectedItem = selectedItem;
        this.onItemChanged.emit( this.selectedItem );
    }
}

import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Item } from "../../models"

@Component({
    selector: "single-selector",
    templateUrl: 'single-selector.component.html',
    styleUrls: ['./single-selector.component.css']
})

export class SingleSelectorComponent {
    @Input() items: Item<string>[];
    @Input() selectedItem: Item<string>;
    @Input() placeholder: string;
    @Output() onItemChanged: EventEmitter<Item<string>> = new EventEmitter<Item<string>>();

    constructor() {
    }

    select( selectedItem: Item<string> ): void {
        this.selectedItem = selectedItem;
        this.onItemChanged.emit( this.selectedItem );
    }
}
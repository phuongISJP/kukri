import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models"
import { TranslateService } from 'ng2-translate';

@Component({
    selector: "single-selector",
    templateUrl: 'single-selector.component.html'
})

export class SingleSelectorComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItem: Item;
    @Input() hasChildren: boolean;
    @Output() onItemChanged: EventEmitter<Item> = new EventEmitter<Item>();
    constructor(private translate: TranslateService){}
    select(selectedItem: Item): void {
        this.selectedItem = selectedItem;
        this.onItemChanged.emit(this.selectedItem);
    }
}
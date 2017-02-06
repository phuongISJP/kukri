import { Component, Input } from "@angular/core";
import { ItemGroup, Item } from "../../models"

@Component({
    selector: "single-selector",
    templateUrl: 'single-selector.component.html'
})

export class SingleSelectorComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItem: Item;
    @Input() hasGroups: boolean;
    
    select(selectedItem: Item) {
        this.selectedItem = selectedItem;
    }
}
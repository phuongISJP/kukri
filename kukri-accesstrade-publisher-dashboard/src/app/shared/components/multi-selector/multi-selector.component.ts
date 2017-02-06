import { Component, Input } from "@angular/core";
import { ItemGroup, Item } from "../../models"

@Component({
    selector: "multi-selector",
    templateUrl: 'multi-selector.component.html'
})

export class MultiSelectorComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItemGroup: Item[];
    @Input() maxItemNumber: number;
    @Input() hasGroups: boolean;
    
    select(selectedItem: Item) {
        for (let i:number = 0; i < this.selectedItemGroup.length; i++) {
            if (selectedItem.value == this.selectedItemGroup[i].value) {
                return;
            }
        }
        
        this.selectedItemGroup.push(selectedItem);
    }
    
    remove(removedItem: Item) {
        for (let i:number = 0; i < this.selectedItemGroup.length; i++) {
            if (removedItem.value == this.selectedItemGroup[i].value) {
                this.selectedItemGroup.splice(i, 1);
            }
        }
    }
}
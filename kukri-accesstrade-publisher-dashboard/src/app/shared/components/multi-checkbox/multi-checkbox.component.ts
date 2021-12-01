import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models"

@Component({
    selector: "multi-checkbox",
    templateUrl: 'multi-checkbox.component.html',
    styleUrls: ['./multi-checkbox.component.css']
})

export class MultiCheckboxComponent {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItemGroup: Item[];
    @Input() maxItemNumber: number;
    @Input() hasChildren: boolean;
    @Input() placeHolder: string;
    @Output() onItemChanged: EventEmitter<Item[]> = new EventEmitter<Item[]>();
    
    select(selectedItem: Item): void {
        for (let i:number = 0; i < this.selectedItemGroup.length; i++) {
            if (selectedItem.value == this.selectedItemGroup[i].value) {
                return;
            }
        }
        
        this.selectedItemGroup.push(selectedItem);
        this.onItemChanged.emit(this.selectedItemGroup);
    }
    
    remove(removedItem: Item): void {
        for (let i:number = 0; i < this.selectedItemGroup.length; i++) {
            if (removedItem.value == this.selectedItemGroup[i].value) {
                this.selectedItemGroup.splice(i, 1);
                this.onItemChanged.emit(this.selectedItemGroup);

                break;
            }
        }
    }
}
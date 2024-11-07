import { Component, Input, Output, EventEmitter, OnInit, AfterViewChecked, AfterViewInit } from '@angular/core';
import { ItemGroup, Item } from '../../models'

@Component({
    selector: "multi-selector",
    templateUrl: 'multi-selector.component.html'
})

export class MultiSelectorComponent implements AfterViewChecked {
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItemGroup: Item[];
    @Input() maxItemNumber: number;
    @Input() hasChildren: boolean;
    @Output() onItemChanged: EventEmitter<Item[]> = new EventEmitter<Item[]>();
    @Input() placeHolder: string = '';

    constructor() {
    }

    ngAfterViewChecked(): void {
        this.calculateSelectedItemsHeight();
    }
    
    select(selectedItem: Item): void {
        for (let i:number = 0; i < this.selectedItemGroup.length; i++) {
            if (selectedItem.value == this.selectedItemGroup[i].value) {
                return;
            }
        }
        
        this.selectedItemGroup.push(selectedItem);
        this.onItemChanged.emit(this.selectedItemGroup);
        this.calculateSelectedItemsHeight();
    }
    
    remove(removedItem: Item): void {
        for (let i:number = 0; i < this.selectedItemGroup.length; i++) {
            if (removedItem.value == this.selectedItemGroup[i].value) {
                this.selectedItemGroup.splice(i, 1);
                this.onItemChanged.emit(this.selectedItemGroup);
                this.calculateSelectedItemsHeight();
                break;
            }
        }
    }

    private calculateSelectedItemsHeight(): void {
        const element = document.getElementById( 'selected-items' );
        const inputSearch = document.getElementById( 'ui-select-search-input' );
        if ( element.offsetHeight > 40 ) {
            inputSearch.style.height = `${element.offsetHeight + 10}px`;
        } else {
            inputSearch.style.height = '45px';
        }
    }
}

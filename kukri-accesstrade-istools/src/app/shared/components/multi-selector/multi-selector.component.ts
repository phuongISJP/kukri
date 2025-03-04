import { Component, Input, Output, EventEmitter } from "@angular/core";
import { ItemGroup, Item } from "../../models";

@Component({
    selector: "multi-selector",
    templateUrl: 'multi-selector.component.html'
})

export class MultiSelectorComponent {
    @Input() name: string;
    @Input() itemGroups: ItemGroup[];
    @Input() selectedItemGroup: Item[];
    @Input() hasChildren: boolean;
    @Input() hasSearchButton: boolean;
    @Input() elementId: string = '';
    @Input() placeHolder: string = '';
    @Output() onItemChanged: EventEmitter<Item[]> = new EventEmitter<Item[]>();
    @Output() onSearchItemGroup: EventEmitter<string> = new EventEmitter<string>();
    inputCondition: string = '';
    minimumCharacterLength: number = 3;

    select( selectedItem: Item ): void {
        for ( let i: number = 0; i < this.selectedItemGroup.length; i++ ) {
            if ( selectedItem.value == this.selectedItemGroup[ i ].value ) {
                return;
            }
        }

        this.selectedItemGroup.push( selectedItem );
        this.onItemChanged.emit( this.selectedItemGroup );
    }

    remove( removedItem: Item ): void {
        for ( let i: number = 0; i < this.selectedItemGroup.length; i++ ) {
            if ( removedItem.value == this.selectedItemGroup[ i ].value ) {
                this.selectedItemGroup.splice( i, 1 );
                this.onItemChanged.emit( this.selectedItemGroup );

                break;
            }
        }
    }

    searchItemGroup( event: Event ): void {
        this.inputCondition = this.inputCondition.trim();

        if ( this.inputCondition.length >= this.minimumCharacterLength ) {
            this.onSearchItemGroup.emit( this.inputCondition );

            if ( document.getElementById( this.elementId ).classList.contains( 'open' ) ) {
                event.stopPropagation();
            }
        }
    }
}

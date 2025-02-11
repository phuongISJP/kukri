import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Item } from '../../index';
import { MatRadioChange } from '@angular/material/radio';

@Component( {
    selector: 'app-radio-button-selector',
    templateUrl: './radio-button-selector.component.html',
    styleUrls: ['./radio-button-selector.component.scss']
} )
export class RadioButtonSelectorComponent implements OnInit {
    @Input() items: Item[] = [];
    @Input() customClass = '';
    @Input() selectedItem: Item;
    @Output() itemChange: EventEmitter<Item> = new EventEmitter<Item>();


    constructor() {
    }

    ngOnInit() {
    }

    change( $event: MatRadioChange ) {
        this.itemChange.emit( $event.value );
    }
}

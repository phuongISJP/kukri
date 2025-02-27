/**
 * Created by n_ngo on 2017/06/09.
 */
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { PopupConfiguration } from "../../models";

@Component({
    selector: "at-popup",
    templateUrl: "popup.component.html",
})

export class PopupComponent {
    @Input() popupConfiguration: PopupConfiguration;
    @Input() isVisible: boolean;
    @Output() confirmPopup = new EventEmitter<boolean>();

    confirmDialog( isConfirmed: boolean ) {
        this.confirmPopup.emit( isConfirmed );
    }
}

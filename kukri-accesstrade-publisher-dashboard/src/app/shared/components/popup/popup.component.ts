/**
 * Created by n_ngo on 2017/06/09.
 */
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PopupConfiguration } from "../../models/popup/popup-configuration.model";

@Component({
    selector: "popup",
    templateUrl: "popup.component.html",
})

export class PopupComponent{
    @Input() popupConfiguration: PopupConfiguration;
    @Input() isVisible: boolean;
    @Output() confirmPopup = new EventEmitter<boolean>();
    constructor(private translate: TranslateService){}
    confirmDialog(isConfirmed: boolean){
        this.confirmPopup.emit(isConfirmed);
    }
}

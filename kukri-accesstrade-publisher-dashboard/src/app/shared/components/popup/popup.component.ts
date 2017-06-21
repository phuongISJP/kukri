/**
 * Created by n_ngo on 2017/06/09.
 */
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from 'ng2-translate';
import { PopupConfiguration } from "../../models/popup/popup-configuration.model";
import { actionConfirmationButtonLeft } from "../../constants";

@Component({
    selector: "popup",
    templateUrl: "popup.component.html",
})

export class PopupComponent{
    @Input() popupConfiguration: PopupConfiguration;
    @Input() isVisible: boolean;
    @Output() confirmPopup = new EventEmitter<boolean>();
    public actionConfirmationButtonLeft = actionConfirmationButtonLeft;
    constructor(private translate: TranslateService){}
    confirmDialog(confirmAction: boolean){
        this.confirmPopup.emit(confirmAction);
    }
}

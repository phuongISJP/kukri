/**
 * Created by n_ngo on 2017/06/09.
 */
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PopupConfiguration } from "../../models/popup/popup-configuration.model";
import { TutorialContainingPageBaseComponent } from "../../../dashboard/tutorial-containing-page-base/tutorial-containing-page-base.component";
import { LocalStorageService } from "../../services/";

@Component( {
    selector: "at-popup",
    templateUrl: "popup.component.html",
    styleUrls: ['popup.component.css']
} )

export class PopupComponent extends TutorialContainingPageBaseComponent {
    isVisible: boolean = false;
    @Input() popupConfiguration: PopupConfiguration;
    @Input() isPopupOk: boolean = false;

    @Input( 'isVisible' )
    set setVisible( isVisible: boolean ) {
        this.isVisible = isVisible;
        this.doSwitchTutorial();
    };

    @Output() confirmPopup = new EventEmitter<boolean>();

    promiseLoading : Promise<boolean> = new Promise(
        ( resolve: (res: boolean)=> void, reject: (res: boolean)=> void) => {
            const res: boolean = false;
            resolve(res);
        }
    );

    constructor( private translate: TranslateService, protected localStorageService: LocalStorageService ) {
        super(localStorageService);
    }

    confirmDialog( isConfirmed: boolean ) {
        this.confirmPopup.emit( isConfirmed );
        this.endCampaignTutorial();
        this.doSwitchTutorial();
        this.promiseLoading = new Promise((resolve, reject) => {
            setTimeout(resolve, 2500);
        });
    }
}

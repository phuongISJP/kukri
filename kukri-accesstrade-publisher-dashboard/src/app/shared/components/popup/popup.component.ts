/**
 * Created by n_ngo on 2017/06/09.
 */
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PopupConfiguration } from '../../models';
import { TutorialContainingPageBaseComponent } from '../../../dashboard';
import { LocalStorageService } from '../../services/';

@Component( {
    selector: "at-popup",
    templateUrl: 'popup.component.html',
    styleUrls: ['popup.component.scss']
} )

export class PopupComponent extends TutorialContainingPageBaseComponent {
    isVisible = false;
    @Input() popupConfiguration: PopupConfiguration;
    @Input() isPopupOk = false;
    @Input() popupWidthClass = 'modal-lg';
    @Input()  showLoadingIcon = false;

    @Input( 'isVisible' )
    set setVisible( isVisible: boolean ) {
        this.isVisible = isVisible;
        this.doSwitchTutorial();
    }
    @Output() confirmPopup = new EventEmitter<boolean>();

    constructor( protected localStorageService: LocalStorageService ) {
        super( localStorageService );
    }

    confirmDialog( isConfirmed: boolean ) {
        this.confirmPopup.emit( isConfirmed );
        this.endCampaignTutorial();
        this.doSwitchTutorial();
    }
}

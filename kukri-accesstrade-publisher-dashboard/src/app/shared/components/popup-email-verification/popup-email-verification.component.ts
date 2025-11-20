/**
 * Created by Nam on 2022/03/09.
 */
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PopupConfiguration } from "../../models";
import { LocalStorageService } from '../../services';

@Component( {
    selector: 'at-popup-email-verification',
    templateUrl: 'popup-email-verification.component.html',
    styleUrls: ['popup-email-verification.component.scss']
} )

export class PopupEmailVerificationComponent {
    isVisible: boolean = false;
    @Input() popupConfiguration: PopupConfiguration = new PopupConfiguration();

    @Input( 'isVisible' )
    set setVisible( isVisible: boolean ) {
        this.isVisible = isVisible;
    };

    @Output() confirmPopup = new EventEmitter<boolean>();

    constructor( private translate: TranslateService, protected localStorageService: LocalStorageService ) {
    }

    confirmDialog( isConfirmed: boolean ) {
        this.confirmPopup.emit( isConfirmed );
    }

    closePopup() {
        this.isVisible = false;
        const body = document.getElementsByTagName( 'body' )[0];
        body.classList.remove( 'no-scroll' );
        body.style.overflow = '';
    }
}

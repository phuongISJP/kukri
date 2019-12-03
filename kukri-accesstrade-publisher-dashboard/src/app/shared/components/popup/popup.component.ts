/**
 * Created by n_ngo on 2017/06/09.
 */
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslateService } from 'ng2-translate';
import { PopupConfiguration } from "../../models/popup/popup-configuration.model";
import { TutorialUtil } from '../../../shared/utils';
import { tutorialStep } from "../../../shared/constants/tutorial";

@Component( {
    selector: "popup",
    templateUrl: "popup.component.html",
} )

export class PopupComponent {
    isVisible: boolean = false;
    @Input() popupConfiguration: PopupConfiguration;

    @Input( 'isVisible' )
    set setVisible( isVisible: boolean ) {
        this.isVisible = isVisible;
        this.doSwitchTutorial();
    };

    @Output() confirmPopup = new EventEmitter<boolean>();

    private switchTutorial = true;
    private tutorialStep = tutorialStep;

    constructor( private translate: TranslateService ) {
    }

    confirmDialog( isConfirmed: boolean ) {
        this.confirmPopup.emit( isConfirmed );
        this.doSwitchTutorial();
    }

    goToStep( step: string ) {
        this.doSwitchTutorial();
        TutorialUtil.setCurrentStep( step );
    }

    isAvailableTutorial( step: string ): boolean {
        return TutorialUtil.isTutorialAvailable( step );
    }

    doSwitchTutorial() {
        this.switchTutorial = !this.switchTutorial;
    }
}

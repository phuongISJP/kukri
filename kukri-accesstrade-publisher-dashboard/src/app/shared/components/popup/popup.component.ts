/**
 * Created by n_ngo on 2017/06/09.
 */
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from 'ng2-translate';
import { PopupConfiguration } from "../../models/popup/popup-configuration.model";
import { TutorialUtil } from '../../../shared/utils';
import { tutorialStep } from "../../../shared/constants/tutorial";

@Component({
    selector: "popup",
    templateUrl: "popup.component.html",
})

export class PopupComponent{
    @Input() popupConfiguration: PopupConfiguration;
    @Input() isVisible: boolean;
    @Output() confirmPopup = new EventEmitter<boolean>();
    
    private switchTutorial = true;
    private tutorialStep = tutorialStep;
    
    constructor(private translate: TranslateService){}
    confirmDialog(isConfirmed: boolean){
        this.confirmPopup.emit(isConfirmed);
    }


    ngDoCheck() {
        if ( TutorialUtil.isTutorialAvailable( this.tutorialStep[this.tutorialStep.tapYes] ) && TutorialUtil.isTutorialActivated() ) {
            this.doSwitchTutorial();
        }
    } 
    
    goToStep( step: string ) {
        this.doSwitchTutorial();
        TutorialUtil.setCurrentStep( step );
        console.log(TutorialUtil.getCurrentStep());
        console.log(TutorialUtil.isTutorialActivated());
    }

    isAvailableTutorial( step: string ): boolean {
        return TutorialUtil.isTutorialAvailable( step );
    }
    
    doSwitchTutorial() {
        this.switchTutorial = !this.switchTutorial;
    }
}

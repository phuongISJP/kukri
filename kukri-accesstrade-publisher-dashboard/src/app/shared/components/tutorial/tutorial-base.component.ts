import { isTutorialActivated, tutorialStepName } from "../../constants";
import { LocalStorageService } from '../../services';
import { Component } from "@angular/core";

@Component( {
    selector: "app-tutorial-base",
    template: ``
})
export class TutorialBaseComponent {

    constructor( protected localStorageService: LocalStorageService ) {
    }

    activateTutorial(): void {
        this.localStorageService.setBooleanItem( isTutorialActivated, true );
    }

    endCampaignTutorial(): void {
        this.localStorageService.removeItem( isTutorialActivated );
        this.localStorageService.removeItem( tutorialStepName );
    }

    setCurrentStep( step: string ): void {
        if ( this.isTutorialActivated() ) {
            this.localStorageService.setItem( tutorialStepName, step );
        }
    }

    isTutorialAvailable( step: string ): boolean {
        return step == this.getCurrentStep() && this.isTutorialActivated();
    }

    getCurrentStep(): string {
        return this.localStorageService.getStringItem( tutorialStepName );
    }

    isTutorialActivated(): boolean {
        return this.localStorageService.getBooleanItem( isTutorialActivated );
    }
}

import { isTutorialActivated, tutorialStepName } from "../../constants/common";
import { LocalStorageService } from '../../../shared/services';

export class TutorialBaseComponent {

    constructor( protected localStorageService: LocalStorageService ) {
    }

    startCampaignTutorial(): void {
        this.localStorageService.setBooleanItem( isTutorialActivated, true );
    }

    endCampaignTutorial(): void {
        this.localStorageService.removeItem( isTutorialActivated );
        this.localStorageService.removeItem( tutorialStepName );
    }

    setCurrentStep( step: string ): void {
        this.localStorageService.setItem( tutorialStepName, step );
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
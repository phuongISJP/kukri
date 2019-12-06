import { isTutorialActivated, tutorialStepName } from "../../constants/common";

export class TutorialBaseComponent {

    startCampaignTutorial(): void {
        localStorage.setItem( isTutorialActivated, 'true' );
    }

    endCampaignTutorial(): void {
        localStorage.setItem( isTutorialActivated, 'false' );
    }
    
    setCurrentStep( step: string ): void {
        localStorage.setItem( tutorialStepName, step );
    }

    isTutorialAvailable( step: string ): boolean {
        return step == this.getCurrentStep() && this.isTutorialActivated();
    }

    getCurrentStep(): string {
        return localStorage.getItem( tutorialStepName );
    }

    isTutorialActivated(): boolean {
        return JSON.parse( localStorage.getItem( isTutorialActivated ) );
    }
}
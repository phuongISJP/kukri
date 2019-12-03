import { tutorialActivatedName, tutorialStepName } from "../constants/common";

export class TutorialUtil {
    private static isApplyCampaignShow: boolean = true;

    public static isTutorialAvailable( step: string ): boolean {
        return this.isValidStep( step ) && this.isTutorialActivated();
    }

    private static isValidStep( currentStep: string ): boolean {
        return currentStep == this.getCurrentStep();
    }

    public static isTutorialActivated(): boolean {
        return this.isApplyCampaignShow;
   
    }

    public static disableTutorial(): void {
        this.isApplyCampaignShow = false;
    }

    public static setCurrentStep( step: string ): void {
        localStorage.setItem( tutorialStepName, step );
    }

    public static getCurrentStep(): string {
        return localStorage.getItem( tutorialStepName );
    }
} 
import { tutorialActivatedName, tutorialStepName } from "../constants/common";

export class TutorialUtil {
    public static isTutorialAvailable( step: string ): boolean {
        return TutorialUtil.isValidStep( step ) && TutorialUtil.isTutorialActivated();
    }

    private static isValidStep( currentStep: string ): boolean {
        return currentStep == TutorialUtil.getCurrentStep();
    }

    private static isTutorialActivated(): boolean {
        return JSON.parse( localStorage.getItem( tutorialActivatedName ) );
    }

    public static setCurrentStep( step: string ): void {
        localStorage.setItem( tutorialStepName, step );
     }

    private static getCurrentStep(): string {
        return localStorage.getItem( tutorialStepName );
    }

    public static activateTutorial(): void {
        localStorage.setItem( tutorialActivatedName, 'true' );
    }

    public static disableTutorial(): void {
        localStorage.setItem( tutorialActivatedName, 'false' );
    }
} 
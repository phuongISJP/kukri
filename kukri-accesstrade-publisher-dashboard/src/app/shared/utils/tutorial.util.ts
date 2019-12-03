
export class TutorialUtil {
    private static isApplyCampaignShow: boolean;
    private static step: string;

    public static startTutorial(): void {
        this.isApplyCampaignShow = true;
    }

    public static endTutorial(): void {
        this.isApplyCampaignShow = false;
    }

    public static isTutorialActivated(): boolean {
        return this.isApplyCampaignShow;
    }

    public static isTutorialAvailable( step: string ): boolean {
        return this.isValidStep( step ) && this.isTutorialActivated();
    }

    public static setCurrentStep( step: string ): void {
        this.step = step;;
    }

    public static getCurrentStep(): string {
        return this.step;
    }

    private static isValidStep( currentStep: string ): boolean {
        return currentStep == this.getCurrentStep();
    }

} 
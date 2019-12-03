
export class TutorialUtil {
    private static isApplyCampaignTutorialShow: boolean;
    private static step: string;

    public static startApplyCampaignTutorial(): void {
        this.isApplyCampaignTutorialShow = true;
    }

    public static endApplyCampaignTutorial(): void {
        this.isApplyCampaignTutorialShow = false;
    }

    public static isTutorialActivated(): boolean {
        return this.isApplyCampaignTutorialShow;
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
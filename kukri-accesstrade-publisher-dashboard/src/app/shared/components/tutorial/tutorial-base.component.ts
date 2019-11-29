import { TutorialUtil } from "../../utils/";

export class TutorialBaseComponent {
    protected isTutorialAvailable: boolean;
    protected step: string;

    updateStep() {
        this.isTutorialAvailable = TutorialUtil.isTutorialAvailable( this.step );
    }
}
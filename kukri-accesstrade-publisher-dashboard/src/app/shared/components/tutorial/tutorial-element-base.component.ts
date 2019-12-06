import { TutorialBaseComponent } from "./tutorial-base.component";

export class TutorialElementBaseComponent extends TutorialBaseComponent{
    protected isTutorialVisible: boolean;
    protected step: string;

    updateStep() {
        this.isTutorialVisible = this.isTutorialAvailable( this.step );
    }
}
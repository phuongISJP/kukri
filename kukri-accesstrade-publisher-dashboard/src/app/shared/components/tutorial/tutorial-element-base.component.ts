import { TutorialBaseComponent } from "./tutorial-base.component";
import { LocalStorageService } from '../../../shared/services';

export class TutorialElementBaseComponent extends TutorialBaseComponent{
    protected isTutorialVisible: boolean;
    protected step: string;

    constructor( protected localStorageService: LocalStorageService ) {
        super( localStorageService );
    }

    updateStep() {
        this.isTutorialVisible = this.isTutorialAvailable( this.step );
    }
}
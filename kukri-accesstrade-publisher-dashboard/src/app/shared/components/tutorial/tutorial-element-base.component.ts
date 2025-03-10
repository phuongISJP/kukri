import { LocalStorageService } from '../../services';
import { Component } from "@angular/core";
import { TutorialBaseComponent } from "./tutorial-base.component";

@Component( {
    selector: "app-tutorial-element-base",
    template: ``,
    standalone: true
})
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

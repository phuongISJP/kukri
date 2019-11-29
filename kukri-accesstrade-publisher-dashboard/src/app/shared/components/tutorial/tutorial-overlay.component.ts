    import { Component, Input } from "@angular/core";
import { TutorialBaseComponent } from "./tutorial-base.component";

@Component( {
    selector: 'tutorial-overlay',
    templateUrl: 'tutorial-overlay.component.html'
} )
export class TutorialOverlayComponent extends TutorialBaseComponent {

    @Input() isGlobalCover: boolean = true;

    @Input( 'step' )
    set setStep( step: string ) {
        this.step = step;
        this.updateStep();
    }

    @Input( 'switchStatus' )
    set setSwitchStatus( switchStatus: string ) {
        this.updateStep();
    }

    ngOnInit() {
        this.updateStep();
    }

}
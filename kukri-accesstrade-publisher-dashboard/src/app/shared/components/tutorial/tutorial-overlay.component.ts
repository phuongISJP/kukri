    import { Component, Input } from "@angular/core";
import { TutorialElementBaseComponent } from "./tutorial-element-base.component";

@Component( {
    selector: 'tutorial-overlay',
    templateUrl: 'tutorial-overlay.component.html'
} )
export class TutorialOverlayComponent extends TutorialElementBaseComponent {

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
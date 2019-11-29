import { Component, Input } from "@angular/core";
import { TutorialBaseComponent } from "./tutorial-base.component";

@Component( {
    selector: 'tutorial-tooltip',
    templateUrl: 'tutorial-tooltip.component.html'
} )

export class TutorialTooltipComponent extends TutorialBaseComponent {
    @Input() direction: string = 'bottom';
    @Input() message: string = "click here";

    @Input( 'step' )
    set setStep( step: string ) {
        this.step = step;
        this.updateStep();
    }

    @Input( 'switchStatus' )
    set setSwitchStatus( switchStatus: string ) {
        this.updateStep();
    }
}
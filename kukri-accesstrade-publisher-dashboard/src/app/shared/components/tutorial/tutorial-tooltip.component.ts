import { Component, Input } from "@angular/core";
import { TutorialElementBaseComponent } from "./tutorial-element-base.component";

@Component( {
    selector: 'tutorial-tooltip',
    templateUrl: 'tutorial-tooltip.component.html'
} )

export class TutorialTooltipComponent extends TutorialElementBaseComponent {
    direction: string = 'bottom';
    @Input( 'direction' )
    set setDirection( direction: string ) {
        this.direction = direction;
    }

    @Input() message: string = 'click here';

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
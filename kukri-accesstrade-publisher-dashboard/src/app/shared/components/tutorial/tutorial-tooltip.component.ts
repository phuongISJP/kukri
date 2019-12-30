import { Component, Input } from "@angular/core";
import { TutorialElementBaseComponent } from "./tutorial-element-base.component";
import { LocalStorageService } from '../../../shared/services';
import { TranslateService } from '@ngx-translate/core';

@Component( {
    selector: 'tutorial-tooltip',
    templateUrl: 'tutorial-tooltip.component.html'
} )

export class TutorialTooltipComponent extends TutorialElementBaseComponent {
    constructor( protected localStorageService: LocalStorageService, private translate: TranslateService) {
        super( localStorageService );
    }

    direction: string = 'bottom';
    @Input( 'direction' )
    set setDirection( direction: string ) {
        this.direction = direction;
    }

    @Input() message: string = 'click here';
    
    @Input() positionOfArow: number = 30;
    
    @Input() minWidthInner: number = 0;
    
    @Input() positionOfTooltip: number = 0;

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
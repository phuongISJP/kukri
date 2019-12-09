    import { Component, Input } from "@angular/core";
import { TutorialElementBaseComponent } from "./tutorial-element-base.component";
import { LocalStorageService } from '../../../shared/services';

@Component( {
    selector: 'tutorial-overlay',
    templateUrl: 'tutorial-overlay.component.html'
} )
export class TutorialOverlayComponent extends TutorialElementBaseComponent {

    constructor( protected localStorageService: LocalStorageService ) {
        super( localStorageService );
    }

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
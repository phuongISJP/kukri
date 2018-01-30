/**
 * Created by a_shimizu on 2018/01/25.
 */
import { Component, Input } from "@angular/core";
import { trigger, state, style, transition, animate } from "@angular/core";
import { TranslateService } from 'ng2-translate';

@Component({
    selector: "alert",
    templateUrl: 'alert.component.html',
    animations: [
                 trigger('visibilityChanged', [
                   state('true', style({ opacity: 1 })),
                   state('false', style({ opacity: 0 })),
                   transition('1 => 0', animate('5000ms')),
                   transition('0 => 1', animate('5000ms')),
                 ])
               ]
})

export class AlertComponent {
    private isOpenSwitch: boolean;
    private animationStatus: string = 'false';
    @Input() messages: string;
    @Input() isDangerAlert: boolean;
    @Input() isSuccessAlert: boolean;
    @Input( 'isOpenSwitch' ) set setOpenSwitch( isOpenSwitch: boolean ) {
        this.isOpenSwitch = isOpenSwitch;
        this.animationStatus = 'true';
        setTimeout(() => {
            this.animationStatus = 'false';
        }, 7000);
    };
    constructor( private translateService: TranslateService ){}
}

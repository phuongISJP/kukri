import { Component, Input } from "@angular/core";

@Component( {
    selector: "alert",
    templateUrl: 'alert.component.html',
} )

export class AlertComponent {
    private isActive: boolean = false;
    private timeOut: number = 5000;
    private timeOutSession: any;
    private alertClassName: string;
    private alertSwitch: boolean;

    @Input() messages: string;

    @Input() autoHide: string = 'true';

    @Input( "alertClassName" )
    set setClassName( alertClassName: string ) {
        this.alertClassName = alertClassName;
        this.updateAlertStatus();
    };

    @Input( 'alertSwitch' )
    set switchAlert( alertSwitch: boolean ) {
        this.alertSwitch = alertSwitch;
        this.updateAlertStatus();
    };

    updateAlertStatus() {
        if ( this.isActive ) {
            clearTimeout( this.timeOutSession );
        }
        if ( typeof this.alertSwitch != 'undefined' ) {
            this.isActive = true;
            if ( JSON.parse( this.autoHide ) ) {
                this.setDelayAlert();
            }
        }
    };

    setDelayAlert() {
        this.timeOutSession = setTimeout( () => {
            this.isActive = false;
        }, this.timeOut );
    }
}

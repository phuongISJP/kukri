import { Component, Input } from "@angular/core";

@Component( {
    selector: "alert",
    templateUrl: 'alert.component.html',
} )

export class AlertComponent {
    private isActivated: boolean = false;
    private timeOut: number = 5000;
    private timeOutSession: any;
    private alertClassName: string;
    private alertSwitch: boolean;

    @Input( "isActivated" )
    set setIsActivated( isActivated ) {
        this.isActivated = isActivated;
        this.updateAlertStatus();
    }

    @Input() messages: string;

    @Input() autoHide: boolean = true;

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
        if ( this.isActivated ) {
            clearTimeout( this.timeOutSession );
        }
        if ( typeof this.alertSwitch != 'undefined' ) {
            this.isActivated = true;
            if ( this.autoHide ) {
                this.setDelayAlert();
            }
        }
    };

    setDelayAlert() {
        this.timeOutSession = setTimeout( () => {
            this.isActivated = false;
        }, this.timeOut );
    }
}

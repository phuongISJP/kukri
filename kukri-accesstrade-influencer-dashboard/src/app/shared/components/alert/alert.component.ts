import { Component, Input } from "@angular/core";

@Component( {
    selector: "alert",
    templateUrl: 'alert.component.html',
} )

/**
 * Usage:
 * To set alert message doesn't hide automatically:
 * <alert [alertClassName]="'alert-danger'" [iconClassName]="'fa fa-times'" [autoHide]="false" [isActivated]="true" [messages]="'Message here'"></alert>
 *
 * To set alert message automatically hide:
 * <alert [alertClassName]="'alert-success'" [alertSwitch]="alertSwitch" [messages]="'Message here'"></alert>
 *
 * Note: Since the alert message will automatically hide after a short period of time (if autoHide is not set to false),
 * if alertSwitch value is not changed, it will not show the message again.
 */
export class AlertComponent {
    private isActivated: boolean = false;
    private timeOut: number = 5000;
    private timeOutSession: any;
    private alertClassName: string;
    private alertSwitch: boolean;
    private iconClassName: string;

    @Input() messages: string;

    @Input() autoHide: boolean = true;

    @Input( "isActivated" )
    set setActivated( isActivated ) {
        this.isActivated = isActivated;
        this.updateAlertStatus();
    }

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

    @Input( "iconClassName" )
    set setIconClassName( iconClassName: string ) {
        this.iconClassName = iconClassName;
        this.updateAlertStatus();
    };

    updateAlertStatus() {
        clearTimeout( this.timeOutSession );
        this.isActivated = true;
        if ( this.autoHide ) {
            this.setDelayAlert();
        }
    };

    setDelayAlert() {
        this.timeOutSession = setTimeout( () => {
            this.isActivated = false;
        }, this.timeOut );
    }
}

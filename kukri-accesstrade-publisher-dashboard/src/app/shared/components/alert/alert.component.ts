import { Component, Input } from "@angular/core";

@Component( {
    selector: "alert",
    templateUrl: 'alert.component.html',
} )

export class AlertComponent {
    private isActive: boolean = false;
    private timeOut: number = 5000;
    private timeOutSession: any;
    private isSuccessAlert: boolean;
    private isDangerAlert: boolean;
    private isWarningAlert: boolean;

    @Input() messages: string;

    @Input( "isDangerAlert" )
    set setAlertToDanger( isDangerAlert: boolean ) {
        this.isDangerAlert = isDangerAlert;
        this.updateAlertStatus();
    };

    @Input( "isSuccessAlert" )
    set setAlertToSuccess( isSuccessAlert: boolean ) {
        this.isSuccessAlert = isSuccessAlert;
        this.updateAlertStatus();
    };

    @Input( "isWarningAlert" )
    set setAlertToWarning( isWarningAlert: boolean ) {
        this.isWarningAlert = isWarningAlert;
        this.updateAlertStatus();
    }

    @Input( 'alertSwitch' )
    set switchAlert( alertSwitch: boolean ) {
        this.updateAlertStatus()
    };

    updateAlertStatus() {
        if ( this.isActive ) {
            clearTimeout( this.timeOutSession );
        }
        if ( this.isDangerAlert || this.isSuccessAlert || this.isWarningAlert ) {
            this.isActive = true;
            this.setDelayAlert();
        }
    };

    setDelayAlert() {
        this.timeOutSession = setTimeout( () => {
            this.isActive = false;
        }, this.timeOut );
    }
}

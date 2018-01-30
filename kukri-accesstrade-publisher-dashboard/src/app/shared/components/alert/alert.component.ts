import { Component, Input } from "@angular/core";

@Component( {
    selector: "alert",
    templateUrl: 'alert.component.html',
} )

export class AlertComponent {
    protected isActive: boolean = false;
    private timeOut: number = 5000;
    private timeOutId: any;
    @Input() messages: string;
    @Input() isDangerAlert: boolean;
    @Input() isSuccessAlert: boolean;

    @Input( 'alertSwitch' )
    set setActiveAlert( alertSwitch: boolean ) {
        if ( this.isActive ) {
            clearTimeout( this.timeOutId );
        }
        if ( this.isDangerAlert || this.isSuccessAlert ) {
            this.isActive = true;
            this.setDelayAlert();
        }
    };

    setDelayAlert() {
        this.timeOutId = setTimeout( () => {
            this.isActive = false;
        }, this.timeOut );
    }
}

import { Component, Input } from '@angular/core';
import { ForgotPasswordService } from '../../shared/services'
import { Email, Recovery } from '../../shared/models' 

@Component({
    templateUrl: 'forgot-password.component.html'
})

export class ForgotPasswordComponent {
    email: Email = new Email();
    recovery: Recovery = new Recovery();
    isCorrectEmail:boolean = false;
    isShowingEmailErrorMessage:boolean = false;
    isIncorrectRecoveryCode:boolean = false;
    isShowingHomeTag:boolean = false;

    constructor(private forgotPasswordService:ForgotPasswordService) { }

    sendEmail() {
        this.isShowingEmailErrorMessage = false;
        
        this.forgotPasswordService.sendEmail(this.email).subscribe(
            success => {
                this.isCorrectEmail = true;
            },
            error => {
                this.isShowingEmailErrorMessage = true;
            }
        );
    }
    
    sendRecoveryCode() {
        this.isIncorrectRecoveryCode = false;
        
        this.forgotPasswordService.sendRecoveryCode(this.recovery).subscribe(
            success => {
                this.isShowingHomeTag = true;
            },
            error => {
                this.isIncorrectRecoveryCode = true;
            }
        );
    }
}
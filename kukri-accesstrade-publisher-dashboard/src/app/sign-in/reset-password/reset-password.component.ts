import { Component, Input } from '@angular/core';
import { AuthService } from '../../shared/services'
import { Recovery } from '../../shared/models' 

@Component({
    templateUrl: 'reset-password.component.html'
})

export class ResetPasswordComponent {
    
    isIncorrectRecoveryCode:boolean;
    isShowingGuideMessage:boolean = true;
    isShowingHomeTag:boolean;
    recovery:Recovery = new Recovery();

    constructor(private authService:AuthService) {}
    
    sendRecoveryCode() {
        this.isIncorrectRecoveryCode = false;
        this.isShowingGuideMessage = false;
        this.authService.resetPassword(this.recovery).subscribe(
            success => {
                this.isShowingHomeTag = true;
            },
            error => {
                this.isIncorrectRecoveryCode = true;
            }
        );
    }
}
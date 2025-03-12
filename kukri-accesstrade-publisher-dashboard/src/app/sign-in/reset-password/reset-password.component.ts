import { Component, OnInit } from '@angular/core';
import { AuthService, Recovery } from '../../shared'

@Component({
    templateUrl: 'reset-password.component.html'
})

export class ResetPasswordComponent implements OnInit {
    
    isIncorrectRecoveryCode:boolean;
    isShowingGuideMessage:boolean = true;
    isLoading: boolean = true;
    isReset: boolean = false;
    recovery:Recovery = new Recovery();

    constructor(private authService:AuthService) {}
    
    ngOnInit() {
        this.isLoading = false;
    }
    
    sendRecoveryCode() {
        this.isIncorrectRecoveryCode = false;
        this.isLoading = true;
        this.authService.resetPassword(this.recovery).subscribe(
            success => {
                this.isLoading = false;
                this.isReset = true;
            },
            error => {
                this.isIncorrectRecoveryCode = true;
                this.isLoading = false;
            }
        );
    }
}

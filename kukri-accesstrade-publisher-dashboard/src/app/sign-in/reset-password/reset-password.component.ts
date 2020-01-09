import { Component, Input } from '@angular/core';
import { AuthService } from '../../shared/services'
import { Recovery } from '../../shared/models' 
import { TranslateService } from '@ngx-translate/core';

@Component({
    templateUrl: 'reset-password.component.html'
})

export class ResetPasswordComponent {
    
    isIncorrectRecoveryCode:boolean;
    isShowingGuideMessage:boolean = true;
    isLoading: boolean = true;
    isReset: boolean = false;
    recovery:Recovery = new Recovery();

    constructor(private authService:AuthService, private translate: TranslateService) {}
    
    ngOnInit() {
        this.isLoading = false;
    }
    
    sendRecoveryCode() {
        this.isIncorrectRecoveryCode = false;
        this.isShowingGuideMessage = false;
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
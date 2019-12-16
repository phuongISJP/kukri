import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services';
import { Email } from '../../shared/models';
import { TranslateService } from '@ngx-translate/core';

@Component({
    templateUrl: 'forgot-password.component.html'
})

export class ForgotPasswordComponent {
    email: Email = new Email();
    isIncorrectEmail:boolean = false;
    isShowingGuideMessage:boolean = true;
    isLoading: boolean = true;

    constructor(private authService:AuthService, private router:Router, private translate: TranslateService) { }
    
    ngOnInit() {
        this.isLoading = false;
    }

    sendEmail() {
        this.isIncorrectEmail = false;
        this.isShowingGuideMessage = false;
        this.isLoading = true;
        this.authService.sendRecoveryCodeByEmail(this.email).subscribe(
            success => {
                this.router.navigate( ['/sign-in/reset-password'] );
            },
            error => {
                this.isIncorrectEmail = true;
                this.isLoading = false;
            }
        );
    }
}
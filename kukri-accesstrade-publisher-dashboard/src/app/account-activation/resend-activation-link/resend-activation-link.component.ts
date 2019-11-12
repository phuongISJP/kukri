import { Component, Input } from '@angular/core';
import { AuthService } from '../../shared/services';
import { Email } from '../../shared/models';
import { TranslateService } from 'ng2-translate';

@Component({
    templateUrl: 'resend-activation-link.component.html'
})

export class ResendActivationLinkComponent {
    email: Email = new Email();
    isIncorrectEmail:boolean = false;
    isShowingSuccessMessage:boolean = false;
    isLoading: boolean = true;

    constructor(private authService:AuthService, private translate: TranslateService) { }
    
    ngOnInit() {
        this.isLoading = false;
    }

    resendActivationLinkEmail() {
        this.isIncorrectEmail = false;
        this.isShowingSuccessMessage = false;
        this.isLoading = true;
        this.authService.resendActivationLinkByEmail(this.email).subscribe(
            success => {
                this.isShowingSuccessMessage = true;
                this.isLoading = false;
            },
            error => {
                this.isIncorrectEmail = true;
                this.isLoading = false;
            }
        );
    }
}
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services';
import { Email } from '../../shared/models';

@Component({
    templateUrl: 'forgot-password.component.html'
})

export class ForgotPasswordComponent {
    email: Email = new Email();
    isIncorrectEmail:boolean = false;

    constructor(private authService:AuthService, private router:Router) { }

    sendEmail() {
        this.isIncorrectEmail = false;
        
        this.authService.sendEmail(this.email).subscribe(
            success => {
                this.router.navigate( ['/sign-in/reset-password'] );
            },
            error => {
                this.isIncorrectEmail = true;
            }
        );
    }
}
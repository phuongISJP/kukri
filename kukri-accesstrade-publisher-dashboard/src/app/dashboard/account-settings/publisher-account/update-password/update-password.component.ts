import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Password } from '../../../../shared/models';
import { PublisherAccountService, StringService} from '../../../../shared/services';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'update-password.component.html'
})

export class UpdatePasswordComponent {
    currentPassword: string = '';
    newPassword: string = '';
    newPasswordConfirmation: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isUpdated: boolean = false;

    constructor( private router: Router, private route: ActivatedRoute, private stringService: StringService, private publisherAccountService: PublisherAccountService, private translate: TranslateService ) { }
    
    update() {
        this.isLoading = true;
        this.isFailed = false;
        this.isUpdated = false;
        let password: Password = new Password(
                this.stringService.hashMd5(this.currentPassword), 
                this.stringService.hashMd5(this.newPassword)
        );
        
        this.publisherAccountService.updatePassword( password ).subscribe(
            ( isPasswordUpdated: boolean ) => {
                this.isUpdated = isPasswordUpdated;
                this.isFailed = !isPasswordUpdated; 
                this.isLoading = false;
            },
            error => { 
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}
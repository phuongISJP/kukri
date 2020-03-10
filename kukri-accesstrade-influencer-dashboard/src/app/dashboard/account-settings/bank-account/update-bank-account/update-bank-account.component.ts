import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankAccount} from '../../../../shared/models';
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'update-bank-account.component.html'
})

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    
    isLoading: boolean = false;

    constructor( private router: Router ) { }

    ngOnInit() {
        this.isLoading = true;
    }
    
  
}

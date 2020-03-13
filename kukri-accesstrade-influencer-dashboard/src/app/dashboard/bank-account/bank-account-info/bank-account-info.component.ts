import { Component } from '@angular/core';
import { BankAccount } from '../../../shared/models';

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css']
})

export class BankAccountInfoComponent {
    bankAccount: BankAccount = new BankAccount( 1, 'Bank of Rock', 'Linkin Park', '2124821463',
        'Mike Shinoda', 'Saving', 'assets/images/welcome.png', 'johndeo@gmail.com' );
    isUserBadge: boolean = true;

    constructor() { }

}
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from '../../../shared/models';
import { TranslateService } from '@ngx-translate/core';
import { env } from '../../../../environments/environment';

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css']
})

export class BankAccountInfoComponent {
    bankAccount: BankAccount = new BankAccount( 1, 'Bank of Rock', 'Linkin Park', '2124821463', 'Mike Shinoda', 'Saving', 'assets/images/welcome.png' );
    isLoading: boolean = false;
    isFailed: boolean = false;
    env = env;

    constructor( private route: ActivatedRoute, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;
    }
}
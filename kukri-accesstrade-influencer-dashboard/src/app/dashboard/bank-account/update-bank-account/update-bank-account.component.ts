import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankAccount, ItemGroup } from '../../../shared/models';
import { env } from '../../../../environments/environment';

@Component( {
    templateUrl: 'update-bank-account.component.html'
})

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount( 1, 'Bank of Rock', 'Linkin Park', '2124821463', 'Mike Shinoda', 'Saving', 'assets/images/welcome.png' );
    banks4Selector: ItemGroup[] = [ new ItemGroup('Bank of Rock', 'Linkin Park'),
                                   new ItemGroup('Bank', 'Linkin')];
    hasBankChildren: boolean = false;
    selectedBank: ItemGroup = new ItemGroup();
    isLoading: boolean = false;

    constructor( private router: Router ) { }

    ngOnInit() {
        this.isLoading = true;
    }
    onBankChanged(selectedBank: ItemGroup) {
        this.selectedBank = new ItemGroup('Bank of Rock', 'Linkin Park');
    }
  
}

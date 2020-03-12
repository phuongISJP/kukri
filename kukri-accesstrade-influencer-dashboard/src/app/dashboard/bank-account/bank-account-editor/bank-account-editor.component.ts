import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankAccount, ItemGroup } from '../../../shared/models';
import { bankAccountTypes } from '../../../shared/constants';
import { slideInOutAnimation } from '../../../shared/animations/index';

@Component( {
    templateUrl: 'bank-account-editor.component.html',
    styleUrls: ['./bank-account-editor.component.css', '../bank-account.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})

export class BankAccountEditorComponent {
    bankAccount: BankAccount = new BankAccount();
    bankSelector: ItemGroup[] = [new ItemGroup( 'Bank 1', 'Linkin 1' ),
                                    new ItemGroup( 'Bank 2', 'Linkin 2' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' ),
                                    new ItemGroup( 'Bank 3', 'Linkin 3' )];
    hasBankChildren: boolean = true;
    selectedBank: ItemGroup = new ItemGroup();
    isLoading: boolean = false;


    bankAccountTypeSelector: ItemGroup[] = bankAccountTypes;
    selectedBankAccountType: ItemGroup = new ItemGroup();

    constructor( private router: Router ) { }

    ngOnInit() {
        this.isLoading = true;
    }

    onBankChanged( selectedBank: ItemGroup ) {
        this.selectedBank = selectedBank;
    }

    onBankAccountTypeChanged( selectedBankAccountType: ItemGroup ) {
        this.selectedBankAccountType = selectedBankAccountType;
    }

}

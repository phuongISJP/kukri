import { Component } from '@angular/core';
import { BankAccount, Item } from '../../../shared/models';
import { bankAccountTypes } from '../../../shared/constants';
import { BaseComponent } from '../../../shared/components';
import { slideInOutAnimation } from '../../../shared/animations/index';
import { Location } from '@angular/common';
import { BankAccountService } from '../../../shared/services';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    templateUrl: 'bank-account-editor.component.html',
    styleUrls: ['./bank-account-editor.component.css', '../bank-account.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})

export class BankAccountEditorComponent extends BaseComponent {
    bankAccount: BankAccount = new BankAccount();
    bankSelector: Item<string>[] = [];
    selectedBank: Item<string> = new Item<string>();
    bankAccountTypeSelector: Item<number>[] = bankAccountTypes;
    selectedBankAccountType: Item<string> = new Item<string>();
    isNumericZipCode: boolean = true;
    maxZipCodeLength: number = 10;
    isOverMaxZipCodeLength: boolean = false;

    constructor(private location: Location,
                private bankAccountService: BankAccountService) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        forkJoin( [this.bankAccountService.getBankAccount(),
                   this.bankAccountService.listBank()]
        ).subscribe( data => {
            this.bankAccount = data[0];
            this.bankAccountTypeSelector.forEach( accountType => {
                if ( accountType.name == this.bankAccount.accountType ) {
                    this.selectedBankAccountType = new Item<string>( accountType.name, accountType.value + '' );
                }
            });

            this.bankSelector = data[1];
            for ( let bank of this.bankSelector ) {
                if ( this.bankAccount.bankId == parseInt( bank.value ) ) {
                    this.selectedBank = bank;
                }
            }
            this.hideLoader();
        },
            error => {
                this.hideLoader();
            });
    }

    onBankChanged( selectedBank: Item<string>) {
        this.selectedBank = selectedBank;
    }

    onBankAccountTypeChanged( selectedBankAccountType: Item<string> ) {
        this.selectedBankAccountType = selectedBankAccountType;
    }

    update() {
        this.showLoader();
        this.bankAccount.bankId = Number(this.selectedBank.value);
        this.bankAccount.accountType = this.selectedBankAccountType.name;

        this.bankAccountService.updateBankAccount( this.prepareFormData() ).subscribe(
            ( isBankAccountUpdated: boolean ) => {
                this.hideLoader();
                if (isBankAccountUpdated) {
                    this.back();
                }
            },
            error => { 
                this.hideLoader(); 
            }
        );
    }

    prepareFormData(): FormData {
        let formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( this.bankAccount ) );
        formData.append( '_content_type', 'application/json' );
        return formData;
    }

    public back() {
        this.location.back();
    }

    validateZipCode() {
        let bankZipCode = this.bankAccount.zipCode;
        const regex = new RegExp( '(^$|^\\d+$)' );
        if ( bankZipCode == null ) {
            this.isNumericZipCode = true;
            this.isOverMaxZipCodeLength = false;
        } else {
            this.isNumericZipCode = regex.test( bankZipCode );
            if ( bankZipCode.toString().length > this.maxZipCodeLength ) {
                this.isOverMaxZipCodeLength = true;
            } else {
                this.isOverMaxZipCodeLength = false;
            }
        }
    }
}

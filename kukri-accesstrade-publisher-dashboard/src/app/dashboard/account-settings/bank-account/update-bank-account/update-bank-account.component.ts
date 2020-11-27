import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BankAccount, ItemGroup, Item, ImageFileModel, FileReaderEvent, Currency } from '../../../../shared/models';
import { BankAccountService, CurrencyService, LocalizationService } from '../../../../shared/services';
import { bankAccountTypes, othersBank } from '../../../../shared/constants';
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'update-bank-account.component.html'
} )

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();

    banks4Selector: ItemGroup[] = [];
    hasBankChildren: boolean = false;
    selectedBank: ItemGroup = new ItemGroup( " ", undefined );
    currencies4Selector: ItemGroup[] = [];
    selectedCurrency: ItemGroup = new ItemGroup( " ", undefined );

    bankAccountTypes4Selector: ItemGroup[] = bankAccountTypes;
    selectedBankAccountType: ItemGroup = new ItemGroup();
    bankPassbookImage: ImageFileModel = new ImageFileModel;
    env = env;

    isLoading: boolean = false;
    isFailed: boolean = false;
    isOthersBank: boolean = false;

    constructor( private router: Router, private bankAccountService: BankAccountService,
        private currencyService: CurrencyService,
        private localizationService: LocalizationService ) { }

    ngOnInit() {
        this.isLoading = true;

        forkJoin( [this.bankAccountService.getBankAccount(),
        this.bankAccountService.listBank(),
        this.currencyService.getCurrencies()] ).subscribe( data => {
            this.bankAccount = data[0];
            for ( let currency of data[2] ) {
                let currency4Selector = new ItemGroup(
                    `${currency.code} - ${currency.name}`, currency.code );
                this.currencies4Selector.push( currency4Selector );

                if ( this.bankAccount.currency != undefined &&
                    this.bankAccount.currency.code == currency4Selector.value ) {
                    this.selectedCurrency = currency4Selector;
                }
            }

            for ( let bank of data[1] ) {
                let bank4Selector = new ItemGroup(
                    othersBank.name == bank.name ?  
                        this.localizationService.localize( bank.name ) : bank.name, bank.value );
                this.banks4Selector.push( bank4Selector );

                if ( this.bankAccount.bankId == bank4Selector.value ) {
                    this.selectedBank = bank4Selector;
                }
            }

            for ( let bankAccountType4Selector of this.bankAccountTypes4Selector ) {
                if ( this.bankAccount.accountType == bankAccountType4Selector.name ) {
                    this.selectedBankAccountType = bankAccountType4Selector;
                }
            }

            this.checkOthersBank();

            this.isLoading = false;
        }, error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    onBankChanged( selectedBank: ItemGroup ) {
        this.selectedBank = selectedBank;
        this.checkOthersBank();
        this.bankAccount.bankName = othersBank.name;
        if ( !this.isOthersBank ) {
            this.bankAccount.bankName = undefined;
            this.bankAccount.yourBankName = undefined;
            this.bankAccount.currency = undefined;
            this.bankAccount.swiftBicCode = undefined;
        }
    }

    onBankAccountTypeChanged( selectedBankAccountType: ItemGroup ) {
        this.selectedBankAccountType = selectedBankAccountType;
    }

    onCurrencyChanged( selectedCurrency: ItemGroup ) {
        this.selectedCurrency = selectedCurrency;
        this.bankAccount.currency = new Currency(
            String( this.selectedCurrency.value ), String( this.selectedCurrency.name ) );
    }

    checkOthersBank() {
        this.isOthersBank = ( this.selectedBank.value == othersBank.value );
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;

        this.bankAccount.bankId = Number( this.selectedBank.value );
        this.bankAccount.accountType = this.selectedBankAccountType.name;

        this.bankAccountService.updateBankAccount( this.prepareFormData() ).subscribe(
            ( isBankAccountUpdated: boolean ) => {
                if ( isBankAccountUpdated ) {
                    this.router.navigate( ['/dashboard/account-settings/bank-account/show'] );
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    private prepareFormData(): FormData {
        let formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( this.bankAccount ) );
        formData.append( '_content_type', 'application/json' );
        if ( this.bankPassbookImage.fileDetail != undefined ) {
            formData.append( 'bankPassbookImage', this.bankPassbookImage.fileDetail, this.bankPassbookImage.fileDetail.name );
        }
        return formData;
    }

    uploadImage( event, imageFile: ImageFileModel ) {
        if ( event.target.files && event.target.files[0] ) {
            let reader = new FileReader();
            imageFile.imageEncodedData = ( <FileReader>event.target ).result as string;
            imageFile.fileDetail = event.target.files[0];
            reader.onload = ( event ) => {
                imageFile.imageEncodedData = ( <FileReader>event.target ).result as string;
            };
            reader.readAsDataURL( event.target.files[0] );
        }
    }
}

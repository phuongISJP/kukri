import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {
    AccountTabPath,
    BankAccount,
    BankAccountService,
    bankAccountTypes,
    Currency,
    CurrencyService, DEFAULT_IMAGE, domesticsBankCode,
    ImageFileModel, Item,
    ItemGroup,
    LocalizationService,
    otherBank
} from '../../../../shared';
import {env} from '../../../../../environments/environment';

@Component( {
    templateUrl: 'update-bank-account.component.html',
    styleUrls: ['update-bank-account.component.scss']
} )

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();

    banks: ItemGroup[] = [];
    hasBankChildren: boolean = false;
    selectedBank: ItemGroup = new ItemGroup( " ", undefined );
    currencies: ItemGroup[] = [];
    selectedCurrency: ItemGroup = new ItemGroup( " ", undefined );

    bankAccountTypes: ItemGroup[] = bankAccountTypes;
    domesticBankCodes: ItemGroup[] = domesticsBankCode;
    selectedBankAccountType: ItemGroup = new ItemGroup( " ", undefined );
    selectedDomesticBankCode: ItemGroup = domesticsBankCode[0];
    bankPassbookImage: ImageFileModel = new ImageFileModel;
    env = env;

    isLoading: boolean = false;
    isFailed: boolean = false;
    isOtherBank: boolean = false;

    accountTabPath = AccountTabPath;
    defaultBankPassbookImage = DEFAULT_IMAGE;
    hasBankAccountTypeChildren: boolean = false;
    hasDomesticBankCode: boolean = false;
    notFoundText: string = this.localizationService.localize( 'Not found bank name' );
    readonly ACCOUNT_NUMBER_LABEL = this.env.isBankPassbookEnabled ? this.localizationService.localize( 'Account number' ) : this.localizationService.localize( 'Account number (or IBAN)' );
    readonly DOMESTIC_CODE_MAX_LENGTH = 4;

    constructor( private router: Router, private bankAccountService: BankAccountService,
        private currencyService: CurrencyService,
        private localizationService: LocalizationService ) { }

    ngOnInit() {
        this.isLoading = true;
        forkJoin( [
        this.bankAccountService.listBank(),
        this.currencyService.getAvailableCurrencies()] ).subscribe( data => {
            this.bankAccountService.bankAccount$.subscribe( bankAccount => {
                this.bankAccount = bankAccount;
            })
            const currencies = data[1];
            this.currencies = currencies .map(currency=> new ItemGroup(`${currency.code} - ${currency.name}`, currency.code ));
            this.selectedCurrency = new ItemGroup( " ", undefined );
            if ( this.bankAccount.currency ) {
                const availableCurrency = this.currencies.find(currency => currency.value == this.bankAccount.currency.code)
                this.selectedCurrency = availableCurrency ? availableCurrency : this.selectedCurrency;
            }
            const banks = data[0];
            this.banks = banks.map(bank => new ItemGroup(otherBank.name == bank.name ?
                    this.localizationService.localize( bank.name ) : bank.name, bank.value));
            this.selectedBank = new ItemGroup( " ", undefined );
            if ( this.bankAccount.bankId ) {
                const availableBank = this.banks.find(bank => bank.value == this.bankAccount.bankId);
                this.selectedBank = availableBank ? availableBank : this.selectedBank;
            }
            this.selectedBankAccountType = new ItemGroup( " ", undefined );
            if ( this.bankAccount.accountType ) {
                const availableBankAccountType = this.bankAccountTypes.find(bankAccountType => bankAccountType.name == this.bankAccount.accountType);
                this.selectedBankAccountType = availableBankAccountType ? availableBankAccountType : this.selectedBankAccountType;
            }

            this.checkOtherBank();

            this.isLoading = false;
        }, error => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    onBankChanged( selectedBank: any ) {
        this.selectedBank = selectedBank;
        this.checkOtherBank();
    }

    onBankAccountTypeChanged( selectedBankAccountType: ItemGroup ) {
        this.selectedBankAccountType = selectedBankAccountType;
    }

    onCurrencyChanged( selectedCurrency: ItemGroup ) {
        this.selectedCurrency = selectedCurrency;
        this.bankAccount.currency = new Currency(
            String( this.selectedCurrency.value ), String( this.selectedCurrency.name ) );
    }

    checkOtherBank() {
        this.isOtherBank = ( this.selectedBank.value == otherBank.value );
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;

        this.bankAccount.bankId = Number( this.selectedBank.value );
        this.bankAccount.bankName = this.isOtherBank ? this.bankAccount.bankName : this.selectedBank.name;
        this.bankAccount.accountType = this.selectedBankAccountType.name;

        this.bankAccountService.updateBankAccount( this.prepareFormData() ).subscribe(
            ( isBankAccountUpdated: boolean ) => {
                if ( isBankAccountUpdated ) {
                    this.router.navigate( [this.accountTabPath.bankAccount] );
                    this.bankAccountService.reloadBankAccountAfterUpdate();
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

    cancel() {
        this.router.navigate( [this.accountTabPath.bankAccount] );
    }

    onDomesticBankCodeChanged(event: Item) {
        this.hasDomesticBankCode = event.value !== 0;
    }
}

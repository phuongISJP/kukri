import {Component, HostListener, Inject, OnInit, ViewChild} from '@angular/core';
import {Router} from '@angular/router';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {
    AccountTabPath,
    AlertsService,
    BankAccount,
    BankAccountService,
    bankAccountTypes,
    cancelUpdatePopupConfig,
    Currency,
    CurrencyService,
    DEFAULT_IMAGE,
    domesticsBankCode,
    ImageFileModel,
    ItemGroup,
    LocalizationService,
    otherBank,
    PopupConfiguration,
    idCardIcon
} from '../../../../shared';
import {env} from '../../../../../environments/environment';
import {NgForm} from "@angular/forms";
import {CanComponentDeactivate, FormGuard} from "../../../../shared/guards/form.guard";
import {OtpGuard} from '../../../../shared/guards/otp.guard';
import { AppState } from '../../../../store/app.state';
import { Store } from '@ngrx/store';
import { selectAccountSettingChecking } from '../../../../store/selectors/account.selectors';
import { loadAccountSettingChecking } from '../../../../store/actions/account.actions';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

@Component( {
    templateUrl: 'update-bank-account.component.html',
    styleUrls: ['update-bank-account.component.scss']
} )

export class UpdateBankAccountComponent implements OnInit, CanComponentDeactivate{
    @ViewChild( 'editBankAccountForm', {static: true} ) editBankAccountForm: NgForm;
    env = env;
    readonly ACCOUNT_NUMBER_LABEL = this.env.isBankPassbookEnabled ? 'Account Number' : 'Account number (or IBAN)';
    protected readonly BankAccount = BankAccount;
    bankAccount: BankAccount = new BankAccount();

    banks: ItemGroup[] = [];
    selectedBank: ItemGroup = new ItemGroup( " ", undefined );
    currencies: ItemGroup[] = [];
    selectedCurrency: ItemGroup = new ItemGroup( " ", undefined );

    bankAccountTypes: ItemGroup[] = bankAccountTypes;
    selectedBankAccountType: ItemGroup = new ItemGroup( " ", undefined );
    selectedDomesticBankCodeType: ItemGroup = domesticsBankCode[0];
    bankPassbookImage: ImageFileModel = new ImageFileModel;

    isLoading: boolean = false;
    isFailed: boolean = false;
    isOtherBank: boolean = false;

    accountTabPath = AccountTabPath;
    defaultBankPassbookImage = DEFAULT_IMAGE;
    hasDomesticBankCode: boolean = false;
    bankAccountIsRequired: boolean = false;
    cancelPopupConfiguration = new PopupConfiguration();
    isShowCancelConfirmationPopup: boolean = false;
    targetUrl: string | null;
    currency: string = "";
    isMobile: boolean = false;
    idCardIcon = idCardIcon;
    protected readonly window = window;

    constructor(
        private router: Router,
        private bankAccountService: BankAccountService,
        private currencyService: CurrencyService,
        private localizationService: LocalizationService,
        private alertService: AlertsService,
        private formGuard: FormGuard,
        private otpGuard: OtpGuard,
        private store: Store<AppState>,
        @Inject(MAT_DIALOG_DATA) public data: BankAccount,
        public dialogRef: MatDialogRef<UpdateBankAccountComponent>
    ) {}

    ngOnInit() {
        this.isLoading = true;
        this.isMobile = this.window.innerWidth < 768;
        this.store.select(selectAccountSettingChecking).subscribe((response) => {
            this.bankAccountIsRequired = !response.isBankAccountValid;
        });
        forkJoin( [
        this.bankAccountService.listBank(),
        this.currencyService.getAvailableCurrencies()] ).subscribe( data => {
            this.bankAccountService.bankAccount$.subscribe(bankAccount => {
                this.bankAccount = bankAccount;
            }, () => this.handleErrors());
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

            this.checkOtherBank(this.selectedBank);

            this.isLoading = false;
        }, () => {
            this.isFailed = true;
            this.isLoading = false;
        } );
    }

    onBankChanged( selectedBank: any) {
        this.editBankAccountForm.form.markAsDirty();
        this.selectedBank.value = selectedBank.value;
        this.checkOtherBank(selectedBank);
    }

    onBankAccountTypeChanged(selectedBankAccountType: ItemGroup) {
        this.editBankAccountForm.form.markAsDirty();
        this.selectedBankAccountType = selectedBankAccountType;
    }

    onCurrencyChanged( selectedCurrency: ItemGroup ) {
        this.editBankAccountForm.form.markAsDirty();
        this.selectedCurrency = selectedCurrency;
        this.bankAccount.currency = new Currency(
            String( this.selectedCurrency.value ), String( this.selectedCurrency.name ) );
    }

    onDomesticBankCodeChanged(event: ItemGroup) {
        this.editBankAccountForm.form.markAsDirty();
        this.selectedDomesticBankCodeType = event;
        if ( event.value === 0) {
            this.hasDomesticBankCode = false;
            this.bankAccount.domesticBankCode = '';
        } else {
            this.hasDomesticBankCode = true;
        }
    }

    checkOtherBank(selectedBank : any) {
        this.isOtherBank =  selectedBank.value == otherBank.value;
        if ( this.isOtherBank ) {
            this.bankAccount.bankName = '';
        } else {
            this.bankAccount.bankName = selectedBank.name;
        }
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
                    this.isLoading = false;
                    this.editBankAccountForm.form.markAsPristine();
                    this.store.dispatch( loadAccountSettingChecking() );
                    this.showSuccessAlert();
                    this.dialogRef.close(this.bankAccount);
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
        this.editBankAccountForm.form.markAsDirty();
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

    cancelUpdate() {
        if (this.editBankAccountForm.dirty) {
            this.preparePopup();
        } else {
            this.dialogRef.close();
        }
    }

    canDeactivate(): boolean {
        this.setTargetUrl();
        if (this.editBankAccountForm.dirty) {
            this.preparePopup();
        } else {
            return true;
        }
    }

    confirmCancel(isConfirmed: boolean) {
        if (isConfirmed) {
            this.editBankAccountForm.form.markAsPristine();
            this.dialogRef.close();
        }
        this.isShowCancelConfirmationPopup = false;
    }

    private preparePopup() {
        this.isShowCancelConfirmationPopup = true;
        this.cancelPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.cancelPopupConfiguration.actionConfirmationButtonClass = 'text-center';
        this.cancelPopupConfiguration.title = this.localizationService.localize( cancelUpdatePopupConfig.title );
        this.cancelPopupConfiguration.message = this.localizationService.localize( cancelUpdatePopupConfig.message );
        this.cancelPopupConfiguration.actionCancellationButtonName = this.localizationService.localize( cancelUpdatePopupConfig.cancelButtonText );
        this.cancelPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize( cancelUpdatePopupConfig.confirmButtonText );
    }

    showSuccessAlert() {
        this.alertService.showSuccess(this.localizationService.localize('Bank account is updated successfully'));
    }

    setTargetUrl() {
        this.targetUrl = this.formGuard.getTargetUrl();
    }

    handleErrors() {
        this.isFailed = true;
        this.isLoading = false;
        this.otpGuard.isValidOtp = false;
        this.otpGuard.canActivate();
        this.router.navigate([this.accountTabPath.otpVerification]);
    }

    @HostListener('window:beforeunload', ['$event']) unloadNotification($event: any) {
        if (this.editBankAccountForm.dirty) {
            $event.preventDefault();
            $event.returnValue = true;
        }
    }
}

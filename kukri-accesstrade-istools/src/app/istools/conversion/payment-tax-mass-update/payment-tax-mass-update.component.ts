import { Component } from '@angular/core';
import {BaseUpdateComponent} from '../base-update.component';
import {
  CampaignService,
  conversionLocalizationMessages, conversionPermissions,
  conversionPopupActionsButtonClass,
  conversionPopupActionsButtonName,
  conversionPopupTitleOptions,
  ConversionService,
  conversionUpdateConfirmParamNames,
  conversionUpdateMessages,
  CountryService,
  defaultPopupActionsButtonName,
  LocalizationService,
  MomentService,
  MonthlyClosureService,
  PaymentTaxMassUpdateConditions,
  PermissionService,
  PopupConfiguration,
  StaffAccountService
} from '../../../shared';

@Component({
  selector: 'app-payment-tax-mass-update',
  templateUrl: './payment-tax-mass-update.component.html',
  styleUrls: [
    './payment-tax-mass-update.component.scss'
  ]
})

export class PaymentTaxMassUpdateComponent extends BaseUpdateComponent {
  email: string = "";
  isShowEmailCheckPopup: boolean = false;
  isShowConfirmPopup: boolean = false;
  isShowFailPopup: boolean = false;
  isShowSuccessPopup: boolean = false;
  files: File[] = [];
  conversionCount: number = 0;
  hasPermission: boolean = false;
  errorMessage: string = '';
  conditions = new PaymentTaxMassUpdateConditions();
  emailCheckPopupConfiguration = new PopupConfiguration();
  confirmPopupConfiguration = new PopupConfiguration();
  failPopupConfiguration = new PopupConfiguration();
  successPopupConfiguration = new PopupConfiguration();

  constructor( protected campaignService: CampaignService,
               protected countryService: CountryService,
               protected momentService: MomentService,
               protected monthlyClosureService: MonthlyClosureService,
               protected permissionService: PermissionService,
               protected staffAccountService: StaffAccountService,
               private conversionService: ConversionService,
               protected localizationService: LocalizationService, ) {
    super( campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService );
  }

  ngOnInit(): void {
    this.permissionService.hasTaxMassUpdatePermission( ).subscribe(
        res => {
          if(res === false) {
            this.errorMessage = conversionPermissions.noPermissions;
          } else {
            this.hasPermission = true;
          }
        },
        error => {
          this.errorMessage = error.error.errorMessage;
        }
    );
  }

  closeEmailCheckPopup() {
    this.isShowEmailCheckPopup = false;
  }

  closeFailPopup() {
    this.isShowFailPopup = false;
  }

  closeSuccessPopup() {
    this.isShowSuccessPopup = false;
  }

  confirmProcess( isConfirmed: boolean ) {
    if ( isConfirmed ) {
      this.isShowConfirmPopup = false;
      this.conversionService.paymentTaxMassUpdate( this.conditions ).subscribe(
          success => {
            this.setSuccessPopupConfiguration()
          },
          error => {
            this.isFailed = true;
            this.setFailPopupConfiguration( error );
          });
    } else {
      this.isShowConfirmPopup = false;
    }
  }

  paymentTaxRegister(): void {
    this.conditions.uploadedFile = this.files[0];
    this.staffAccountService.getEmail().subscribe(
        ( email: string ) => {
          if ( email ) {
            this.email = email;
            this.setConfirmPopupConfiguration();
          } else {
            this.setEmailCheckPopupConfigurationBase();
          }
        },
        error => {
          this.isFailed = true;
        });
  }

  setSuccessPopupConfiguration() {
    this.successPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
    this.successPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
    this.successPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
    this.successPopupConfiguration.isActionConfirmationButtonLeft = false;
    this.successPopupConfiguration.messageWithInnerHtml = conversionUpdateMessages.registerSuccessMessage;
    this.isShowSuccessPopup = true;
  }

  setConfirmPopupConfiguration() {
    this.confirmPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
    this.confirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
    this.confirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
    this.confirmPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
    this.confirmPopupConfiguration.isActionConfirmationButtonLeft = false;
    const message: { [key: string]: number | string } = {};
    message[conversionUpdateConfirmParamNames.email] = this.email;
    message[conversionUpdateConfirmParamNames.conversionCount] = this.conversionCount;
    this.localizationService.localizeWithParameters( conversionLocalizationMessages.registerConfirmMessage, message ).subscribe(
        ( localizedString: string ) => {
          this.isShowConfirmPopup = true;
          this.confirmPopupConfiguration.messageWithInnerHtml = localizedString;
        }
    );
  }

  onFileChange(event) {
    this.conversionCount = 0;
    this.files = event.target.files;
    if ( this.files.length > 0 ) {
      let fileReader: FileReader = new FileReader();
      fileReader.onloadend = ( e ) => {
        const csvContents = fileReader.result.toString().split( '\n' );
        for ( let i = 1; i < csvContents.length; i++ ) {
          if ( csvContents[i] && csvContents[i].trim().length > 0 ) {
            this.conversionCount++;
          }
        }
      };
      fileReader.readAsText( this.files[0] );
    }
  }
}

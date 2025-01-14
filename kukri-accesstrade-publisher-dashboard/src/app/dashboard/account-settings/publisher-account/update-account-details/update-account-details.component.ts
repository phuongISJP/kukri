import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {
    addPhotoIcon,
    AlertsService,
    cancelUpdatePopupConfig,
    CorporateAccount,
    CountryService,
    DateRangePickerService,
    genderTypes,
    idCardIcon,
    ImageFileModel,
    IndividualAccount,
    ItemGroup,
    LocalizationService,
    MomentService,
    pdfIcon,
    PopupConfiguration,
    PublisherAccountService
} from '../../../../shared';
import { env } from '../../../../../environments/environment';
import { NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { selectAccountError, selectGetAccountLoading } from '../../../../store/selectors/account.selectors';
import { Subscription } from 'rxjs/Subscription';
import { selectIsLegacyPublisherIdentificationDataEnabled } from '../../../../store/selectors/country.selectors';
import { AppState } from '../../../../store/app.state';


@Component( {
    templateUrl: 'update-account-details.component.html',
    styleUrls: ['update-account-details.component.scss']
} )

export class UpdateAccountDetailsComponent implements OnInit, OnDestroy {
    @ViewChild( 'idCardImageInput', { static: false } ) uploadIdCardImage: ElementRef;
    @ViewChild( 'npwpImageInput', { static: false } ) uploadNpwpImage: ElementRef;
    @ViewChild( 'pkpImageInput', { static: false } ) uploadPkpImage: ElementRef;
    @ViewChild( 'corporateForm', { static: false } ) corporateForm: NgForm;
    @ViewChild( 'individualForm', { static: false } ) individualForm: NgForm;

    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading = false;
    isFailed = false;
    isUploaded = false;

    pkpImage = new ImageFileModel();
    npwpImage = new ImageFileModel();
    idCardImage = new ImageFileModel();


    genderTypes4Selector: ItemGroup[] = genderTypes;
    selectedGenderType: ItemGroup = new ItemGroup();
    isLegacyPublisherIdentificationDataEnabled: boolean = false;
    protected readonly env = env;
    accountType: string;
    isIndividual: boolean;
    birthday: string;
    datePicker: any;
    cancelPopupConfiguration = new PopupConfiguration();
    isShowCancelConfirmationPopup = false;
    acceptedFileTypes = '.jpg,.jpeg,.png,.gif,.bmp, application/pdf';
    pdfIcon = pdfIcon;
    idCardIcon = idCardIcon;
    addPhotoIcon = addPhotoIcon;
    subscription: Subscription[] = [];

    constructor( protected router: Router,
                 protected publisherAccountService: PublisherAccountService,
                 protected countryService: CountryService,
                 protected momentService: MomentService,
                 protected dateRangePickerService: DateRangePickerService,
                 protected localizationService: LocalizationService,
                 protected alertService: AlertsService,
                 protected store: Store<AppState>
    ) {
    }

    ngOnInit() {
        this.subscription.push(
            this.store.select( selectIsLegacyPublisherIdentificationDataEnabled ).subscribe(
                enabled => this.isLegacyPublisherIdentificationDataEnabled = enabled
            )
        );
        this.subscription.push(
            this.store.select( selectGetAccountLoading ).subscribe( loading => this.isLoading = loading )
        );

        this.subscription.push(
            this.store.select( selectAccountError ).subscribe( error => this.isFailed = error )
        );
    }

    ngOnDestroy() {
        this.subscription.forEach( subscription => subscription.unsubscribe() );
    }

    onGenderChanged( selectedGenderType: ItemGroup ) {
        this.individualForm.form.markAsDirty();
        this.selectedGenderType = selectedGenderType;
    }

    uploadImage( event, imageFile: ImageFileModel ) {
        if ( event.target.files && event.target.files[0] ) {
            const reader = new FileReader();
            imageFile.imageEncodedData = (<FileReader> event.target).result as string;
            imageFile.fileDetail = event.target.files[0];
            const fileExtension = imageFile.fileDetail.name.split( '.' ).pop().toLowerCase();
            imageFile.isPdf = fileExtension === 'pdf';
            reader.onload = ( event ) => {
                imageFile.imageEncodedData = (<FileReader> event.target).result as string;
                if ( this.individualForm ) {
                    this.individualForm.form.markAsDirty();
                }
                if ( this.corporateForm ) {
                    this.corporateForm.form.markAsDirty();
                }
            };
            reader.readAsDataURL( event.target.files[0] );
        }
    }

    onDateSelected( date ) {
        this.individualForm.form.markAsDirty();
        this.birthday = this.momentService.formatDate( date.start );
    }

    protected createAccountFormData( account: (CorporateAccount | IndividualAccount) ): FormData {
        const formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( account ) );
        formData.append( '_content_type', 'application/json' );
        if ( this.pkpImage.imageEncodedData ) {
            formData.append( 'pkpImage', this.pkpImage.fileDetail, this.pkpImage.fileDetail.name );
        }
        if ( this.npwpImage.imageEncodedData ) {
            formData.append( 'npwpImage', this.npwpImage.fileDetail, this.npwpImage.fileDetail.name );
        }
        if ( this.idCardImage.fileDetail ) {
            formData.append( 'idCardImage', this.idCardImage.fileDetail, this.idCardImage.fileDetail.name );
        }
        return formData;
    }

    handleIdCardImageChange( event: { preventDefault: any; } ) {
        event.preventDefault();
        this.uploadIdCardImage.nativeElement.value = '';
        this.uploadIdCardImage.nativeElement.click();
    }

    handleNpwpImageChange( event: { preventDefault: any; } ) {
        event.preventDefault();
        this.uploadNpwpImage.nativeElement.value = '';
        this.uploadNpwpImage.nativeElement.click();
    }

    handlePkpImageChange( event: { preventDefault: any; } ) {
        event.preventDefault();
        this.uploadPkpImage.nativeElement.value = '';
        this.uploadPkpImage.nativeElement.click();
    }

    preparePopupConfiguration() {
        this.isShowCancelConfirmationPopup = true;
        this.cancelPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.cancelPopupConfiguration.actionConfirmationButtonClass = 'text-center';
        this.cancelPopupConfiguration.title = this.localizationService.localize( cancelUpdatePopupConfig.title );
        this.cancelPopupConfiguration.message = this.localizationService.localize( cancelUpdatePopupConfig.message );
        this.cancelPopupConfiguration.actionCancellationButtonName = this.localizationService.localize( cancelUpdatePopupConfig.cancelButtonText );
        this.cancelPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize( cancelUpdatePopupConfig.confirmButtonText );
    }

    checkFilePdf( link: string ) {
        return link && link.toLowerCase().endsWith( '.pdf' );
    }

    showSuccessAlert() {
        this.alertService.showSuccess( this.localizationService.localize( 'Profile is updated successfully' ) );
    }
}

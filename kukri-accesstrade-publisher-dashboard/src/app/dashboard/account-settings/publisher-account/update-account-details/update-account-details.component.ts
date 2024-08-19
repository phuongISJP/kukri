import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {
    AccountTabPath,
    accountTypes,
    AlertsService,
    cancelUpdatePopupConfig,
    CorporateAccount,
    CountryService,
    DateRangePickerService,
    genderTypes,
    ImageFileModel,
    IndividualAccount,
    ItemGroup,
    LocalizationService,
    MomentService,
    PopupConfiguration,
    PublisherAccountService
} from '../../../../shared';
import * as moment from 'moment';
import { env } from '../../../../../environments/environment';
import { NgForm } from '@angular/forms';
import { AppState } from '../../../../store/app.state';
import { Store } from '@ngrx/store';
import { selectAccountDetails } from '../../../../store/selectors/account.selectors';
import { loadAccountDetails } from '../../../../store/actions/account.actions';


@Component({
    templateUrl: 'update-account-details.component.html',
    styleUrls: ['update-account-details.component.scss']
})

export class UpdateAccountDetailsComponent implements OnInit {
    @ViewChild('idCardImageInput', {static: false}) uploadIdCardImage: ElementRef;
    @ViewChild('npwpImageInput', {static: false}) uploadNpwpImage: ElementRef;
    @ViewChild('pkpImageInput', {static: false}) uploadPkpImage: ElementRef;
    @ViewChild('corporateForm', {static: false}) corporateForm: NgForm;
    @ViewChild('individualForm', {static: false}) individualForm: NgForm;

    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading: boolean = true;
    isFailed: boolean = false;
    isUploaded: boolean = false;

    pkpImage: ImageFileModel;
    npwpImage: ImageFileModel;
    idCardImage: ImageFileModel;


    genderTypes4Selector: ItemGroup[] = genderTypes;
    selectedGenderType: ItemGroup = new ItemGroup();
    isLegacyPublisherIdentificationDataEnabled: boolean = false;
    env = env;
    accountType: string;
    isIndividual: boolean;
    birthday: string;
    datePicker: any;
    defaultImage: string = "../../assets/images/default-img.svg";
    pdfImage: string = "../../assets/images/pdf.svg";
    cancelPopupConfiguration = new PopupConfiguration();
    isShowCancelConfirmationPopup: boolean = false;
    acceptedFileTypes = ".jpg,.jpeg,.png,.gif,.bmp, application/pdf";

    constructor(private router: Router,
                private publisherAccountService: PublisherAccountService,
                private countryService: CountryService,
                private momentService: MomentService,
                private dateRangePickerService: DateRangePickerService,
                private localizationService: LocalizationService,
                private alertService: AlertsService,
                private store: Store<AppState>
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.idCardImage = new ImageFileModel();
        this.pkpImage = new ImageFileModel();
        this.npwpImage = new ImageFileModel();
        this.store.select( selectAccountDetails ).subscribe( ( account  ) => {
                this.accountType = account.accountType;
                if (accountTypes.INDIVIDUAL == accountTypes[this.accountType]
                    || accountTypes.OVERSEAS_INDIVIDUAL == accountTypes[this.accountType]
                    || accountTypes.INFLUENCER == accountTypes[this.accountType]
                ) {
                    this.individual = account as IndividualAccount;
                    this.birthday = this.individual.birthday;
                    this.isIndividual = true;
                    this.initDatePicker();
                    for (const genderType4Selector of this.genderTypes4Selector) {
                        if (this.individual.gender == genderType4Selector.name) {
                            this.selectedGenderType = genderType4Selector;
                            break;
                        }
                    }
                } else {
                    this.corporate = account as CorporateAccount;
                    this.isIndividual = false;
                    this.countryService.isLegacyPublisherIdentificationDataEnabled().subscribe(
                        (isLegacyPublisherIdentificationDataEnabled: boolean) => {
                            this.isLegacyPublisherIdentificationDataEnabled = isLegacyPublisherIdentificationDataEnabled;
                        }
                    );
                }
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    initDatePicker() {
        if (this.birthday == null) {
            this.birthday = this.momentService.getDateToday();
        }
        this.datePicker = this.dateRangePickerService.generateDateSinglePickerOptions(this.birthday);
    }

    onGenderChanged(selectedGenderType: ItemGroup) {
        this.selectedGenderType = selectedGenderType;
    }

    uploadImage(event, imageFile: ImageFileModel) {
        if (event.target.files && event.target.files[0]) {
            const reader = new FileReader();
            imageFile.imageEncodedData = (<FileReader>event.target).result as string;
            imageFile.fileDetail = event.target.files[0];
            const fileExtension = imageFile.fileDetail.name.split('.').pop().toLowerCase();
            imageFile.isPdf = fileExtension === 'pdf';
            reader.onload = (event) => {
                imageFile.imageEncodedData = (<FileReader>event.target).result as string;
                this.individualForm.form.markAsDirty();
            };
            reader.readAsDataURL(event.target.files[0]);
        }
    }

    individualSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.individual.gender = this.selectedGenderType.name;
        this.individual.birthday = moment(this.birthday).format("YYYY-MM-DD");
        this.publisherAccountService.updateIndividual(this.createAccountFormData(this.individual)).subscribe(
            result => {
                this.showSuccessAlert();
                this.router.navigate([AccountTabPath.profile]);
                this.isUploaded = true;
                this.store.dispatch(loadAccountDetails());
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    corporateSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.publisherAccountService.updateCorporate(this.createAccountFormData(this.corporate)).subscribe(
            result => {
                this.showSuccessAlert();
                this.router.navigate([AccountTabPath.profile]);
                this.store.dispatch(loadAccountDetails());
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    onDateSelected(date) {
        this.birthday = this.momentService.formatDate(date.start);
    }

    private createAccountFormData(account: (CorporateAccount | IndividualAccount)): FormData {
        let formData: FormData = new FormData();
        formData.append('_content', JSON.stringify(account));
        formData.append('_content_type', 'application/json');
        if (this.pkpImage.imageEncodedData != undefined) {
            formData.append('pkpImage', this.pkpImage.fileDetail, this.pkpImage.fileDetail.name);
        }
        if (this.npwpImage.imageEncodedData != undefined) {
            formData.append('npwpImage', this.npwpImage.fileDetail, this.npwpImage.fileDetail.name);
        }
        if (this.idCardImage.fileDetail != undefined) {
            formData.append('idCardImage', this.idCardImage.fileDetail, this.idCardImage.fileDetail.name);
        }
        return formData;
    }

    handleIdCardImageChange(event) {
        event.preventDefault();
        this.uploadIdCardImage.nativeElement.value = '';
        this.uploadIdCardImage.nativeElement.click();
    }

    handleNpwpImageChange(event) {
        event.preventDefault();
        this.uploadNpwpImage.nativeElement.value = '';
        this.uploadNpwpImage.nativeElement.click();
    }

    handlePkpImageChange(event) {
        event.preventDefault();
        this.uploadPkpImage.nativeElement.value = '';
        this.uploadPkpImage.nativeElement.click();
    }

    confirmCancel($event: boolean) {
        if ($event) {
            this.router.navigate([AccountTabPath.profile]);
        } else {
            this.isShowCancelConfirmationPopup = false;
        }
    }

    handleCancelUpdate() {
        if (this.individualForm.form.dirty) {
            this.preparePopupConfiguration();
        } else {
            this.router.navigate([AccountTabPath.profile]);
        }
    }

    handleCompanyCancelUpdate() {
        if (this.corporateForm.form.dirty) {
            this.preparePopupConfiguration();
        } else {
            this.router.navigate([AccountTabPath.profile]);
        }
    }

    preparePopupConfiguration() {
        this.isShowCancelConfirmationPopup = true;
        this.cancelPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.cancelPopupConfiguration.actionConfirmationButtonClass = 'text-center'
        this.cancelPopupConfiguration.title = this.localizationService.localize(cancelUpdatePopupConfig.title);
        this.cancelPopupConfiguration.message = this.localizationService.localize(cancelUpdatePopupConfig.message);
        this.cancelPopupConfiguration.actionCancellationButtonName = this.localizationService.localize(cancelUpdatePopupConfig.cancelButtonText);
        this.cancelPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize(cancelUpdatePopupConfig.confirmButtonText);
    }

    checkFilePdf(link: string) {
        return link && link.toLowerCase().endsWith(".pdf");
    }

    showSuccessAlert() {
        this.alertService.showSuccess(this.localizationService.localize('Profile is updated successfully'));
    }
}

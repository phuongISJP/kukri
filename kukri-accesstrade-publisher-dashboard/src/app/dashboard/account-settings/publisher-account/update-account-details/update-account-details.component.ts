import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
    IndividualAccount,
    CorporateAccount,
    ItemGroup,
    ImageFileModel
} from '../../../../shared/models';
import { accountTypes, genderTypes, countryCodes } from '../../../../shared/constants';
import {
    PublisherAccountService,
    DateRangePickerService,
    MomentService
} from '../../../../shared/services';
import * as moment from 'moment';
import { TranslateService } from 'ng2-translate';
import { env, countrySpecificConfiguration } from "../../../../../environments/environment";


@Component({
    templateUrl : "update-account-details.component.html"
})

export class UpdateAccountDetailsComponent {
    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading: boolean = true;
    isFailed: boolean = false;

    pkpImage: ImageFileModel;
    npwpImage: ImageFileModel;
    idCardImage: ImageFileModel;
    bankPassbookImage: ImageFileModel;

    genderTypes4Selector: ItemGroup[] = genderTypes;
    selectedGenderType: ItemGroup = new ItemGroup();

    accountType: string;
    isIndividual: boolean;
    countryCode: string = env.countryCode;
    countryCodes = countryCodes;
    countrySpecificConfiguration = countrySpecificConfiguration;
    birthday: string;
    
    datePicker: any;

    constructor( private router: Router,
            private publisherAccountService: PublisherAccountService,
            private momentService: MomentService,
            private dateRangePickerService: DateRangePickerService,
            private translate: TranslateService
    ) {}

    ngOnInit() {
        this.isLoading = true;
        this.idCardImage = new ImageFileModel();
        this.bankPassbookImage = new ImageFileModel();
        this.pkpImage = new ImageFileModel();
        this.npwpImage = new ImageFileModel();

        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.accountType = account.accountType;
                if (accountTypes.INDIVIDUAL == accountTypes[this.accountType]) {
                    this.individual = account;
                    this.birthday = this.individual.birthday;
                    this.isIndividual = true;
                    this.initDatePicker();
                    for (let genderType4Selector of this.genderTypes4Selector) {
                        if (this.individual.gender == genderType4Selector.name) {
                            this.selectedGenderType = genderType4Selector;
                            break;
                        }
                    }
                } else {
                    this.corporate = account;
                    this.isIndividual = false;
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
    
    uploadImage( event, imageFile: ImageFileModel) {
        if (event.target.files && event.target.files[0]) {
            let reader = new FileReader();
            imageFile.imageEncodedData = event.target.result;
            imageFile.fileDetail = event.target.files[0];
            reader.onload = (event: FileReaderEvent) => {
                imageFile.imageEncodedData = event.target.result;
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
                    this.router.navigate(['/dashboard/account-settings/publisher-account/show']);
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
                    this.router.navigate(['/dashboard/account-settings/publisher-account/show']);
                }, error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
        );
    }
    
    onDateSelected( date ) {
        this.birthday = this.momentService.formatDate(date.start);
    }

    private createAccountFormData(account: (CorporateAccount | IndividualAccount)): FormData{
        let formData: FormData = new FormData();
        formData.append('_content', JSON.stringify(account));
        formData.append('_content_type', 'application/json');
        if (this.pkpImage.imageEncodedData != undefined) {
            formData.append('pkpImage', this.pkpImage.fileDetail, this.pkpImage.fileDetail.name);
        }
        if (this.npwpImage.imageEncodedData != undefined) {
            formData.append('npwpImage', this.npwpImage.fileDetail, this.npwpImage.fileDetail.name);
        }
        if (this.idCardImage.fileDetail != undefined){
            formData.append("idCardImage", this.idCardImage.fileDetail, this.idCardImage.fileDetail.name);
        }
        if (this.bankPassbookImage.fileDetail != undefined){
            formData.append("bankPassbookImage", this.bankPassbookImage.fileDetail, this.bankPassbookImage.fileDetail.name);
        }
        return formData;
    }

}

interface FileReaderEventTarget extends EventTarget {
    result:string
}

interface FileReaderEvent extends Event {
    target: FileReaderEventTarget;
    getMessage():string;
}
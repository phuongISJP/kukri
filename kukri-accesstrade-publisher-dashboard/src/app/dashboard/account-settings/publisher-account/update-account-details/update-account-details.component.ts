import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IndividualAccount, CorporateAccount, ItemGroup, Item, ImageFileModel } from '../../../../shared/models';
import { accountTypes, genderTypes, countryCodes } from '../../../../shared/constants';
import { PublisherAccountService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { env } from '../../../../../environments/environment';
import * as moment from 'moment';
import { TranslateService } from 'ng2-translate';


@Component({
    templateUrl : "update-account-details.component.html"
})

export class UpdateAccountDetailsComponent {
    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading: boolean = true;
    isFailed: boolean = false;

    pkpImageFile: File;
    pkpImageName: string;
    pkpImagePath: string;
    npwpImageFile: File;
    npwpImageName: string;
    npwpImagePath: string;

    idCardImage: ImageFileModel;
    passbookImage: ImageFileModel;

    genderTypes4Selector: ItemGroup[] = genderTypes;
    selectedGenderType: ItemGroup = new ItemGroup();

    accountType: string;
    isIndividual: boolean;
    countryCode: string = env.countryCode;
    countryCodes = countryCodes;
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
        this.passbookImage = new ImageFileModel();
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
    
    uploadPkpImage(event) {
        if (event.target.files && event.target.files[0]) {
            var reader = new FileReader();
            var file:File = event.target.files[0];
            this.pkpImagePath = event.target.result;
            this.pkpImageFile = file;
            this.pkpImageName = file.name;
            reader.onload = (event: FileReaderEvent) => {
                this.pkpImagePath = event.target.result;
            }
            reader.readAsDataURL(event.target.files[0]);
        }
    }
    
    uploadNpwpImage(event) {
        if (event.target.files && event.target.files[0]) {
            var reader = new FileReader();
            var file:File = event.target.files[0];
            this.npwpImageFile = file;
            this.npwpImageName = file.name;
            reader.onload = (event: FileReaderEvent) => {
                this.npwpImagePath = event.target.result;
            }
            reader.readAsDataURL(event.target.files[0]);
        }
    }

    uploadPassbookImage(event) {
        if (event.target.files && event.target.files[0]) {
            let reader = new FileReader();
            this.passbookImage.imageEncodedData = event.target.result;
            this.passbookImage.fileDetail = event.target.files[0];
            reader.onload = (event: FileReaderEvent) => {
                this.passbookImage.imageEncodedData = event.target.result;
            };
            reader.readAsDataURL(event.target.files[0]);
        }
    }

    uploadIDCardImage(event) {
        if (event.target.files && event.target.files[0]) {
            let reader = new FileReader();
            this.idCardImage.imageEncodedData = event.target.result;
            this.idCardImage.fileDetail = event.target.files[0];
            reader.onload = (event: FileReaderEvent) => {
                this.idCardImage.imageEncodedData = event.target.result;
            };
            reader.readAsDataURL(event.target.files[0]);
        }
    }


    individualSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.individual.gender = this.selectedGenderType.name;
        this.individual.birthday = moment(this.birthday).format("YYYY-MM-DD");
        this.publisherAccountService.updateIndividual(this.createIndividualFormData()).subscribe(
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
        this.publisherAccountService.updateCorporate(this.createFormData()).subscribe(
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
    
    private createFormData(): FormData {
        let formData = new FormData;
        formData.append('_content', JSON.stringify(this.corporate));
        formData.append('_content_type', 'application/json');
        if (this.pkpImageFile != undefined) {
            formData.append('pkpImage', this.pkpImageFile, this.pkpImageName);
        }
        if (this.npwpImageFile != undefined) {
            formData.append('npwpImage', this.npwpImageFile, this.npwpImageName);
        }

        return formData;
    }

    private createIndividualFormData(): FormData{
        let formData: FormData = new FormData();
        formData.append('_content', JSON.stringify(this.individual));
        formData.append('_content_type', 'application/json');
        if (this.idCardImage.fileDetail != undefined){
            formData.append("idCardImage", this.idCardImage.fileDetail, this.idCardImage.fileDetail.name);
        }
        if (this.passbookImage.fileDetail != undefined){
            formData.append("passbookImage", this.passbookImage.fileDetail, this.passbookImage.fileDetail.name);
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
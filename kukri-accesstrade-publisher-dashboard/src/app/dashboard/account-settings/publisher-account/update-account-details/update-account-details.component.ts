import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IndividualAccount, CorporateAccount, ItemGroup, Item } from '../../../../shared/models';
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

    individualSubmit() {
        this.isFailed = false;
        this.isLoading = true;
        this.individual.gender = this.selectedGenderType.name;
        this.individual.birthday = moment(this.birthday).format("YYYY-MM-DD");
        this.publisherAccountService.updateIndividual(this.individual).subscribe(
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
}

interface FileReaderEventTarget extends EventTarget {
    result:string
}

interface FileReaderEvent extends Event {
    target: FileReaderEventTarget;
    getMessage():string;
}
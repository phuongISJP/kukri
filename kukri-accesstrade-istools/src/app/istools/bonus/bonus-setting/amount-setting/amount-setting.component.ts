import {Component, EventEmitter, Input, Output} from "@angular/core";
import {AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {BonusSettingDetails} from "../../../../shared";

@Component({
    selector: 'at-amount-setting',
    templateUrl: './amount-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss', 'amount-setting.component.scss']
})

export class AmountSettingComponent {
    @Input() maxItems = 5;
    @Input() bonusSettingId: number = 1;
    @Input() bonusSettingDetails: BonusSettingDetails;
    @Output() settingConfig = new EventEmitter<any>();
    bonusesForm: FormGroup;
    displayColumns = ['Amount Greater Than or Equal To', 'Amount Less Than', 'Publisher Bonus', 'AT Bonus', 'Merchant Agent Bonus', 'Publisher Agent Bonus', 'Actions']
    formControlNames = ['amountGreaterThanEqual', 'amountLessThan', 'publisherBonus', 'atBonus', 'merchantAgentBonus', 'publisherAgentBonus']
    tempValues = [];

    constructor(
        private fb: FormBuilder,
    ) {
        this.initForm()
    }

    ngOnInit() {
//append bonusSettingDetails to form
        console.log('this.bonusSettingDetails', this.bonusSettingDetails)
        if (this.bonusSettingDetails) this.addAmountLevel()
    }

    get amountLevels() {
        return this.bonusesForm.get('amountLevels') as FormArray;
    }


    initForm() {
        this.bonusesForm = this.fb.group({
            amountLevels: this.fb.array([
                this.fb.group({
                    amountGreaterThanEqual: new FormControl(0, [Validators.required]),
                    amountLessThan: new FormControl(0),
                    publisherBonus: new FormControl(0, [Validators.required]),
                    atBonus: new FormControl(0, [Validators.required]),
                    merchantAgentBonus: new FormControl(0, [Validators.required]),
                    publisherAgentBonus: new FormControl(0, [Validators.required]),
                })
            ])
        });
    }

    isValid(): boolean {
        const currentControl = this.amountLevels.controls[this.amountLevels.length - 1];
        const currentValues = currentControl.value;
        for (const key in currentValues) {
            if (currentValues.hasOwnProperty(key) && !currentValues[key]) {
                return false;
            }
        }
        return true;
    }

    addControl() {
        const isValid = this.isValid();
        if (isValid && this.amountLevels.length <= this.maxItems) {
            const control = this.fb.group({
                amountGreaterThanEqual: new FormControl(0, [Validators.required]),
                amountLessThan: new FormControl(0),
                publisherBonus: new FormControl(0, [Validators.required]),
                atBonus: new FormControl(0, [Validators.required]),
                merchantAgentBonus: new FormControl(0, [Validators.required]),
                publisherAgentBonus: new FormControl(0, [Validators.required])
            });
            if (this.amountLevels.length > 0) {
                this.amountLevels.controls[this.amountLevels.length - 1].markAsPristine();
                this.tempValues.push(this.amountLevels.controls[this.amountLevels.length - 1].value);
                this.settingConfig.emit(this.tempValues);
            }
            this.settingConfig.emit(this.tempValues);
            this.amountLevels.push(control);
        }

    }

    removeControl(index) {
        this.amountLevels.removeAt(index);
        this.tempValues.splice(index, 1);
        this.settingConfig.emit(this.tempValues);
    }

    onTab(event, index) {
        if (event.keyCode === 9 && index === this.amountLevels.length - 1) {
            this.addControl();
        }
    }

    submitForm() {

        if (this.bonusesForm.valid) {
            console.log('this.bonusesForm.value', this.bonusesForm.value)
        } else {
            console.log('Vui lòng nhập đầy đủ thông tin')
        }
        this.addControl();
    }


    amountGreaterThanEqual(control: AbstractControl): { [key: string]: any } | null {
        if (control instanceof FormGroup) {
            const amountGreaterThanEqual = control.get('amountGreaterThanEqual').value;
            const amountLessThan = control.get('amountLessThan').value;
            if (amountLessThan && amountLessThan <= amountGreaterThanEqual) {
                return {'invalidAmounts': true};
            }
            return null;
        } else {
            return null;
        }
    }

    onInputChange($event: Event, index: number) {
        const formGroup = this.amountLevels.at(index);
        formGroup.markAsDirty();
    }

    confirmChange(index: number) {
        const formGroup = this.amountLevels.at(index);
        const isValid = formGroup.valid;
        if (isValid) {
            this.tempValues[index] = this.amountLevels.controls[index].value;
            console.log('new', this.tempValues[index])
            this.settingConfig.emit(this.tempValues)
            formGroup.markAsPristine();
        } else {
            console.log('Vui lòng nhập đầy đủ thông tin')
        }
    }

    cancelChange(index: number) {
        const formGroup = this.amountLevels.at(index);
        this.amountLevels.controls[index].patchValue(this.tempValues[index]);
        formGroup.markAsPristine();
    }

    private addAmountLevel() {
        if (this.bonusSettingDetails.settings.length > 0) {
            this.amountLevels.removeAt(0)
            this.bonusSettingDetails.settings.forEach((item, index) => {
                this.amountLevels.push(this.fb.group({
                    amountGreaterThanEqual: new FormControl(item.greaterThanEqual, [Validators.required]),
                    amountLessThan: new FormControl(item.lessThan),
                    publisherBonus: new FormControl(item.publisherBonus, [Validators.required]),
                    atBonus: new FormControl(item.atBonus, [Validators.required]),
                    merchantAgentBonus: new FormControl(item.merchantAgentBonus, [Validators.required]),
                    publisherAgentBonus: new FormControl(item.publisherAgentBonus, [Validators.required]),
                }));
            });
            this.addControl();
            this.tempValues = this.bonusSettingDetails.settings;
            this.settingConfig.emit(this.tempValues);
        }
    }
}


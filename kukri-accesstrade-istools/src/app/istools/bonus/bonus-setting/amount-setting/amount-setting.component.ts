import {Component, EventEmitter, Input, Output} from "@angular/core";
import {AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {addBonusSettingTableHeader, BonusSettingDetails, bonusSettingFormControlName} from "../../../../shared";
import {TAB} from "@angular/cdk/keycodes";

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
    @Output() scrollToBottom = new EventEmitter<any>();
    bonusesForm: FormGroup;
    displayColumns = [
        addBonusSettingTableHeader.amountGreaterThanEqualTo,
        addBonusSettingTableHeader.amountLessThan,
        addBonusSettingTableHeader.publisherBonus,
        addBonusSettingTableHeader.atBonus,
        addBonusSettingTableHeader.merchantAgentBonus,
        addBonusSettingTableHeader.publisherAgentBonus,
        addBonusSettingTableHeader.actions
    ]
    formControlNames = [
        bonusSettingFormControlName.greaterThanEqual,
        bonusSettingFormControlName.lessThan,
        bonusSettingFormControlName.publisherBonus,
        bonusSettingFormControlName.atBonus,
        bonusSettingFormControlName.merchantAgentBonus,
        bonusSettingFormControlName.publisherAgentBonus
    ]
    tempValues = [];

    AMOUNT_LEVELS: string = bonusSettingFormControlName.amountLevels;

    constructor(
        private fb: FormBuilder,
    ) {
        this.initForm()
    }

    ngOnInit() {
        if (this.bonusSettingDetails) this.addAmountLevel()
    }

    get amountLevels() {
        return this.bonusesForm.get(this.AMOUNT_LEVELS) as FormArray;
    }


    initForm() {
        this.bonusesForm = this.fb.group({
            amountLevels: this.fb.array([
                this.fb.group({
                    [bonusSettingFormControlName.greaterThanEqual]: new FormControl(0, [Validators.required]),
                    [bonusSettingFormControlName.lessThan]: new FormControl(''),
                    [bonusSettingFormControlName.publisherBonus]: new FormControl(0, [Validators.required]),
                    [bonusSettingFormControlName.atBonus]: new FormControl(0, [Validators.required]),
                    [bonusSettingFormControlName.merchantAgentBonus]: new FormControl(0, [Validators.required]),
                    [bonusSettingFormControlName.publisherAgentBonus]: new FormControl(0, [Validators.required]),
                })
            ])
        });
    }

    isValid(): boolean {
        const currentControl = this.amountLevels.controls[this.amountLevels.length - 1];
        const currentValues = currentControl.value;
        for (const key in currentValues) {
            if (currentValues.hasOwnProperty(key) && key !== bonusSettingFormControlName.lessThan && (currentValues[key] === null || currentValues[key] === undefined || currentValues[key] === '')) {
                return false;
            }
        }
        return true;
    }

    addControl() {
        const isValid = this.isValid();
        if (isValid && this.amountLevels.length <= this.maxItems) {
            const control = this.fb.group({
                [bonusSettingFormControlName.greaterThanEqual]: new FormControl(0, [Validators.required]),
                [bonusSettingFormControlName.lessThan]: new FormControl(''),
                [bonusSettingFormControlName.publisherBonus]: new FormControl(0, [Validators.required]),
                [bonusSettingFormControlName.atBonus]: new FormControl(0, [Validators.required]),
                [bonusSettingFormControlName.merchantAgentBonus]: new FormControl(0, [Validators.required]),
                [bonusSettingFormControlName.publisherAgentBonus]: new FormControl(0, [Validators.required])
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
        if (event.keyCode === TAB && index === this.amountLevels.length - 1) {
            this.addControl();
        }
    }

    submitForm() {
        if (this.bonusesForm.valid) {
            this.amountLevels.controls[this.amountLevels.length - 1].markAsPristine();
            this.addControl();
            this.scrollToBottom.emit();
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
            this.settingConfig.emit(this.tempValues)
            formGroup.markAsPristine();
        } else {
            return;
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
                    greaterThanEqual: new FormControl(item.greaterThanEqual, [Validators.required]),
                    lessThan: new FormControl(item.lessThan),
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


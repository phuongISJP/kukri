import {Component, EventEmitter, Output} from "@angular/core";
import {AbstractControl, FormArray, FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'at-amount-setting',
    templateUrl: './amount-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss', 'amount-setting.component.scss']
})

export class AmountSettingComponent {
    @Output() bonusSettingData = new EventEmitter<any>();
    bonusesForm: FormGroup;
    displayColumns = ['Amount Greater Than or Equal To', 'Amount Less Than', 'Publisher Bonus', 'AT Bonus', 'Merchant Agent Bonus', 'Publisher Agent Bonus', 'Actions']
    formControlNames = ['amountGreaterThanEqual', 'amountLessThan', 'publisherBonus', 'atBonus', 'merchantAgentBonus', 'publisherAgentBonus']
    maxItems = 6;
    tempValues = [];

    constructor(private fb: FormBuilder) {
        this.initForm()
    }

    ngOnInit() {

    }

    get bonusesArray() {
        return this.bonusesForm.get('bonusesArray') as FormArray;
    }

    initForm() {
        this.bonusesForm = this.fb.group({
            bonusesArray: this.fb.array([
                this.fb.group({
                    amountGreaterThanEqual: ['', Validators.required],
                    amountLessThan: [''],
                    publisherBonus: ['', Validators.required],
                    atBonus: ['', Validators.required],
                    merchantAgentBonus: ['', Validators.required],
                    publisherAgentBonus: ['', Validators.required]
                })
            ])
        }, {validator: this.amountGreaterThanEqual.bind(this, this.bonusesForm)});
    }

    isValid(): boolean {
        const currentControl = this.bonusesArray.controls[this.bonusesArray.length - 1];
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
        if (isValid && this.bonusesArray.length < this.maxItems) {
            const control = this.fb.group({
                amountGreaterThanEqual: ['', Validators.required],
                amountLessThan: [''],
                publisherBonus: ['', Validators.required],
                atBonus: ['', Validators.required],
                merchantAgentBonus: ['', Validators.required],
                publisherAgentBonus: ['', Validators.required]
            });
            //assign value to tempValues if it is not empty
            if (this.bonusesArray.length > 0) {
                this.tempValues.push(this.bonusesArray.controls[this.bonusesArray.length - 1].value);
                this.bonusSettingData.emit(this.tempValues);
            }
            this.bonusSettingData.emit(this.tempValues);
            this.bonusesArray.push(control);
        }

    }

    removeControl(index) {
        this.bonusesArray.removeAt(index);
        this.tempValues.splice(index, 1);
        this.bonusSettingData.emit(this.tempValues);
    }

    onTab(event, index) {
        if (event.keyCode === 9 && index === this.bonusesArray.length - 1) {
            this.addControl();
        }
    }

    submitForm() {

        if (this.bonusesForm.valid) {
            console.log(this.bonusesForm.value)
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
}


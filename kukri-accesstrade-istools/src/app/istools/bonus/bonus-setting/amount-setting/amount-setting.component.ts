import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import {
    addBonusSettingTableHeader,
    AlertService,
    BonusSettingDetails,
    bonusSettingFormControlName,
    numberRegex,
    Permissions,
    PermissionService,
    Settings
} from '../../../../shared';
import { TAB } from '@angular/cdk/keycodes';
import {
    lessThanInvalidKey,
    LessThanValidator
} from '../../../../shared/custom-validators/less-than.validator';
import { forkJoin } from 'rxjs';

@Component( {
    selector: 'at-amount-setting',
    templateUrl: './amount-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss', 'amount-setting.component.scss']
} )

export class AmountSettingComponent implements OnInit {

    get amountLevels() {
        return this.bonusesForm.get( this.AMOUNT_LEVELS ) as FormArray;
    }

    constructor(
        private alertService: AlertService,
        protected permissionService: PermissionService,
    ) {
        this.initForm();
    }
    @Input() maxItems = 5;
    @Input() bonusSettingId: number;
    @Input() bonusSettingDetails: BonusSettingDetails;
    @Output() settingConfig = new EventEmitter<Settings[]>();
    @Output() scrollToBottom = new EventEmitter<any>();
    @Output() formInvalid = new EventEmitter<boolean>();
    bonusesForm: FormGroup;
    displayColumns = [
        addBonusSettingTableHeader.amountGreaterThanEqualTo,
        addBonusSettingTableHeader.amountLessThan,
        addBonusSettingTableHeader.publisherBonus,
        addBonusSettingTableHeader.atBonus,
        addBonusSettingTableHeader.merchantAgentBonus,
        addBonusSettingTableHeader.publisherAgentBonus,
        addBonusSettingTableHeader.actions
    ];
    formControlNames = [
        bonusSettingFormControlName.greaterThanEqual,
        bonusSettingFormControlName.lessThan,
        bonusSettingFormControlName.publisherBonus,
        bonusSettingFormControlName.atBonus,
        bonusSettingFormControlName.merchantAgentBonus,
        bonusSettingFormControlName.publisherAgentBonus
    ];
    tempValues: Settings[] = [];
    hasDeleteBonusPermission = false;
    hasUpsertBonusPermission = false;
    isLessThanInvalid = false;

    AMOUNT_LEVELS: string = bonusSettingFormControlName.amountLevels;

    duplicateIndexes: number[] = [];

    ngOnInit() {
        if ( this.bonusSettingDetails ) {
            this.addAmountLevel();
        }
        this.bonusesForm.valueChanges.subscribe( ( value ) => {
            if ( value && value.amountLevels.length > 0 ) {
                const controls = value.amountLevels.map( ( _: any, index: number ) => {
                    return this.amountLevels.at( index ).get( bonusSettingFormControlName.lessThan );
                } );
                this.isLessThanInvalid = controls.some( item => item.errors && item.errors[lessThanInvalidKey]);
            }
            this.formInvalid.emit( this.bonusesForm.invalid || this.bonusesForm.dirty );
        } );
        
        forkJoin([this.permissionService.hasPermission( Permissions.upsertBonus ),
                  this.permissionService.hasPermission( Permissions.deleteBonus )
              ]).subscribe(([hasUpsertBonusPermission, hasDeleteBonusPermission]) =>{
                  this.hasUpsertBonusPermission = hasUpsertBonusPermission;
                  this.hasDeleteBonusPermission = hasDeleteBonusPermission;
              });
    }

    initControl() {
        return new FormGroup( {
            [bonusSettingFormControlName.greaterThanEqual]: new FormControl( 0, [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.lessThan]: new FormControl( null, [Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.publisherBonus]: new FormControl( 0, [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.atBonus]: new FormControl( 0, [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.merchantAgentBonus]: new FormControl( 0, [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.publisherAgentBonus]: new FormControl( 0, [Validators.required, Validators.pattern( numberRegex )] ),
        }, {
            validators: LessThanValidator.validate( bonusSettingFormControlName.greaterThanEqual, bonusSettingFormControlName.lessThan )
        } );
    }

    private initForm() {
        this.bonusesForm = new FormGroup( {
            amountLevels: new FormArray( [this.initControl()] )
        } );
    }

    isValid(): boolean {
        const currentControl = this.amountLevels.controls[this.amountLevels.length - 1];
        const currentValues = currentControl.value;
        for ( const key in currentValues ) {
            if ( currentValues.hasOwnProperty( key ) && key
                !== bonusSettingFormControlName.lessThan
                && (currentValues[key] === null || currentValues[key] === undefined || currentValues[key] === '') ) {
                return false;
            }
        }
        return true;
    }

    addControl() {
        const isValid = this.isValid();
        if ( isValid && this.amountLevels.length <= this.maxItems ) {
            const currentControl = this.amountLevels.controls[this.amountLevels.length - 1];
            for ( const key in currentControl.value ) {
                if ( currentControl.value.hasOwnProperty( key ) ) {
                    currentControl.value[key] = Number( currentControl.value[key] );
                }
            }
            const nextControl = this.initControl();
            if ( this.amountLevels.length > 0 ) {
                currentControl.markAsPristine();
                this.tempValues.push( { ...currentControl.value, bonusSettingDetailsId: 0 } );
            }
            this.checkDuplicateSettings(this.tempValues);
            this.settingConfig.emit( this.tempValues );
            this.amountLevels.push( nextControl );
        }
    }

    removeControl( index: number ) {
        if ( this.amountLevels.length > 2 ) {
            this.amountLevels.removeAt( index );
            this.tempValues.splice( index, 1 );
            this.settingConfig.emit( this.tempValues );
            this.checkDuplicateSettings(this.tempValues);
        } else {
            this.alertService.showError( 'At least 1 setting is required' );
        }
    }

    onTab( event: { keyCode: any; }, index: number ) {
        if ( event.keyCode === TAB && index === this.amountLevels.length - 1 ) {
            this.addControl();
        }
    }

    submitForm() {
        if ( this.bonusesForm.valid ) {
            this.amountLevels.controls[this.amountLevels.length - 1].markAsPristine();
            this.addControl();
            this.scrollToBottom.emit();
        }
    }

    onInputChange( index: number ) {
        const formControl = this.amountLevels.at( index );
        formControl.markAsDirty();
    }

    confirmChange( index: number ) {
        const formGroup = this.amountLevels.at( index );
        const isValid = formGroup.valid;
        if ( isValid ) {
            const currentValue = this.amountLevels.controls[index].value;
            const currentBonusSettingDetailsId = (this.bonusSettingDetails
                && this.bonusSettingDetails.settings[index].bonusSettingDetailsId) || 0;
            this.tempValues[index] = {
                ...currentValue,
                bonusSettingDetailsId: currentBonusSettingDetailsId,
            };
            this.settingConfig.emit(this.tempValues);
            formGroup.markAsPristine();
            this.checkDuplicateSettings(this.tempValues);
        } else {
            return;
        }
    }

    cancelChange( index: number ) {
        const formGroup = this.amountLevels.at( index );
        this.amountLevels.controls[index].patchValue( this.tempValues[index] );
        formGroup.markAsPristine();
        this.formInvalid.emit(this.bonusesForm.invalid);
        this.checkDuplicateSettings(this.tempValues);
    }

    private addAmountLevel() {
        if ( this.bonusSettingDetails.settings.length > 0 ) {
            this.amountLevels.removeAt( 0 );
            this.bonusSettingDetails.settings.forEach( ( item, index ) => {
                this.amountLevels.push( new FormGroup( {
                    greaterThanEqual: new FormControl( item.greaterThanEqual, [Validators.required] ),
                    lessThan: new FormControl( item.lessThan ),
                    publisherBonus: new FormControl( item.publisherBonus, [Validators.required] ),
                    atBonus: new FormControl( item.atBonus, [Validators.required] ),
                    merchantAgentBonus: new FormControl( item.merchantAgentBonus, [Validators.required] ),
                    publisherAgentBonus: new FormControl( item.publisherAgentBonus, [Validators.required] ),
                } ) );
            } );
            this.addControl();
            this.tempValues = this.bonusSettingDetails.settings;
            this.settingConfig.emit( this.tempValues );
        }
    }

    private checkDuplicateSettings( settings: Settings[] ): void {
        this.duplicateIndexes = [];
        this.duplicateIndexes = settings.reduce((acc, setting, i) => {
            settings.slice(i + 1).forEach((otherSetting, j) => {
                if (this.areSettingsEqual(setting, otherSetting)) {
                    if (!acc.includes(i)) { acc.push(i); }
                    if (!acc.includes(i + j + 1)) { acc.push(i + j + 1); }
                }
            });
            return acc;
        }, []);
        this.setDuplicateError();
        this.formInvalid.emit( this.duplicateIndexes.length > 0 );
    }

    private areSettingsEqual( a: Settings, b: Settings ): boolean {
        return Object.keys( a )
            .filter( key => key !== 'bonusSettingDetailsId' )
            .every( key => Number( a[key] ) === Number( b[key] ) );
    }

    private setDuplicateError() {
        this.amountLevels.controls.forEach( ( control, index ) => {
            if ( this.duplicateIndexes.includes( index ) ) {
                control.setErrors( { duplicate: true } );
            } else {
                const errors = control.errors;
                if ( errors && errors.duplicate ) {
                    delete errors.duplicate;
                    control.setErrors( Object.keys( errors ).length ? errors : null );
                }
            }
        } );
    }
}


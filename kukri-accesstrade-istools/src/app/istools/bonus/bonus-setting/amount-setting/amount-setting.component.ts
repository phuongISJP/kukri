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
    Settings, SharedFunctions
} from '../../../../shared';
import {
    lessThanInvalidKey,
    LessThanValidator
} from '../../../../shared/custom-validators/less-than.validator';
import { forkJoin } from 'rxjs';
import {
    greaterThanZeroValidator
} from '../../../../shared/custom-validators/greater-than-zero.validator';
import { map } from 'rxjs/operators';

@Component( {
    selector: 'at-amount-setting',
    templateUrl: './amount-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss', 'amount-setting.component.scss']
} )

export class AmountSettingComponent implements OnInit {

    get amountLevels() {
        return this.bonusesForm.get( this.AMOUNT_LEVELS ) as FormArray;
    }

    get lastSettingLevel() {
        return this.amountLevels.controls[this.amountLevels.length - 1];
    }


    @Input() maxItems = 5;
    @Input() bonusSettingId: number;
    @Input() bonusSettingDetails: BonusSettingDetails;
    @Input() editMode = false;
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
    hasDeleteBonusPermission = false;
    hasUpsertBonusPermission = false;
    isLessThanInvalid = false;

    AMOUNT_LEVELS: string = bonusSettingFormControlName.amountLevels;
    overlapIndexes: number[] = [];
    invalidLessThanValueMessage = `<b>Amount Less Than</b> must be greater than <b>Amount Greater Than or Equal To</b>`;
    missingLessThanValueMessage = `Should set <b>Amount Less Than</b> value for previous setting before add new one`;
    isMissingLessThanValue = false;

    protected readonly bonusSettingFormControlName = bonusSettingFormControlName;

    constructor(
        private alertService: AlertService,
        protected permissionService: PermissionService,
    ) {
        this.initForm();
    }

    ngOnInit() {
        this.addAmountLevel();
        this.bonusesForm.valueChanges.pipe(
            map( value => value.amountLevels )
        ).subscribe( ( value ) => {
            if ( value && value.length > 0 ) {
                const controls = value.map( ( _: any, index: number ) => {
                    return this.amountLevels.at( index ).get( bonusSettingFormControlName.lessThan );
                } );
                this.isLessThanInvalid = controls.some( item => item.errors && item.errors[lessThanInvalidKey] );
            }
            this.formInvalid.emit( this.amountLevels.invalid );
            this.settingConfig.emit( this.amountLevels.value );
        } );

        forkJoin( [this.permissionService.hasPermission( Permissions.upsertBonus ),
            this.permissionService.hasPermission( Permissions.deleteBonus )
        ] ).subscribe( ( [hasUpsertBonusPermission, hasDeleteBonusPermission] ) => {
            this.hasUpsertBonusPermission = hasUpsertBonusPermission;
            this.hasDeleteBonusPermission = hasDeleteBonusPermission;
        } );
    }

    initControl() {
        return new FormGroup( {
            [bonusSettingFormControlName.bonusSettingDetailsId]: new FormControl( 0 ),
            [bonusSettingFormControlName.greaterThanEqual]: new FormControl( null,
                [Validators.required, Validators.pattern( numberRegex ), greaterThanZeroValidator()] ),
            [bonusSettingFormControlName.lessThan]: new FormControl( null,
                [Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.publisherBonus]: new FormControl( 0,
                [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.atBonus]: new FormControl( 0,
                [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.merchantAgentBonus]: new FormControl( 0,
                [Validators.required, Validators.pattern( numberRegex )] ),
            [bonusSettingFormControlName.publisherAgentBonus]: new FormControl( 0,
                [Validators.required, Validators.pattern( numberRegex )] ),
        }, {
            validators:
                [LessThanValidator.validate( bonusSettingFormControlName.greaterThanEqual, bonusSettingFormControlName.lessThan )]
        } );
    }

    private initForm() {
        this.bonusesForm = new FormGroup( {
            amountLevels: new FormArray( [this.initControl()] )
        } );
    }

    isValidToAddMore(): boolean {
        if ( this.amountLevels.length > 0 ) {
            const previousControl = this.lastSettingLevel;
            const previousLessThan = previousControl.get( bonusSettingFormControlName.lessThan ).value;
            if ( Number( previousLessThan ) === 0 ) {
                this.isMissingLessThanValue = true;
                return false;
            } else {
                if ( previousControl.errors ) {
                    const { required, ...otherErrors } = previousControl.errors;
                    previousControl.setErrors( Object.keys( otherErrors ).length ? otherErrors : null );
                }
                this.isMissingLessThanValue = false;
            }
        }
        return true;
    }

    addControl() {
        if ( this.amountLevels.length <= this.maxItems ) {
            const previousControl = this.lastSettingLevel;
            const newControl = this.initControl();
            previousControl.markAsPristine();
            this.amountLevels.push( newControl );
            this.updateGreaterThanEqual();
            if ( this.checkOverlapSettings( this.amountLevels.value ) ) {
                return;
            }
            this.settingConfig.emit( this.amountLevels.value );
        }
    }

    removeControl( index: number ) {
        if ( this.amountLevels.length > 1 ) {
            this.amountLevels.removeAt( index );
            this.updateGreaterThanEqual();
            if ( this.checkOverlapSettings( this.amountLevels.value ) ) {
                return;
            }
            this.settingConfig.emit( this.amountLevels.value );
        } else {
            this.alertService.showError( 'At least 1 setting is required' );
        }
    }

    addMoreSetting() {
        if ( this.isValidToAddMore() ) {
            this.addControl();
            this.scrollToBottom.emit();
        }
    }

    onInputChange( index: number, formControlName: string ) {
        const formControl = this.amountLevels.at( index );
        formControl.markAsDirty();
        const nextRankSetting = this.amountLevels.at( index + 1 );
        if ( formControlName === bonusSettingFormControlName.lessThan && nextRankSetting ) {
            const currentLessThan = this.amountLevels.at( index ).value.lessThan;
            if ( currentLessThan > 0 ) {
                nextRankSetting.get( bonusSettingFormControlName.greaterThanEqual ).setValue( Number( currentLessThan ) );
            }
        }
    }

    private addAmountLevel() {
        if ( this.bonusSettingDetails && this.bonusSettingDetails.settings.length > 0 ) {
            this.bonusSettingDetails.settings.forEach( ( item, index ) => {
                const control = new FormGroup( {
                    bonusSettingDetailsId: new FormControl( item.bonusSettingDetailsId ),
                    greaterThanEqual: new FormControl( item.greaterThanEqual,
                        [Validators.required, Validators.pattern( numberRegex ), greaterThanZeroValidator()] ),
                    lessThan: new FormControl( item.lessThan,
                        [Validators.pattern( numberRegex )] ),
                    publisherBonus: new FormControl( item.publisherBonus,
                        [Validators.required, Validators.pattern( numberRegex )] ),
                    atBonus: new FormControl( item.atBonus,
                        [Validators.required, Validators.pattern( numberRegex )] ),
                    merchantAgentBonus: new FormControl( item.merchantAgentBonus,
                        [Validators.required, Validators.pattern( numberRegex )] ),
                    publisherAgentBonus: new FormControl( item.publisherAgentBonus,
                        [Validators.required, Validators.pattern( numberRegex )] ),
                }, {
                    validators: LessThanValidator.validate( bonusSettingFormControlName.greaterThanEqual,
                        bonusSettingFormControlName.lessThan )
                } );
                if ( index === 0 ) {
                    this.amountLevels.setControl( index, control );
                } else {
                    this.amountLevels.push( control );
                }
            } );
            this.lastSettingLevel.markAsPristine();
            this.settingConfig.emit( this.amountLevels.value );
        }
    }

    private updateGreaterThanEqual() {
        const lastIndex = this.amountLevels.length - 1;
        this.amountLevels.controls.forEach( ( _, index ) => {
            if ( index < lastIndex ) {
                const currentLessThanValue = Number( this.amountLevels.at( index ).get( bonusSettingFormControlName.lessThan ).value );
                this.amountLevels.at( index + 1 ).get( bonusSettingFormControlName.greaterThanEqual ).setValue( currentLessThanValue );
                if ( this.amountLevels.at( index + 1 ) ) {
                    this.amountLevels.at( index + 1 )
                        .get( bonusSettingFormControlName.greaterThanEqual ).setValue( currentLessThanValue );
                }
            }
        } );
    }

    private checkOverlapSettings( settings: Settings[] ): boolean {
        if ( settings.length <= 1 ) {
            return;
        }
        this.overlapIndexes = [];
        this.overlapIndexes = settings.reduce( ( acc, setting, i ) => {
            settings.slice( i + 1 ).forEach( ( otherSetting, j ) => {
                if ( this.haveOverlaps( setting, otherSetting ) ) {
                    if ( !acc.includes( i ) ) {
                        acc.push( i );
                    }
                    if ( !acc.includes( i + j + 1 ) ) {
                        acc.push( i + j + 1 );
                    }
                }
            } );
            return acc;
        }, [] );
        this.setOverlapError();
        this.formInvalid.emit( this.overlapIndexes.length > 0 );
        return this.overlapIndexes.length > 0;
    }

    private haveOverlaps( prev: Settings, current: Settings, ): boolean {
        return prev.lessThan !== null && current.lessThan !== null &&
            Number( prev.lessThan ) > Number( current.greaterThanEqual );
    }

    private setOverlapError() {
        this.amountLevels.controls.forEach( ( control, index ) => {
            if ( this.overlapIndexes.includes( index ) ) {
                control.setErrors( { overlaps: true } );
            } else {
                const errors = control.errors;
                if ( errors && errors.overlaps ) {
                    delete errors.overlaps;
                    control.setErrors( Object.keys( errors ).length ? errors : null );
                }
            }
        } );
    }
}


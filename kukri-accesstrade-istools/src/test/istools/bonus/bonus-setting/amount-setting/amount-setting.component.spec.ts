import { inject, TestBed } from '@angular/core/testing';
import {
    AlertService,
    AmountSettingComponent,
    bonusSettingFormControlName,
    conversionUpdateRankSettingTableHeader,
    PermissionService
} from '../../../../../app';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import {
    lessThanInvalidKey
} from '../../../../../app/shared/custom-validators/less-than.validator';
import { Observable, of } from 'rxjs';
import lessThan = conversionUpdateRankSettingTableHeader.lessThan;

class MockAlertService {
    showError() {
    }
}

class MockPermissionService {
    hasPermission( permissionName: string ): Observable<any> {
        return of( null );
    }
}

describe( 'AmountSettingComponent Test', () => {
    let underTest: AmountSettingComponent;
    const mockAlertService = new MockAlertService();
    const mockPermissionService = new MockPermissionService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                {provide: AlertService, useValue: mockAlertService},
                {provide: PermissionService, useValue: mockPermissionService}
            ]
        } );
    } );

    beforeEach( inject( [AlertService, PermissionService],
        ( alertService: AlertService, permissionService: PermissionService ) => {
            underTest = new AmountSettingComponent( alertService, permissionService );
            underTest.bonusesForm = new FormGroup( {
                amountLevels: new FormArray( [
                    new FormGroup( {
                        greaterThanEqual: new FormControl( null, [Validators.required] ),
                        lessThan: new FormControl( null, [Validators.required] ),
                        publisherBonus: new FormControl( null, [Validators.required] ),
                        atBonus: new FormControl( null, [Validators.required] ),
                        merchantAgentBonus: new FormControl( null, [Validators.required] ),
                        publisherAgentBonus: new FormControl( null, [Validators.required] )
                    } )
                ] )
            } );
        } ) );

    it( 'Method ngOnInit SHOULD set form errors and emit formInvalid WHEN lessThan control has lessThanInvalidKey error', () => {
        // given
        underTest.bonusesForm = new FormGroup({
            amountLevels: new FormArray( [new FormGroup( {
                lessThan: new FormControl( null, [Validators.required] ),
            })])
        });
        const index = 0;
        const amountLevels = underTest.bonusesForm.get('amountLevels') as FormArray;
        const control = amountLevels.at(index).get(bonusSettingFormControlName.lessThan);
        control.setErrors({ [lessThanInvalidKey]: true });
        underTest.bonusesForm.markAsDirty();
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValues(of(true), of(true));
        spyOn(underTest.formInvalid, 'emit');

        // when
        underTest.ngOnInit();
        underTest.bonusesForm.updateValueAndValidity();

        // then
        expect(underTest.isLessThanInvalid).toBeTruthy();
        expect(underTest.formInvalid.emit).toHaveBeenCalledWith(true);
        expect( underTest.hasUpsertBonusPermission ).toBeTruthy();
        expect( underTest.hasDeleteBonusPermission ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD remove form errors WHEN lessThan control does not have lessThanInvalidKey error', () => {
        // given
        underTest.bonusesForm = new FormGroup({
            amountLevels: new FormArray( [new FormGroup( {
                lessThan: new FormControl( null, [Validators.required] ),
            })])
        });
        const index = 0;
        const amountLevels = underTest.bonusesForm.get('amountLevels') as FormArray;
        const control = amountLevels.at(index).get(bonusSettingFormControlName.lessThan);
        control.setErrors(null);
        spyOn(underTest.formInvalid, 'emit');

        // when
        underTest.ngOnInit();
        underTest.bonusesForm.updateValueAndValidity();

        // then
        expect(underTest.formInvalid.emit).toHaveBeenCalledWith(false);
        expect(underTest.isLessThanInvalid).toBeFalsy();
    } );

    it('Method isValidToAddMore SHOULD return true WHEN amountLevels is empty', () => {
        // given
        underTest.bonusesForm = new FormGroup({
            amountLevels: new FormArray([])
        });

        // when
        const result = underTest.isValidToAddMore();

        // then
        expect(result).toBeTruthy();
    });

    it('Method isValidToAddMore SHOULD return false WHEN previous lessThan is 0', () => {
        // given
        const amountLevels = underTest.bonusesForm.get('amountLevels') as FormArray;
        amountLevels.at(0).patchValue({
            greaterThanEqual: 1,
            lessThan: 0,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        });

        // when
        const result = underTest.isValidToAddMore();

        // then
        expect(result).toBeFalsy();
        expect(underTest.isMissingLessThanValue).toBeTruthy();
    });

    it('Method isValidToAddMore SHOULD return true WHEN previous lessThan is greater than 0 and no errors', () => {
        // given
        const amountLevels = underTest.bonusesForm.get('amountLevels') as FormArray;
        amountLevels.at(0).patchValue({
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        });

        // when
        const result = underTest.isValidToAddMore();

        // then
        expect(result).toBeTruthy();
        expect(underTest.isMissingLessThanValue).toBeFalsy();
    });

    it('Method isValidToAddMore SHOULD return true WHEN previous lessThan is greater than 0 and has other errors', () => {
        // given
        const amountLevels = underTest.bonusesForm.get('amountLevels') as FormArray;
        const control = amountLevels.at(0);
        control.patchValue({
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        });
        control.setErrors({ required: true, customError: true });

        // when
        const result = underTest.isValidToAddMore();

        // then
        expect(result).toBeTruthy();
        expect(control.errors).toEqual({ customError: true });
        expect(underTest.isMissingLessThanValue).toBeFalsy();
    });

    it('Method addControl SHOULD add a new control WHEN the form is valid and max items not exceeded', () => {
        // given
        spyOn(underTest.settingConfig, 'emit').and.stub();
        const initialLength = underTest.amountLevels.length;
        underTest.amountLevels.at(0).patchValue({
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        });

        // when
        underTest.addControl();

        // then
        expect(underTest.amountLevels.length).toBe(initialLength + 1);
        expect(underTest.settingConfig.emit).toHaveBeenCalledWith(jasmine.any(Array));
    });

    it('Method addControl SHOULD not add a new control WHEN max items are exceeded', () => {
        // given
        spyOn(underTest.settingConfig, 'emit').and.stub();
        underTest.maxItems = 1;
        underTest.amountLevels.at(0).patchValue({
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        });

        // when
        underTest.addControl();
        underTest.bonusesForm.updateValueAndValidity();

        // then
        expect(underTest.amountLevels.length).toBe(2);
        expect(underTest.settingConfig.emit).toHaveBeenCalled();
    });

    it('Method removeControl SHOULD remove control and emit updated settings WHEN more than 1 control exists', () => {
        // given
        underTest.bonusesForm = new FormGroup({
            amountLevels: new FormArray([
                new FormGroup({
                    greaterThanEqual: new FormControl(1),
                    lessThan: new FormControl(2),
                    publisherBonus: new FormControl(3),
                    atBonus: new FormControl(4),
                    merchantAgentBonus: new FormControl(5),
                    publisherAgentBonus: new FormControl(6)
                }),
                new FormGroup({
                    greaterThanEqual: new FormControl(7),
                    lessThan: new FormControl(8),
                    publisherBonus: new FormControl(9),
                    atBonus: new FormControl(10),
                    merchantAgentBonus: new FormControl(11),
                    publisherAgentBonus: new FormControl(12)
                })
            ])
        });
        spyOn(underTest.settingConfig, 'emit').and.stub();

        // when
        underTest.removeControl(0);

        // then
        expect(underTest.amountLevels.length).toBe(1);
        expect(underTest.settingConfig.emit).toHaveBeenCalledWith(underTest.amountLevels.value);
    });

    it('Method removeControl SHOULD show error WHEN only 1 control exists', () => {
        // given
        underTest.bonusesForm = new FormGroup({
            amountLevels: new FormArray([
                new FormGroup({
                    greaterThanEqual: new FormControl(1),
                    lessThan: new FormControl(2),
                    publisherBonus: new FormControl(3),
                    atBonus: new FormControl(4),
                    merchantAgentBonus: new FormControl(5),
                    publisherAgentBonus: new FormControl(6)
                })
            ])
        });
        spyOn(mockAlertService, 'showError').and.stub();

        // when
        underTest.removeControl(0);

        // then
        expect(mockAlertService.showError).toHaveBeenCalledWith('At least 1 setting is required');
    });

    it( 'Method addMoreSetting SHOULD add a new control and emit scrollToBottom WHEN form is valid on submit', () => {
        // given
        spyOn( underTest, 'addControl' ).and.callThrough();
        spyOn( underTest.scrollToBottom, 'emit' ).and.stub();
        underTest.bonusesForm.markAsDirty();
        underTest.amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        underTest.addMoreSetting();

        // then
        expect( underTest.addControl ).toHaveBeenCalled();
        expect( underTest.scrollToBottom.emit ).toHaveBeenCalled();
    } );

    it( 'Method onInputChange SHOULD mark form control as dirty WHEN input change', () => {
        // given
        const index = 0;
        const formControl = underTest.amountLevels.at( index );
        spyOn( formControl, 'markAsDirty' ).and.callThrough();

        // when
        underTest.onInputChange( index, lessThan );

        // then
        expect( formControl.markAsDirty ).toHaveBeenCalled();
    } );
} );

import { inject, TestBed } from '@angular/core/testing';
import {
    AlertService,
    AmountSettingComponent,
    bonusSettingFormControlName,
    PermissionService
} from '../../../../../app';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { TAB } from '@angular/cdk/keycodes';
import {
    lessThanInvalidKey
} from '../../../../../app/shared/custom-validators/less-than.validator';
import { Observable, of } from 'rxjs';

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

    it( 'Method isValid SHOULD return true WHEN all required fields are valid', () => {
        // given
        const amountLevels = underTest.bonusesForm.get( 'amountLevels' ) as FormArray;
        amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        const result = underTest.isValid();

        // then
        expect( result ).toBeTruthy();
    } );

    it( 'Method isValid SHOULD return false WHEN a required field is null', () => {
        // given
        const amountLevels = underTest.bonusesForm.get( 'amountLevels' ) as FormArray;
        amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: null,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        const result = underTest.isValid();

        // then
        expect( result ).toBeFalsy();
    } );

    it( 'Method isValid SHOULD return false WHEN a required field is undefined', () => {
        // given
        const amountLevels = underTest.bonusesForm.get( 'amountLevels' ) as FormArray;
        amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: undefined,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        const result = underTest.isValid();

        // then
        expect( result ).toBeFalsy();
    } );

    it( 'Method isValid SHOULD return false WHEN a required field is an empty string', () => {
        // given
        const amountLevels = underTest.bonusesForm.get( 'amountLevels' ) as FormArray;
        amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: '',
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        const result = underTest.isValid();

        // then
        expect( result ).toBeFalsy();
    } );

    it( 'Method addControl SHOULD add a new control WHEN the form is valid and max items not exceeded', () => {
        // given
        spyOn( underTest.settingConfig, 'emit' ).and.stub();
        const initialLength = underTest.amountLevels.length;
        underTest.amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        underTest.addControl();

        // then
        expect( underTest.amountLevels.length ).toBe( initialLength + 1 );
        expect( underTest.settingConfig.emit ).toHaveBeenCalledWith( jasmine.any( Array ) );
    } );

    it( 'Method addControl SHOULD not add a new control WHEN the form is invalid', () => {
        // given
        spyOn( underTest.settingConfig, 'emit' ).and.stub();
        const initialLength = underTest.amountLevels.length;
        underTest.amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: null,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        underTest.addControl();

        // then
        expect( underTest.amountLevels.length ).toBe( initialLength );
        expect( underTest.settingConfig.emit ).not.toHaveBeenCalled();
    } );

    it( 'Method addControl SHOULD not add a new control WHEN max items are exceeded', () => {
        // given
        spyOn( underTest.settingConfig, 'emit' ).and.stub();
        underTest.maxItems = 1;
        underTest.amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );

        // when
        underTest.addControl();
        underTest.bonusesForm.updateValueAndValidity();

        // then
        expect( underTest.amountLevels.length ).toBe( 2 );
        expect( underTest.settingConfig.emit ).toHaveBeenCalled();
    } );

    it( 'Method addControl SHOULD convert all control values to numbers before adding a new control', () => {
        // given
        spyOn( underTest.settingConfig, 'emit' ).and.stub();
        underTest.amountLevels.at( 0 ).patchValue( {
            greaterThanEqual: '1',
            lessThan: '2',
            publisherBonus: '3',
            atBonus: '4',
            merchantAgentBonus: '5',
            publisherAgentBonus: '6'
        } );

        // when
        underTest.addControl();

        // then
        const currentControl = underTest.amountLevels.at( 0 );
        expect( currentControl.value.greaterThanEqual ).toBe( 1 );
        expect( currentControl.value.lessThan ).toBe( 2 );
        expect( currentControl.value.publisherBonus ).toBe( 3 );
        expect( currentControl.value.atBonus ).toBe( 4 );
        expect( currentControl.value.merchantAgentBonus ).toBe( 5 );
        expect( currentControl.value.publisherAgentBonus ).toBe( 6 );
    } );

    it( 'Method removeControl SHOULD remove control and emit updated tempValues WHEN more than 2 controls exist', () => {
        // given
        underTest.bonusesForm = new FormGroup( {
            amountLevels: new FormArray( [
                new FormGroup( {
                    greaterThanEqual: new FormControl( 1 ),
                    lessThan: new FormControl( 2 ),
                    publisherBonus: new FormControl( 3 ),
                    atBonus: new FormControl( 4 ),
                    merchantAgentBonus: new FormControl( 5 ),
                    publisherAgentBonus: new FormControl( 6 )
                } ),
                new FormGroup( {
                    greaterThanEqual: new FormControl( 7 ),
                    lessThan: new FormControl( 8 ),
                    publisherBonus: new FormControl( 9 ),
                    atBonus: new FormControl( 10 ),
                    merchantAgentBonus: new FormControl( 11 ),
                    publisherAgentBonus: new FormControl( 12 )
                } ),
                new FormGroup( {
                    greaterThanEqual: new FormControl( 13 ),
                    lessThan: new FormControl( 14 ),
                    publisherBonus: new FormControl( 15 ),
                    atBonus: new FormControl( 16 ),
                    merchantAgentBonus: new FormControl( 17 ),
                    publisherAgentBonus: new FormControl( 18 )
                } )
            ] )
        } );
        underTest.tempValues = [
            {
                bonusSettingDetailsId: 1,
                greaterThanEqual: 1,
                lessThan: 2,
                publisherBonus: 3,
                atBonus: 4,
                merchantAgentBonus: 5,
                publisherAgentBonus: 6
            },
            {
                bonusSettingDetailsId: 7,
                greaterThanEqual: 7,
                lessThan: 8,
                publisherBonus: 9,
                atBonus: 10,
                merchantAgentBonus: 11,
                publisherAgentBonus: 12
            },
            {
                bonusSettingDetailsId: 13,
                greaterThanEqual: 13,
                lessThan: 14,
                publisherBonus: 15,
                atBonus: 16,
                merchantAgentBonus: 17,
                publisherAgentBonus: 18
            }
        ];
        spyOn( underTest.settingConfig, 'emit' ).and.stub();

        // when
        underTest.removeControl( 1 );
        underTest.bonusesForm.updateValueAndValidity();

        // then
        expect( underTest.tempValues.length ).toBe( 2);
        expect( underTest.amountLevels.length ).toBe( 2 );
        expect( underTest.settingConfig.emit ).toHaveBeenCalledWith( underTest.tempValues );
    } );

    it( 'Method removeControl SHOULD show error WHEN less than 2 controls exist', () => {
        // given
        const value1 = {
            bonusSettingDetailsId: 1,
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        };
        const value2 = {
            bonusSettingDetailsId: 7,
            greaterThanEqual: 7,
            lessThan: 8,
            publisherBonus: 9,
            atBonus: 10,
            merchantAgentBonus: 11,
            publisherAgentBonus: 12
        };
        underTest.tempValues = [value1, value2];
        underTest.amountLevels.patchValue( [value1, value2] );
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.removeControl( 0 );
        underTest.bonusesForm.updateValueAndValidity();

        // then
        expect( mockAlertService.showError ).toHaveBeenCalledWith( 'At least 1 setting is required' );
    } );

    it( 'Method onTab SHOULD add a new control WHEN tab is pressed on the last control', () => {
        // given
        spyOn( underTest, 'addControl' ).and.callThrough();
        const event = { keyCode: TAB };
        const index = underTest.amountLevels.length - 1;

        // when
        underTest.onTab( event, index );

        // then
        expect( underTest.addControl ).toHaveBeenCalled();
    } );

    it( 'Method onTab SHOULD not add a new control WHEN tab is pressed on a non-last control', () => {
        // given
        spyOn( underTest, 'addControl' ).and.callThrough();
        const event = { keyCode: TAB };
        const index = underTest.amountLevels.length - 2;

        // when
        underTest.onTab( event, index );

        // then
        expect( underTest.addControl ).not.toHaveBeenCalled();
    } );

    it( 'Method submitForm SHOULD add a new control and emit scrollToBottom WHEN form is valid on submit', () => {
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
        underTest.submitForm();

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
        underTest.onInputChange( index );

        // then
        expect( formControl.markAsDirty ).toHaveBeenCalled();
    } );

    it( 'Method confirmChange SHOULD update tempValues and emit settingConfig WHEN change is confirmed and valid', () => {
        // given
        spyOn( underTest.settingConfig, 'emit' ).and.stub();
        const index = 0;
        const formGroup = underTest.amountLevels.at( index );
        formGroup.patchValue( {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        } );
        formGroup.markAsDirty();
        underTest.bonusSettingDetails = {
            bonusOn: 'CONVERSION_COUNT_APPROVED',
            campaignName: 'A',
            durationType: 'DAILY',
            bonusSettingId: 12,
            bonusType: 'FIXED',
            campaignId: 12,
            budgetCap: 0,
            calculationType: 'FIXED',
            fromDate: '2025-01-09T00:00:00+0000',
            toDate: '2025-01-09T23:59:59+0000',
            paymentBy: 'AT',
            siteIds: [],
            status: false,
            settings: [
                {
                    bonusSettingDetailsId: 123,
                    greaterThanEqual: 1,
                    lessThan: 2,
                    publisherBonus: 3,
                    atBonus: 4,
                    merchantAgentBonus: 5,
                    publisherAgentBonus: 6
                },
            ]
        };

        // when
        underTest.confirmChange( index );

        // then
        const expectedValue = {
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6,
            bonusSettingDetailsId: 123,
        };
        expect( underTest.tempValues[index] ).toEqual( expectedValue );
        expect( underTest.settingConfig.emit ).toHaveBeenCalledWith( underTest.tempValues );
    } );

    it( 'Method confirmChange SHOULD not update tempValues or emit settingConfig WHEN change is confirmed and invalid', () => {
        // given
        spyOn( underTest.settingConfig, 'emit' ).and.stub();
        const index = 0;
        const formGroup = underTest.amountLevels.at( index );
        formGroup.patchValue( { greaterThanEqual: null } );

        // when
        underTest.confirmChange( index );

        // then
        expect( underTest.settingConfig.emit ).not.toHaveBeenCalled();
    } );

    it( 'Method cancelChange SHOULD revert changes and mark form control as pristine on cancel change', () => {
        // given
        const index = 0;
        const formGroup = underTest.amountLevels.at( index );
        spyOn( formGroup, 'markAsPristine' ).and.callThrough();
        underTest.tempValues[index] = {
            bonusSettingDetailsId: 1,
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        };

        // when
        underTest.cancelChange( index );

        // then
        expect( formGroup.value.greaterThanEqual ).toBe( 1 );
        expect( formGroup.value.lessThan ).toBe( 2 );
        expect( formGroup.value.publisherBonus ).toBe( 3 );
        expect( formGroup.value.atBonus ).toBe( 4 );
        expect( formGroup.value.merchantAgentBonus ).toBe( 5 );
        expect( formGroup.markAsPristine ).toHaveBeenCalled();
    } );
} );

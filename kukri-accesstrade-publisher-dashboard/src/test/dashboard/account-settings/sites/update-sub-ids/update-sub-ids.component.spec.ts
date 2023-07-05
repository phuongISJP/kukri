import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { SiteService, SubId, SubIdGroup } from '../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { TranslateService } from "@ngx-translate/core";
import { FormArray, FormBuilder, FormControl, FormGroup } from "@angular/forms";
import {
    UpdateSubIdsComponent
} from '../../../../../app/dashboard/account-settings/sites/update-sub-ids/update-sub-ids.component';
import { removeError, setControlError } from '../../../../../app/shared/assets/scripts/customized/custom-validate';

class MockActivatedRoute {
    params: Observable<Params> = null;
}

class MockSiteService {
    updateSubIds(): Observable<any> {
        return of( null );
    }

    listSubIds(): Observable<any> {
        return of( null );
    };
}

class MockTranslateService {
    get() {
    };
}

class MockRouter {
    navigate() {
    };
}

class MockFormBuilder {
    group: jasmine.Spy = jasmine.createSpy( 'group' );
    array: jasmine.Spy = jasmine.createSpy( 'array' );
    control: jasmine.Spy = jasmine.createSpy( 'control' );
}

describe( 'UpdateSubIdComponent Test', () => {
    let underTest: UpdateSubIdsComponent;
    const mockFormBuilder = new MockFormBuilder();
    let mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockTranslateService = new MockTranslateService();
    const concatenatedSubIds: SubId[] = [
        { label: 'subId1', value: 'value1', name: 'name1' },
        { label: 'subId2', value: 'value2', name: 'name2' },
        { label: 'subId3', value: 'value3', name: 'name3' }
    ];
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: FormBuilder, useValue: mockFormBuilder },
            ]
        } );
        mockRouter = jasmine.createSpyObj( 'Router', ['navigate'] );
        mockActivatedRoute.params = of( { siteId: 123 } );
    } );

    beforeEach( inject( [SiteService, TranslateService, Router, ActivatedRoute, FormBuilder],
        ( siteService: SiteService, translate: TranslateService, router: Router, route: ActivatedRoute, fb: FormBuilder ) => {
            underTest = new UpdateSubIdsComponent( siteService, translate, router, route, fb );
        } ) );

    it( 'Method ngOnInit SHOULD fetch and process subIds on initialization', () => {
        // given
        const subIdGroup: SubIdGroup = {
            baseTrackingUrl: 'http://example.com',
            subIds: [
                { label: 'subId1', value: 'value1', name: 'name1' },
                { label: 'subId2', value: 'value2', name: 'name2' }
            ]
        };
        const params = { siteId: '123' };
        spyOn( mockActivatedRoute, 'params' ).and.returnValue( of( params ) );
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( of( subIdGroup ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.siteId ).toBe( 123 );
        expect( underTest.subIdGroup ).toEqual( subIdGroup );
        expect( underTest.customSubIdsFormArray.length ).toBe( 2 );

        const subId1Group: FormGroup = underTest.customSubIdsFormArray.at( 0 ) as FormGroup;
        expect( subId1Group.controls['label'].value ).toBe( 'subId1' );
        expect( subId1Group.controls['value'].value ).toBe( 'value1' );
        expect( subId1Group.controls['name'].value ).toBe( 'name1' );

        const subId2Group: FormGroup = underTest.customSubIdsFormArray.at( 1 ) as FormGroup;
        expect( subId2Group.controls['label'].value ).toBe( 'subId2' );
        expect( subId2Group.controls['value'].value ).toBe( 'value2' );
        expect( subId2Group.controls['name'].value ).toBe( 'name2' );

        expect( underTest.optionalSubIdsList[0].value ).toBeFalsy();
        expect( underTest.optionalSubIdsList[1].value ).toBeFalsy();
        expect( underTest.customSubIdsList.length ).toBe( 2 );
        expect( underTest.customSubIdsList ).toEqual( subIdGroup.subIds );
        expect( underTest.tempSubIds.length ).toBe( 2 );
        expect( underTest.tempSubIds ).toEqual( subIdGroup.subIds );
    } );

    it( 'Method ngOnInit SHOULD handle error WHEN fetching subIds', () => {
        // given
        const error = new Error( 'Failed to fetch subIds' );
        const params = { siteId: '123' };
        spyOn( mockActivatedRoute, 'params' ).and.returnValue( of( params ) );
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( throwError( error ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.siteId ).toBe( 123 );
        expect( underTest.subIdGroup ).toBeUndefined();
        expect( underTest.customSubIdsFormArray.length ).toBe( 0 );
    } );

    it( 'Method ngOnInit SHOULD initialize form and subscribe to value changes', () => {
        // given
        const initFormSpy = spyOn( underTest, 'initForm' ).and.stub();
        const editTrackingUrlFormValueChangesSpy = spyOn( underTest.editTrackingUrlForm.valueChanges, 'subscribe' );
        const customSubIdsFormArrayValueChangesSpy = spyOn( underTest.customSubIdsFormArray.valueChanges, 'subscribe' );
        const subIdNameControlValueChangesSpy = spyOn( underTest.subIdNameControl.valueChanges, 'subscribe' );

        // when
        underTest.ngOnInit();

        // then
        expect( initFormSpy ).toHaveBeenCalled();
        expect( editTrackingUrlFormValueChangesSpy ).toHaveBeenCalled();
        expect( customSubIdsFormArrayValueChangesSpy ).toHaveBeenCalled();
        expect( subIdNameControlValueChangesSpy ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD handle error when listSubIds API fails', () => {
        // given
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue(
            throwError( 'API error' )
        );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method prepareTrackingParams SHOULD prepare tracking params correctly', async () => {
        // given
        const otpSubIds: SubId[] = [
            { label: 'OTP 1', value: 'otp-value-1', name: 'otp-1' },
            { label: 'OTP 2', value: 'otp-value-2', name: 'otp-2' }
        ];
        const customSubIds: SubId[] = [
            { label: 'Custom 1', value: 'custom-value-1', name: 'custom-1' },
            { label: 'Custom 2', value: 'custom-value-2', name: 'custom-2' }
        ];

        // when
        await underTest.prepareTrackingParams( otpSubIds, customSubIds );

        // then
        expect( underTest.currentParams ).toBe( 'otp-1={otp-1}&otp-2={otp-2}&custom-1=custom-value-1&custom-2=custom-value-2' );
    } );

    it( 'Method resetCustomSubId SHOULD reset custom subId at specified index', () => {
        // given
        const formGroup = new FormGroup( {
            label: new FormControl( 'Label 1' ),
            value: new FormControl( 'Value 1' ),
            name: new FormControl( 'Name 1' )
        } );
        underTest.customSubIdsFormArray.push( formGroup );
        underTest.tempSubIds = [
            { label: 'Label 1', value: 'Value 1', name: 'Name 1' },
            { label: 'Label 2', value: 'Value 2', name: 'Name 2' }
        ];

        // when
        underTest.resetCustomSubId( 0 );

        // then
        expect( formGroup.value ).toEqual( underTest.tempSubIds[0] );
        expect( formGroup.pristine ).toBe( true );
    } );

    it( 'SHOULD initialize the form correctly', () => {
        // when
        underTest.initForm();

        // then
        expect( underTest.editTrackingUrlForm instanceof FormGroup ).toBeTruthy();
        expect( underTest.optionalSubIdsFormArray instanceof FormArray ).toBeTruthy();
        expect( underTest.customSubIdsFormArray instanceof FormArray ).toBeTruthy();
        expect( underTest.subIdNameControl instanceof FormControl ).toBeTruthy();
        expect( underTest.subIdValueControl instanceof FormControl ).toBeTruthy();
        expect( underTest.optionalSubIdsFormArray.length ).toBe( underTest.optionalSubIdsList.length );
    } );

    it( 'SHOULD update sub IDs and navigate to the dashboard WHEN successful', () => {
        // given
        const isUpdated = true;
        spyOn( mockSiteService, 'updateSubIds' ).and.returnValue( of( isUpdated ) );
        spyOn( underTest.editTrackingUrlForm, 'valid' ).and.returnValue( true );
        spyOn( underTest.optionalSubIdsList, 'concat' ).and.returnValue( [] );
        spyOn( JSON, 'stringify' ).and.callThrough();

        // when
        underTest.update();

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( mockSiteService.updateSubIds ).toHaveBeenCalledWith( underTest.siteId, jasmine.objectContaining( {
            subIds: concatenatedSubIds
        } ) );
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account-settings/sites/sub-ids/show', underTest.siteId] );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method update SHOULD set isFailed to true and isLoading to false WHEN update fails', () => {
        // given
        const error = new Error( 'Update failed' );
        spyOn( mockSiteService, 'updateSubIds' ).and.returnValue( throwError( error ) );
        spyOn( underTest.editTrackingUrlForm, 'valid' ).and.returnValue( true );
        spyOn( underTest.optionalSubIdsList, 'concat' ).and.returnValue( [...concatenatedSubIds] );
        spyOn( JSON, 'stringify' ).and.callThrough();

        // when
        underTest.update();

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'SHOULD not update sub IDs WHEN editTrackingUrlForm is invalid', () => {
        // given
        spyOn( underTest.editTrackingUrlForm, 'valid' ).and.returnValue( false );
        spyOn( JSON, 'stringify' ).and.callThrough();

        // when
        underTest.update();

        // then
        expect( mockSiteService.updateSubIds ).not.toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method addCustomSubId SHOULD add custom sub ID WHEN all conditions are met', () => {
        // given
        underTest.subIdNameControl.setValue( 'subIdName' );
        underTest.subIdValueControl.setValue( 'subIdValue' );
        underTest.isDuplicateWhenAddNew = false;
        const initialFormArray = underTest.customSubIdsFormArray.value;
        const initialTempSubIds = underTest.tempSubIds;

        // when
        underTest.addCustomSubId();

        // then
        const updatedFormArray = underTest.customSubIdsFormArray.value;
        const updatedTempSubIds = underTest.tempSubIds;

        expect( updatedFormArray.length ).toBe( initialFormArray.length + 1 );
        expect( updatedFormArray[0].label ).toBe( 'subIdName' );
        expect( updatedFormArray[0].value ).toBe( 'subIdValue' );
        expect( updatedFormArray[0].name ).toBe( 'subIdName' );

        expect( updatedTempSubIds.length ).toBe( initialTempSubIds.length + 1 );
        expect( updatedTempSubIds[0].label ).toBe( 'subIdName' );
        expect( updatedTempSubIds[0].value ).toBe( 'subIdValue' );
        expect( updatedTempSubIds[0].name ).toBe( 'subIdName' );
        expect( underTest.subIdNameControl.value ).toBe( '' );
        expect( underTest.subIdValueControl.value ).toBe( '' );
    } );

    it( 'Method addCustomSubId SHOULD not add custom sub ID WHEN conditions are not met', () => {
        // given
        underTest.subIdNameControl.setValue( '' );
        underTest.subIdValueControl.setValue( '' );
        underTest.isDuplicateWhenAddNew = true;
        const initialFormArray = underTest.customSubIdsFormArray.value;
        const initialTempSubIds = underTest.tempSubIds;

        // when
        underTest.addCustomSubId();

        // then
        const updatedFormArray = underTest.customSubIdsFormArray.value;
        const updatedTempSubIds = underTest.tempSubIds;
        expect( updatedFormArray.length ).toBe( initialFormArray.length );
        expect( updatedTempSubIds.length ).toBe( initialTempSubIds.length );
        expect( underTest.subIdNameControl.value ).toBe( '' );
        expect( underTest.subIdValueControl.value ).toBe( '' );
    } );

    it( 'Method removeCustomSubId SHOULD remove custom sub ID WHEN called and update customSubIdsFormArray and tempSubIds', () => {
        // given
        underTest.tempSubIds = [
            { label: 'Label 1', value: 'name1', name: 'name1' },
            { label: 'Label 2', value: 'name2', name: 'name2' },
            { label: 'Label 3', value: 'name3', name: 'name3' }
        ]
        const formArray = new FormArray( [
            new FormControl( { label: 'Label 1', value: 'name1', name: 'name1' } ),
            new FormControl( { label: 'Label 2', value: 'name2', name: 'name2' } ),
            new FormControl( { label: 'Label 3', value: 'name3', name: 'name3' } )
        ] );
        underTest.customSubIdsFormArray.controls = formArray.controls;

        // when
        underTest.removeCustomSubId( 1 );

        // then
        expect( underTest.customSubIdsFormArray.controls ).toEqual( formArray.controls );
        expect( underTest.customSubIdsFormArray.length ).toBe( 2 );
        expect( underTest.customSubIdsFormArray.at( 1 ).value.label ).toBe( 'Label 3' );
        expect( underTest.tempSubIds.length ).toBe( 2 );
        expect( underTest.tempSubIds[1].label ).toBe( 'Label 3' );
    } );

    it( 'Method processUpdateFormValue SHOULD process update form value correctly', () => {
        // given
        const value = {
            optionalSubIds: [
                { label: 'Label 1', value: true, name: 'Name 1' },
                { label: 'Label 2', value: false, name: 'Name 2' },
                { label: 'Label 3', value: true, name: 'Name 3' },
            ],
            customSubIds: [
                { label: 'Custom Label 1', value: 'Value 1', name: 'Custom Name 1' },
                { label: 'Custom Label 2', value: 'Value 2', name: 'Custom Name 2' },
            ],
        };

        // when
        underTest.processUpdateFormValue( value );

        // then
        expect( underTest.optionalSubIdsList.length ).toBe( 2 );
        expect( underTest.optionalSubIdsList[0].label ).toBe( 'Label 1' );
        expect( underTest.optionalSubIdsList[1].name ).toBe( 'Name 3' );

        expect( underTest.customSubIdsList.length ).toBe( 2 );
        expect( underTest.customSubIdsList[0].value ).toBe( 'Value 1' );
        expect( underTest.customSubIdsList[1].label ).toBe( 'Custom Label 2' );
    } );

    it( 'Method handleSubIdNameControl SHOULD handle subId name control correctly', () => {
        // given
        const value = 'Custom Name 1';
        underTest.customSubIdsList = [
            { label: 'Custom Label 1', value: 'Value 1', name: 'Custom Name 1' },
            { label: 'Custom Label 2', value: 'Value 2', name: 'Custom Name 2' },
        ];
        underTest.subIdNameControl.setErrors( { duplicate: true } );
        spyOn( underTest.subIdNameControl, 'setErrors' ).and.callThrough();
        spyOn( underTest.subIdNameControl, 'setErrors' ).and.callThrough();
        const customSubIdsFormArray = underTest.editTrackingUrlForm.get( 'customSubIds' ) as FormArray;
        spyOn( customSubIdsFormArray.at( 0 ).get( 'name' ), 'setErrors' ).and.callThrough();
        spyOn( customSubIdsFormArray.at( 1 ).get( 'name' ), 'setErrors' ).and.callThrough();

        // when
        underTest.handleSubIdNameControl( value );

        // then
        expect( underTest.isDuplicateWhenAddNew ).toBe( true );
        expect( setControlError ).toHaveBeenCalledWith( underTest.subIdNameControl, 'duplicate' );
        expect( removeError ).not.toHaveBeenCalled();
    } );

    it( 'Method handleCustomSubIdsFormArray SHOULD handle custom subIds form array correctly', () => {
        const value = [
            { label: 'Custom Label 1', value: 'value1', name: 'name1' },
            { label: 'Custom Label 2', value: 'value2', name: 'name2' },
            { label: 'Custom Label 3', value: 'value3', name: 'name1' },
        ];
        const control1Name = new FormControl( 'name1' );
        const control2Name = new FormControl( 'name2' );
        const control3Name = new FormControl( 'name1' );
        spyOn( control1Name, 'setErrors' ).and.callThrough();
        spyOn( control2Name, 'setErrors' ).and.callThrough();
        spyOn( control3Name, 'setErrors' ).and.callThrough();

        // when
        underTest.handleCustomSubIdsFormArray( value );

        // then
        expect( underTest.customSubIdsFormArray ).toBeDefined();
        expect( control1Name.setErrors ).toHaveBeenCalledWith( { duplicate: true } );
        expect( control2Name.setErrors ).not.toHaveBeenCalled();
        expect( control3Name.setErrors ).toHaveBeenCalledWith( { duplicate: true } );
    } );
} );

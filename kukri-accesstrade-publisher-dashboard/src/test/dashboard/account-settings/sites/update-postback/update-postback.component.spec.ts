import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
    LocalizationService,
    Postback,
    PostbackParameter,
    postbackParameterTypeName,
    SiteService
} from '../../../../../app';
import { Observable, of } from 'rxjs';
import {
    UpdatePostbackDialogComponent
} from '../../../../../app/dashboard/account-settings/sites/update-postback-dialog/update-postback-dialog.component';
import {
    ReactiveFormsModule,
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup
} from '@angular/forms';

class MockSiteService {
    updatePostback( siteId: number, postback: any ): Observable<any> {
        return of( {} );
    }
}

class MockTranslateService {
    onLangChange(): Observable<any> {
        return of( {} );
    }

    translate(): Observable<any> {
        return of( {} );
    }
}

class MockLocalizationService {
    localize(): Observable<any> {
        return of( {} );
    }
}

class MockFormBuilder {
    group() {
    }

    array() {
    }

    control() {
    }

}

class MockDialog {
    open() {
    }
}

describe( 'UpdatePostbackComponent Test', () => {
    let underTest: UpdatePostbackDialogComponent;
    const mockTranslateService = new MockTranslateService();
    const mockSiteService = new MockSiteService();
    const mockLocalizationService = new MockLocalizationService();
    const mockFormBuilder = new MockFormBuilder();
    const mockData = { siteId: 123, postback: new Postback() };
    const mockDialog = new MockDialog();
    const formGroup = new UntypedFormGroup( {
        postbackParameters: new UntypedFormArray( [
            new UntypedFormControl( { type: 'type1', name: 'name1', value: 'value1' } ),
            new UntypedFormControl( { type: 'type2', name: 'name2', value: 'value2' } )
        ] ),
        basePostbackUrl: new UntypedFormControl( 'https://example.com' ),
        postbackWhenConversionApproved: new UntypedFormControl( false ),
        postbackEnabled: new UntypedFormControl( true )
    } );

    beforeEach( () => {

        TestBed.configureTestingModule( {
            imports: [ReactiveFormsModule],
            providers: [
                { provide: MatDialogRef, useValue: {} },
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: UntypedFormBuilder, useValue: mockFormBuilder },
                { provide: MatDialog, useValue: mockDialog },
            ]
        } );
    } );

    beforeEach( inject( [MatDialogRef, MAT_DIALOG_DATA, SiteService, TranslateService, LocalizationService, UntypedFormBuilder, MatDialog],
        ( dialogRef: MatDialogRef<any>,
          data: any,
          siteService: SiteService,
          translateService: TranslateService,
          localizationService: LocalizationService,
          formBuilder: UntypedFormBuilder,
          dialog: MatDialog ) => {
            dialogRef = TestBed.get( MatDialogRef );
            dialogRef.close = jasmine.createSpy( 'close' );
            data = TestBed.get( MAT_DIALOG_DATA );
            formBuilder = TestBed.get( UntypedFormBuilder );
            underTest = new UpdatePostbackDialogComponent(
                dialogRef, data,
                siteService, translateService,
                localizationService, formBuilder, dialog );
            dialogRef.componentInstance = underTest;
        } ) );


    it( 'Method handlePostbackParametersWhenChanges SHOULD call checkDuplicate, and generatePostbackUrl', () => {
        // given
        spyOn( underTest, 'checkDuplicate' ).and.stub();
        spyOn( underTest, 'generatePostbackUrl' ).and.stub();

        // when
        const mockValue = [];
        underTest.handlePostbackParametersWhenChanges( mockValue );

        // then
        expect( underTest.checkDuplicate ).toHaveBeenCalledWith( mockValue );
        expect( underTest.generatePostbackUrl ).toHaveBeenCalled();
    } );

    it( 'Method initForm SHOULD initialize form correctly', () => {
        // given
        const initForm = new UntypedFormGroup( {
            postbackParameters: new UntypedFormArray( [] ),
            basePostbackUrl: new UntypedFormControl( '' ),
            postbackWhenConversionApproved: new UntypedFormControl( false ),
            postbackEnabled: new UntypedFormControl( true )
        } );
        const formGroupSpy = spyOn( mockFormBuilder, 'group' ).and.returnValue( initForm );

        // when
        underTest.initForm();

        // then
        expect( formGroupSpy ).toHaveBeenCalled();
    } );

    it( 'Method update SHOULD set isLoading to true and call preparePostback', () => {
        // given
        spyOn( underTest, 'preparePostback' );

        // when
        underTest.update();

        // then
        expect( underTest.isLoading ).toBe( true );
        expect( underTest.preparePostback ).toHaveBeenCalled();
    } );

    it( 'Method update SHOULD navigate to the correct route WHEN postback is updated', fakeAsync( () => {
        // given
        underTest.siteId = 123;
        underTest.isLoading = true;
        underTest.editPostbackForm = formGroup;

        spyOn( underTest.postbackParametersControl, 'value' ).and.returnValue( [
            { type: 'type1', name: 'name1', value: 'value1' },
            { type: 'type2', name: 'name2', value: 'value2' }
        ] );


        underTest.tempParameters = [
            { type: 'type1', name: 'name1', value: 'value1' },
            { type: 'type2', name: 'name2', value: 'value2' }
        ];
        spyOn( mockSiteService, 'updatePostback' ).and.returnValue( of( true ) );

        // when
        underTest.update();
        tick();

        // then
        expect( mockSiteService.updatePostback ).toHaveBeenCalledWith( 123, underTest.postback );
    } ) );

    it( 'Method groupParametersByType SHOULD group parameters by type and apply "hidden" class', () => {
        // given
        const mockElements = [
            {
                id: 'FIXED_1',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'FIXED_2',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'CONVERSION_DATA_1',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'CONVERSION_DATA_2',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'SUB_ID_UTM_1',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'SUB_ID_UTM_2',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'SUB_ID_TARGET_1',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'SUB_ID_TARGET_2',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'SUB_ID_OPT_1',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
            {
                id: 'SUB_ID_OPT_2',
                classList: {
                    add: jasmine.createSpy( 'add' ),
                    remove: jasmine.createSpy( 'remove' )
                }
            },
        ];

        spyOn( document, 'querySelectorAll' ).and.returnValue( mockElements );

        // when
        underTest.groupParametersByType();

        // then
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="FIXED"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="CONVERSION_DATA"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_UTM"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_TARGET"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_OPT"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_CUSTOME"]' );
        expect( mockElements[0].classList.remove ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[1].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[2].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[3].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[4].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[5].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[6].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[7].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[8].classList.add ).toHaveBeenCalledWith( 'hidden' );
        expect( mockElements[9].classList.add ).toHaveBeenCalledWith( 'hidden' );
    } );

    it( 'Method groupParametersByType SHOULD not modify elements WHEN there are no matching elements', () => {
        // given
        spyOn( document, 'querySelectorAll' ).and.returnValue( [] );

        // when
        underTest.groupParametersByType();

        // then
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="FIXED"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="CONVERSION_DATA"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_UTM"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_TARGET"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_OPT"]' );
        expect( document.querySelectorAll ).toHaveBeenCalledWith( '[id^="SUB_ID_CUSTOME"]' );
    } );

    it( 'Method isValueChange SHOULD return true WHEN name or value has changed', () => {
        // given
        underTest.editPostbackForm = formGroup;
        underTest.tempParameters = [
            { name: 'name1', value: 'value1', type: 'type1' },
            { name: 'name2', value: 'value2', type: 'type2' },
            { name: 'name3', value: 'value3', type: 'type3' }
        ];
        const index = 1; // Choose an index where name or value has changed
        underTest.postbackParametersControl.at( index ).patchValue( {
            name: 'newName',
            value: 'newValue'
        } );

        // when
        const result = underTest.isValueChange( index );

        // then
        expect( result ).toBe( true );
    } );

    it( 'Method isValueChange SHOULD return false WHEN name and value are unchanged', () => {
        // given
        underTest.editPostbackForm = formGroup;
        underTest.tempParameters = [
            { name: 'name1', value: 'value1', type: 'type1' },
            { name: 'name2', value: 'value2', type: 'type2' },
            { name: 'name3', value: 'value3', type: 'type3' }
        ];
        const index = 1;
        underTest.postbackParametersControl.at( index ).patchValue( {
            name: 'name2',
            value: 'value2'
        } );

        // when
        const result = underTest.isValueChange( index );

        // then
        expect( result ).toBe( false );
    } );

    it( 'Method isValueChange SHOULD return undefined WHEN i is less than 0', () => {
        // given
        underTest.editPostbackForm = formGroup;
        const index = -1;

        // when
        const result = underTest.isValueChange( index );

        // then
        expect( result ).toBeUndefined();
    } );

    it( 'Method confirmChange SHOULD confirm change and mark control as pristine', () => {
        // given
        underTest.editPostbackForm = formGroup;
        const index = 0;

        // when
        underTest.confirmChange( index );

        // then
        expect( underTest.tempParameters[index] ).toEqual( underTest.postbackParametersControl.at( index ).value );
        expect( underTest.postbackParametersControl.at( index ).pristine ).toBe( true );
    } );

    it( 'Method undoChange SHOULD undo change and mark control as pristine', () => {
        // given
        underTest.editPostbackForm = formGroup;
        const index = 1;

        // when
        underTest.undoChange( index );

        // then
        expect( underTest.postbackParametersControl.at( index ).value ).toEqual( underTest.tempParameters[index] );
        expect( underTest.postbackParametersControl.at( index ).pristine ).toBe( true );
    } );

    it( 'Method postbackEnabled SHOULD set postbackEnabled value in form and postback', () => {
        // given
        underTest.editPostbackForm = formGroup;
        const status = true;
        spyOn( underTest.editPostbackForm.get( 'postbackEnabled' ), 'patchValue' ).and.returnValue( status );

        // when
        underTest.postbackEnabled( status );

        // then
        expect( underTest.editPostbackForm.get( 'postbackEnabled' ).patchValue ).toHaveBeenCalledWith( status );
        expect( underTest.postback.postbackEnabled ).toBe( status );
    } );

    it( 'Method sortWithEmbeddedNumber SHOULD sort PostbackParameters with embedded numbers', () => {
        // given
        const a: PostbackParameter = {
            name: 'Parameter 1',
            type: 'FIXED',
            value: 'Value 1'
        };
        const b: PostbackParameter = {
            name: 'Parameter 10',
            type: 'FIXED',
            value: 'Value 10'
        };
        const c: PostbackParameter = {
            name: 'Parameter 2',
            type: 'FIXED',
            value: 'Value 2'
        };
        const d: PostbackParameter = {
            name: 'Parameter A',
            type: 'FIXED',
            value: 'Value A'
        };

        // when
        const sortedParameters = [a, b, c, d].sort( underTest.sortWithEmbeddedNumber );

        // then
        expect( sortedParameters ).toEqual( [a, c, b, d] );
    } );

    it( 'Method sortPostbackParameterSelector SHOULD sort postback parameter selectors', () => {
        // given
        underTest.conversionDataTypesForSelector = [
            new PostbackParameter( 'CONV1', 'conversionData3', 'CONVERSION_DATA' ),
            new PostbackParameter( 'CONV2', 'conversionData2', 'CONVERSION_DATA' ),
            new PostbackParameter( 'CONV3', 'conversionData1', 'CONVERSION_DATA' )
        ];

        underTest.utmSubIds = [
            new PostbackParameter( 'UTM1', 'utm1', 'SUB_ID_UTM' ),
            new PostbackParameter( 'UTM2', 'utm2', 'SUB_ID_UTM' )
        ];


        underTest.targetSubIds = [
            new PostbackParameter( 'T1', 'target2', 'SUB_ID_TARGET' ),
            new PostbackParameter( 'T2', 'target1', 'SUB_ID_TARGET' )
        ];

        underTest.optSubIds = [
            new PostbackParameter( 'OPT2', 'opt2', 'SUB_ID_OPT' ),
            new PostbackParameter( 'OPT1', 'opt1', 'SUB_ID_OPT' )
        ];
        spyOn( underTest.conversionDataTypesForSelector, 'sort' ).and.stub();
        spyOn( underTest.utmSubIds, 'sort' ).and.stub();
        spyOn( underTest.targetSubIds, 'sort' ).and.stub();
        spyOn( underTest.optSubIds, 'sort' ).and.stub();

        // when
        underTest.sortPostbackParameterSelector();

        // then
        expect( underTest.conversionDataTypesForSelector.sort ).toHaveBeenCalledWith( underTest.sortCore );
        expect( underTest.utmSubIds.sort ).toHaveBeenCalledWith( underTest.sortCore );
        expect( underTest.targetSubIds.sort ).toHaveBeenCalledWith( underTest.sortCore );
        expect( underTest.optSubIds.sort ).toHaveBeenCalledWith( underTest.sortWithEmbeddedNumber );
    } );

    it( 'Method translatePostbackParameter SHOULD translate postback parameter names', () => {
        // given
        const parameters = [
            { name: 'Parameter 1', value: 'value1', type: 'FIXED' },
            { name: 'Parameter 2', value: 'value2', type: 'FIXED' }
        ];
        spyOn( mockLocalizationService, 'localize' ).and.returnValues( 'Localized value1', 'Localized value2' );

        // when
        underTest.translatePostbackParameter( parameters );

        // then
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( 'value1' );
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( 'value2' );
        expect( parameters ).toEqual( [
            { name: 'Localized value1', value: 'value1', type: 'FIXED' },
            { name: 'Localized value2', value: 'value2', type: 'FIXED' }
        ] );
    } );

    it( 'Method sortingParametersByType SHOULD sort parameters by type according to the specified order', () => {
        // given
        const parameters = [
            { type: postbackParameterTypeName.custom, name: 'custom', value: 'custom' },
            { type: postbackParameterTypeName.utm, value: 'utm', name: 'utm' },
            { type: postbackParameterTypeName.target, value: 'target', name: 'target' },
            {
                type: postbackParameterTypeName.conversionData,
                value: 'conversionData',
                name: 'conversionData'
            },
            { type: postbackParameterTypeName.opt, value: 'opt', name: 'opt' }
        ];

        // when
        underTest.sortingParametersByType( parameters );

        // then
        expect( parameters ).toEqual( [
            {
                type: postbackParameterTypeName.conversionData,
                value: 'conversionData',
                name: 'conversionData'
            },
            { type: postbackParameterTypeName.utm, value: 'utm', name: 'utm' },
            { type: postbackParameterTypeName.target, value: 'target', name: 'target' },
            { type: postbackParameterTypeName.opt, value: 'opt', name: 'opt' },
            { type: postbackParameterTypeName.custom, value: 'custom', name: 'custom' }
        ] );
    } );

    it( 'Method removeSubId SHOULD remove an item from the controlArray and tempParameters and call groupParametersByType', async( done: DoneFn ) => {
        // given
        const index = 1;
        const controlArray = new UntypedFormArray( [
            new UntypedFormControl( 'subId1' ),
            new UntypedFormControl( 'subId2' ),
            new UntypedFormControl( 'subId3' ),
        ] );
        underTest.tempParameters = [
            { name: 'subId1', value: 'value1', type: 'utm' },
            { name: 'subId2', value: 'value2', type: 'utm' },
            { name: 'subId3', value: 'value3', type: 'utm' },
        ];

        spyOn( controlArray, 'removeAt' ).and.callThrough();
        spyOn( underTest.tempParameters, 'splice' ).and.callThrough();
        spyOn( underTest, 'groupParametersByType' ).and.stub();

        // when
        await underTest.removeSubId( index, controlArray );

        // then
        expect( controlArray.removeAt ).toHaveBeenCalledWith( index );
        expect( underTest.tempParameters.splice ).toHaveBeenCalledWith( index, 1 );
        setTimeout( () => {
            expect( underTest.groupParametersByType ).toHaveBeenCalled();
            done();
        }, 0 );
    } );

    it( 'Method translatePostbackParameter SHOULD translate each parameter name in the PostbackParameter array', () => {
        // given
        const parameters: PostbackParameter[] = [
            { name: 'parameter1', value: 'value1', type: 'FIXED' },
            { name: 'parameter2', value: 'value2', type: 'FIXED' },
            { name: 'parameter3', value: 'value3', type: 'FIXED' },
        ];
        spyOn( mockLocalizationService, 'localize' ).and.callFake( ( value: string ) => `Translated_${value}` );

        // when
        underTest.translatePostbackParameter( parameters );

        // then
        expect( mockLocalizationService.localize ).toHaveBeenCalledTimes( 3 );
        expect( parameters[0].name ).toBe( 'Translated_value1' );
        expect( parameters[1].name ).toBe( 'Translated_value2' );
        expect( parameters[2].name ).toBe( 'Translated_value3' );
    } );

    it( 'Method translatePostbackParameter SHOULD not translate parameter names WHEN PostbackParameter array is empty', () => {
        // given
        const parameters: PostbackParameter[] = [];
        spyOn( mockLocalizationService, 'localize' );

        // when
        underTest.translatePostbackParameter( parameters );

        // then
        expect( mockLocalizationService.localize ).not.toHaveBeenCalled();
    } );
} );

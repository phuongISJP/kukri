import { Component, Inject, OnInit } from '@angular/core';
import {
    ADDITIONAL_SUB_ID,
    customSubIdMessage,
    Item,
    ItemGroup,
    LocalizationService,
    optionalSubIdMessage,
    Postback,
    PostbackParameter,
    postbackParameterTypeName,
    postbackParameterTypes,
    PostbackSubId,
    PropertyTabPaths,
    SiteService
} from '../../../../shared';
import { TranslateService } from '@ngx-translate/core';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup,
    Validators
} from '@angular/forms';
import {
    removeError,
    setControlError
} from '../../../../shared/assets/scripts/customized/custom-validate';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import REQUIRED_ERROR_MESSAGE = ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE;
import CHARACTER_ERROR_MESSAGE = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;
import PARAMETER_ALREADY_EXISTS_ERROR_MESSAGE = ADDITIONAL_SUB_ID.PARAMETER_ALREADY_EXISTS_ERROR_MESSAGE;
import { mergeMap } from "rxjs/operators";

@Component( {
    templateUrl: 'update-postback-dialog.component.html',
    styleUrls: ['update-postback-dialog.component.scss']
} )

export class UpdatePostbackDialogComponent implements OnInit {
    constructor(
        public dialogRef: MatDialogRef<UpdatePostbackDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any,
        private siteService: SiteService,
        private translateService: TranslateService,
        private localizationService: LocalizationService,
        private formBuilder: UntypedFormBuilder,
        private dialog: MatDialog,
    ) {}

    get basePostbackUrlControl() {
        return this.editPostbackForm.get( 'basePostbackUrl' ) as UntypedFormControl;
    }

    get customSubIdInputControl() {
        return this.editPostbackForm.get( 'customSubIdInput' ) as UntypedFormGroup;
    }

    get conversionDataInputControl() {
        return this.editPostbackForm.get( 'conversionDataInput' ) as UntypedFormArray;
    }

    get utmSubIdInputControl() {
        return this.editPostbackForm.get( 'utmSubIdInput' ) as UntypedFormArray;
    }

    get targetSubIdInputControl() {
        return this.editPostbackForm.get( 'targetSubIdInput' ) as UntypedFormArray;
    }

    get optSubIdInputControl() {
        return this.editPostbackForm.get( 'optSubIdInput' ) as UntypedFormArray;
    }

    get postbackParametersControl() {
        return this.editPostbackForm.get( 'postbackParameters' ) as UntypedFormArray;
    }

    get postbackEnabledControl() {
        return this.editPostbackForm.get( 'postbackEnabled' ) as UntypedFormControl;
    }

    get postbackWhenConversionApprovedControl() {
        return this.editPostbackForm.get( 'postbackWhenConversionApproved' ) as UntypedFormControl;
    }

    siteId: number;
    postback: Postback = new Postback();
    postbackUrl: string;
    postbackParameters: PostbackParameter[];
    customSubIdMessage: string;
    optionSubIdMessage: string = optionalSubIdMessage;

    parameterTypesForSelector: ItemGroup[] = [];
    selectedParameterType: ItemGroup = new ItemGroup();
    isParameterTypeFixedSelected = false;

    conversionDataTypesForSelector: PostbackParameter[] = [];
    selectedConversionDataType: PostbackParameter = new PostbackParameter();

    utmSubIds: PostbackParameter[] = [];
    targetSubIds: PostbackParameter[] = [];
    optSubIds: PostbackParameter[] = [];
    tempParameters: PostbackParameter[] = [];
    isEditing = false;

    isLoading = false;
    isFailed = false;
    editPostbackForm: UntypedFormGroup;
    isHiddenForMobile = true;
    protected readonly postbackParameterTypeName = postbackParameterTypeName;
    protected readonly REQUIRED_ERROR_MESSAGE = REQUIRED_ERROR_MESSAGE;
    protected readonly JSON = JSON;
    protected readonly CHARACTER_ERROR_MESSAGE = CHARACTER_ERROR_MESSAGE;
    protected readonly PARAMETER_ALREADY_EXISTS_ERROR_MESSAGE = PARAMETER_ALREADY_EXISTS_ERROR_MESSAGE;
    protected readonly PropertyTabPaths = PropertyTabPaths;

    ngOnInit() {
        this.isLoading = true;
        this.postback = this.data.postback;
        this.initForm();
        this.handlePostback();
        this.basePostbackUrlControl.valueChanges.subscribe( value => {
            this.postback.basePostbackUrl = value;
            this.generatePostbackUrl();
        } );
        this.postbackParametersControl.valueChanges.subscribe( value => this.handlePostbackParametersWhenChanges( value ) );
        this.updatePostbackOnLanguageChange();
    }

    handlePostbackParametersWhenChanges( value: PostbackParameter[] ) {
        this.checkDuplicate( value );
        this.generatePostbackUrl();
    }

    isValueChange( i: number ) {
        if ( i > -1 ) {
            return this.postbackParametersControl.at( i ).value.name !== this.tempParameters[i].name
                || this.postbackParametersControl.at( i ).value.value !== this.tempParameters[i].value;
        }
    }

    checkDuplicate( value ) {
        const control = this.postbackParametersControl;
        value.forEach( ( item, index ) => {
            if ( item.name ) {
                const duplicate = value.filter( ( item2, index2 ) => {
                    return item.name === item2.name && index !== index2;
                } );
                if ( duplicate.length > 0 ) {
                    setControlError( control.at( index ).get( 'name' ), 'duplicate' );
                } else {
                    removeError( control.at( index ).get( 'name' ), 'duplicate' );
                }
            }
        } );
    }

    initForm() {
        this.editPostbackForm = this.formBuilder.group( {
            basePostbackUrl: new UntypedFormControl( this.postback.basePostbackUrl, Validators.required ),
            conversionDataInput: this.formBuilder.array( [] ),
            utmSubIdInput: this.formBuilder.array( [] ),
            targetSubIdInput: this.formBuilder.array( [] ),
            optSubIdInput: this.formBuilder.array( [] ),
            customSubIdInput: this.formBuilder.group( {
                value: new UntypedFormControl(),
                name: new UntypedFormControl(),
            } ),
            postbackParameters: this.formBuilder.array( [] ),
            postbackWhenConversionApproved: new UntypedFormControl( false ),
            postbackEnabled: new UntypedFormControl( false ),
        } );
    }

    handlePostback() {
        this.siteId = this.data.siteId;
        this.customSubIdMessage = customSubIdMessage;

        this.siteService.listPostbackConversionDataTypes()
            .pipe(
                mergeMap( ( postbackConversionDataTypes: Item[] ) => {
                    for ( const conversionDataType of postbackConversionDataTypes ) {
                        const conversionDataTypeForSelector =
                            new PostbackParameter(
                                postbackParameterTypeName.conversionData,
                                conversionDataType.value.toString(),
                                conversionDataType.value.toString() );
                        this.conversionDataTypesForSelector.push( conversionDataTypeForSelector );
                    }
                    this.selectedConversionDataType = this.conversionDataTypesForSelector[0];

                    for ( const parameterType of postbackParameterTypes ) {
                        const parameterTypeForSelector = new ItemGroup( parameterType.name, parameterType.value );
                        this.parameterTypesForSelector.push( parameterTypeForSelector );
                    }
                    this.selectedParameterType = this.parameterTypesForSelector[0];
                    this.isParameterTypeFixedSelected = true;

                    return this.siteService.listPostbackSubIds();
                } ),
                mergeMap( ( postbackSubId: PostbackSubId ) => {
                    for ( const subId of postbackSubId.utmSubIds ) {
                        this.utmSubIds.push( new PostbackParameter( postbackParameterTypeName.utm, subId, subId ) );
                    }

                    for ( const subId of postbackSubId.targetSubIds ) {
                        this.targetSubIds.push( new PostbackParameter( postbackParameterTypeName.target, subId, subId ) );
                    }

                    for ( const subId of postbackSubId.optSubIds ) {
                        this.optSubIds.push( new PostbackParameter( postbackParameterTypeName.opt, subId, subId ) );
                    }
                    this.sortPostbackParameterSelector();

                    return this.siteService.getPostback( this.siteId );
                } ) )
            .subscribe( { next: ( postback: Postback ) => {
                    this.postback = postback;
                    this.postbackUrl = this.siteService.generatePostbackUrl(
                        this.postback.postbackParameters,
                        this.postback.basePostbackUrl
                    );
                    this.isLoading = false;
                    this.basePostbackUrlControl.setValue( this.postback.basePostbackUrl );
                    this.updatePostbackParameter();
                },
                error: () => {
                    this.isFailed = true;
                    this.isLoading = false;
                } } );
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;
        this.preparePostback();
        this.siteService.updatePostback( this.siteId, this.postback ).subscribe(
            ( isUpdated: boolean ) => {
                if ( isUpdated ) {
                    this.dialogRef.close( this.postback );
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    preparePostback() {
        if ( JSON.stringify( this.postbackParametersControl.value ) === JSON.stringify( this.tempParameters ) ) {
            this.postbackParameters = this.postbackParametersControl.value.map( ( postbackParameter: PostbackParameter ) => {
                return new PostbackParameter( postbackParameter.type, postbackParameter.name, postbackParameter.value );
            } );
            this.postback.postbackParameters = this.postbackParameters;
            this.postback.basePostbackUrl = this.basePostbackUrlControl.value;
            this.postback.postbackEnabled = this.postbackEnabledControl.value;
            this.postback.postbackWhenConversionApproved = this.postbackWhenConversionApprovedControl.value;
            this.isEditing = false;
        } else {
            this.isEditing = true;
        }
    }

    generatePostbackUrl(): void {
        this.postbackUrl = this.siteService.generatePostbackUrl( this.postbackParametersControl.value, this.basePostbackUrlControl.value );
    }

    updatePostbackOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.generatePostbackUrl();
            this.sortPostbackParameterSelector();
        } );
    }

    updatePostbackParameter() {
        this.postbackParameters = this.postback.postbackParameters;
        this.sortingParametersByType( this.postbackParameters );
        this.postbackEnabledControl.setValue( this.postback.postbackEnabled );
        this.postbackWhenConversionApprovedControl.setValue( this.postback.postbackWhenConversionApproved );
        const formBuilder = this.formBuilder;

        this.postbackParameters.forEach( ( parameter ) => {
            this.postbackParametersControl.push( formBuilder.group( {
                type: new UntypedFormControl( parameter.type ),
                name: new UntypedFormControl( parameter.name, Validators.required ),
                value: new UntypedFormControl( parameter.value, Validators.required )
            } ) );
        } );
        this.tempParameters = this.postbackParametersControl.value;
        const addParameterToInputControl = ( parameter, inputControlArray ) => {
            inputControlArray.push( formBuilder.group( {
                type: new UntypedFormControl( parameter.type ),
                name: new UntypedFormControl( '' ),
                value: new UntypedFormControl( parameter.name ),
            } ) );
        };

        [this.optSubIds, this.targetSubIds, this.utmSubIds].forEach( ( parameters, index ) => {
            parameters.forEach( ( parameter ) => {
                addParameterToInputControl( parameter, [
                    this.optSubIdInputControl,
                    this.targetSubIdInputControl,
                    this.utmSubIdInputControl][index] );
            } );
        } );

        this.conversionDataTypesForSelector.forEach( ( parameter ) => {
            this.conversionDataInputControl.push( formBuilder.group( {
                name: new UntypedFormControl( '' ),
                value: new UntypedFormControl( parameter.name ),
                type: postbackParameterTypeName.conversionData
            } ) );
        } );
        setTimeout( () => {
            this.groupParametersByType();
        }, 0 );
    }

    groupParametersByType() {
        Object.values( postbackParameterTypeName ).forEach( ( type ) => {
            const elements = document.querySelectorAll( `[id^="${ type }"]` );
            if ( elements.length > 0 ) {
                for ( let i = 1; i < elements.length; i++ ) {
                    elements[i].classList.add( 'hidden' );
                }
                elements[0].classList.remove( 'hidden' );
            }
        } );
    }

    sortingParametersByType( parameters: PostbackParameter[] ) {
        const order = {
            [postbackParameterTypeName.conversionData]: 1,
            [postbackParameterTypeName.utm]: 2,
            [postbackParameterTypeName.target]: 3,
            [postbackParameterTypeName.opt]: 4,
            [postbackParameterTypeName.custom]: 5,
        };

        parameters.sort( ( a, b ) => {
            const typeA = a.type.toUpperCase();
            const typeB = b.type.toUpperCase();
            const orderA = order[typeA] || Number.MAX_SAFE_INTEGER;
            const orderB = order[typeB] || Number.MAX_SAFE_INTEGER;

            return orderA - orderB || typeA.localeCompare( typeB );
        } );
    }

    addCustomSubId(): void {
        const subId = this.customSubIdInputControl.value;
        this.addSubIdToControls(subId, postbackParameterTypeName.fixed);
        this.customSubIdInputControl.reset();
    }

    addSubId(index: number, inputControl: UntypedFormArray, ): void {
        const subId = inputControl.at(index).value;
        this.addSubIdToControls(subId, subId.type);
        inputControl.at(index).patchValue({ name: '' });
        inputControl.at(index).markAsPristine();
    }

    addSubIdToControls(subId: any, type: string): void {
        const newSubIdGroup = this.formBuilder.group({
            type: new UntypedFormControl(type),
            name: new UntypedFormControl(subId.name, Validators.required),
            value: new UntypedFormControl(subId.value, Validators.required),
        });

        this.postbackParametersControl.push(newSubIdGroup);
        this.tempParameters.push({
            type,
            name: subId.name,
            value: subId.value,
        });

        const postbackParameter = this.postbackParametersControl.value;
        this.sortingParametersByType(postbackParameter);
        this.postbackParametersControl.setValue(postbackParameter);

        this.sortingParametersByType(this.tempParameters);

        setTimeout(() => {
            this.groupParametersByType();
            this.postbackParametersControl.updateValueAndValidity();
        }, 0);
    }

    removeSubId( index: number, controlArray: UntypedFormArray ) {
        controlArray.removeAt( index );
        this.tempParameters.splice( index, 1 );
        setTimeout( () => {
            this.groupParametersByType();
        }, 0 );
    }

    translatePostbackParameter( parameters: PostbackParameter[] ) {
        parameters.forEach( ( parameter, index ) => {
            const newParameter = Object.create( parameter );
            parameters[index].name = this.localizationService.localize( newParameter.value.toString() );
        } );
    }

    sortCore = ( a: PostbackParameter, b: PostbackParameter ) => a.name.toUpperCase().localeCompare( b.name.toUpperCase() );

    sortPostbackParameterSelector() {
        this.conversionDataTypesForSelector.sort( this.sortCore );
        this.utmSubIds.sort( this.sortCore );
        this.targetSubIds.sort( this.sortCore );
        this.optSubIds.sort( this.sortWithEmbeddedNumber );
    }

    sortWithEmbeddedNumber = ( a: PostbackParameter, b: PostbackParameter ) => {
        const nameA = a.name.toUpperCase();
        const nameB = b.name.toUpperCase();
        return (nameA.localeCompare( nameB, undefined, { numeric: true } ));
    }

    postbackEnabled( status: boolean ) {
        this.editPostbackForm.get( 'postbackEnabled' ).patchValue( status );
        this.postback.postbackEnabled = status;
    }

    confirmChange( i: number ) {
        this.tempParameters[i] = this.postbackParametersControl.at( i ).value;
        this.postbackParametersControl.at( i ).markAsPristine();
    }

    undoChange( i: number ) {
        this.postbackParametersControl.at( i ).setValue( this.tempParameters[i] );
        this.postbackParametersControl.at( i ).markAsPristine();
    }

    closeDialog() {
        this.dialog.closeAll();
    }

    toggleShowMore( value: boolean ) {
        this.isHiddenForMobile = !this.isHiddenForMobile;
    }
}

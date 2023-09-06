import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {ADDITIONAL_SUB_ID, optionalSubIds, PropertyTabPaths, SiteService, SubId, SubIdGroup} from '../../../../shared';
import { TranslateService } from '@ngx-translate/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { removeError, setControlError } from 'src/app/shared/assets/scripts/customized/custom-validate';
import CHARACTER_ERROR_MESSAGE = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;

@Component( {
    templateUrl: 'update-sub-ids.component.html',
    styleUrls: ['update-sub-ids.component.scss']
} )

export class UpdateSubIdsComponent {
    constructor(
        private siteService: SiteService,
        private translate: TranslateService,
        private router: Router,
        private route: ActivatedRoute,
        private fb: FormBuilder ) {
    }

    get optionalSubIdsFormArray() {
        return this.editTrackingUrlForm.get( 'optionalSubIds' ) as FormArray;
    }

    get customSubIdsFormArray() {
        return this.editTrackingUrlForm.get( 'customSubIds' ) as FormArray;
    }

    get subIdNameControl() {
        return this.editTrackingUrlForm.get( 'subIdName' );
    }

    get subIdValueControl() {
        return this.editTrackingUrlForm.get( 'subIdValue' );
    }

    siteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    tempSubIds: SubId[] = [];
    isLoading: boolean = false;
    isFailed: boolean = false;
    optionalSubIdsList: SubId[] = optionalSubIds;
    customSubIdsList: SubId[] = [];
    editTrackingUrlForm: FormGroup;
    currentParams: string;
    trackingUrl: string;
    isDuplicateWhenAddNew = false;
    isDuplicateWhenEdit = false;
    protected JSON = JSON;
    protected readonly CHARACTER_ERROR_MESSAGE = CHARACTER_ERROR_MESSAGE;

    ngOnInit() {
        this.initForm();
        this.isLoading = true;
        this.route.params.subscribe( params => this.handleSubIds( params ) );
        this.editTrackingUrlForm.valueChanges.subscribe( ( value ) => this.processUpdateFormValue( value ) );
        this.customSubIdsFormArray.valueChanges.subscribe( ( value ) => this.handleCustomSubIdsFormArray( value ) );
        this.subIdNameControl.valueChanges.subscribe( ( value ) => this.handleSubIdNameControl( value ) );
    }

    initForm() {
        this.editTrackingUrlForm = this.fb.group( {
            optionalSubIds: this.fb.array( [] ),
            customSubIds: this.fb.array( [] ),
            subIdName: this.fb.control( '', [] ),
            subIdValue: this.fb.control( '', [] )
        } );
        this.optionalSubIdsList.forEach( ( subId: SubId ) => {
            this.optionalSubIdsFormArray.push( this.fb.group( {
                label: this.fb.control( subId.label ),
                value: this.fb.control( false ),
                name: this.fb.control( subId.name ),
            } ) );
        } );
    }

    update(event: any) {
        event.preventDefault();
        this.isLoading = true;
        this.isFailed = false;
        const subIdGroup: SubIdGroup = new SubIdGroup();
        let convertedOptionalSubIds: SubId[] = [];
        const optionalSubIdsSelected = this.optionalSubIdsFormArray.value.filter( ( subId: SubId ) => subId.value );
        if ( optionalSubIdsSelected.length > 0 ) {
            convertedOptionalSubIds = optionalSubIdsSelected.map( ( subId: SubId ) => {
                return new SubId( subId.label, '{' + subId.name + '}', subId.name );
            } );
        }
        subIdGroup.subIds = convertedOptionalSubIds.concat( this.customSubIdsList );
        if ( JSON.stringify( this.tempSubIds ) === JSON.stringify( this.customSubIdsList ) && this.editTrackingUrlForm.valid ) {
            this.siteService.updateSubIds( this.siteId, subIdGroup ).subscribe(
                ( isUpdated: boolean ) => {
                    if ( isUpdated ) {
                        this.router.navigate( [ PropertyTabPaths.showSubId, this.siteId] );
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
    }

    addCustomSubId() {
        if ( this.subIdNameControl.value && this.subIdValueControl.value && !this.isDuplicateWhenAddNew ) {
            const data = {
                label: this.subIdNameControl.value,
                value: this.subIdValueControl.value,
                name: this.subIdNameControl.value
            };
            this.customSubIdsFormArray.push(this.fb.group( {
                label: new FormControl( data.label ),
                value: new FormControl( data.value, [Validators.required] ),
                name: new FormControl( data.name, [Validators.required] ),
            } ) );
            this.tempSubIds.push( new SubId( data.label, data.value, data.name ) );
        }
        this.subIdNameControl.reset();
        this.subIdValueControl.reset();
    }

    removeCustomSubId( index: number ) {
        this.customSubIdsFormArray.removeAt( index );
        this.tempSubIds.splice( index, 1 );
    }

    prepareTrackingParams(otpSubIds: SubId[] = [], customSubIds: SubId[] = []) {
        const convertValues = otpSubIds.concat( customSubIds );
        convertValues.forEach( ( subId: SubId ) => {
            if ( subId.value) {
                subId.value = `{${subId.name}}`;
            }
        } );
        this.trackingUrl = this.siteService.generateTrackingUrl(convertValues, this.subIdGroup.baseTrackingUrl)
    }

    handleSubIds( params: Params ) {
        this.siteId = parseInt( params['siteId'] );
        this.siteService.listSubIds( this.siteId ).subscribe(
            ( subIdGroup: SubIdGroup ) => {
                if ( subIdGroup ) {
                    this.subIdGroup = subIdGroup;
                    this.trackingUrl = this.subIdGroup.baseTrackingUrl;
                }
                if ( this.subIdGroup.subIds.length > 0 ) {
                    this.optionalSubIdsList.forEach( ( optionalSubId: any ) => {
                        const subId = this.subIdGroup.subIds.find( ( subId: SubId ) => subId.name === optionalSubId.name );
                        optionalSubId.value = subId ? !!subId.value : false;
                    } );
                    this.optionalSubIdsFormArray.patchValue( this.optionalSubIdsList );
                    this.customSubIdsList = this.subIdGroup.subIds.filter( ( subId: SubId ) => {
                        return !optionalSubIds.find( ( optionalSubId: SubId ) => optionalSubId.name === subId.name );
                    } );
                    if ( this.customSubIdsList.length > 0 ) {
                        this.customSubIdsList.forEach( ( subId: SubId ) => {
                            this.customSubIdsFormArray.push( this.fb.group( {
                                label: new FormControl( subId.name ),
                                value: new FormControl( subId.value, [Validators.required] ),
                                name: new FormControl( subId.name, [Validators.required] ),
                            } ) );
                        } );
                    }
                    this.tempSubIds = this.customSubIdsList;
                }
                this.subIdGroup.baseTrackingUrl = subIdGroup.baseTrackingUrl;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    processUpdateFormValue( value: any ) {
        this.optionalSubIdsList = value.optionalSubIds.filter( ( subId: SubId ) => subId.value );
        this.customSubIdsList = value.customSubIds.map( ( subId: SubId ) => new SubId( subId.label, subId.value, subId.name ) );
        this.prepareTrackingParams( this.optionalSubIdsList, this.customSubIdsList );
    }

    handleSubIdNameControl( value: any ) {
        this.isDuplicateWhenAddNew = this.customSubIdsList.some( ( subId: SubId ) => subId.name === value )
            || optionalSubIds.some( ( subId: SubId ) => subId.name === value );
        if ( this.isDuplicateWhenAddNew ) {
            setControlError( this.subIdNameControl, 'duplicate' );
        } else {
            removeError( this.subIdNameControl, 'duplicate' );
        }
    }

    handleCustomSubIdsFormArray( value ) {
        const duplicateItems = value.filter( ( item: SubId, index: number ) => {
            const isDuplicate = value.findIndex( ( subId: SubId ) => subId.name && subId.name === item.name ) !== index;
            const isDuplicateWithOptionalSubIds = optionalSubIds.some( ( subId: SubId ) => subId.name === item.name );
            return isDuplicate || isDuplicateWithOptionalSubIds;
        } );

        this.isDuplicateWhenEdit = duplicateItems.length > 0;
        if ( this.isDuplicateWhenEdit ) {
            this.customSubIdsFormArray.controls.forEach( ( control ) => {
                const nameControl = control.get( 'name' );
                const isDuplicate = duplicateItems.some( ( item: SubId ) => item.name && item.name === nameControl.value );
                if ( isDuplicate ) {
                    setControlError( nameControl, 'duplicate' );
                }
            } );
        } else {
            this.customSubIdsFormArray.controls.forEach( ( control ) => {
                removeError( control.get( 'name' ), 'duplicate' );
            } );
        }
    }

    isValueChange( i: number ) {
        if ( i > -1 ) {
            return this.customSubIdsFormArray.at( i ).value.name !== this.tempSubIds[i].name
                || this.customSubIdsFormArray.at( i ).value.value !== this.tempSubIds[i].value;
        }
    }

    updateCustomSubId( i: number ) {
        this.tempSubIds[i] = this.customSubIdsFormArray.at( i ).value;
    }

    resetCustomSubId( i: number ) {
        this.customSubIdsFormArray.at( i ).patchValue( this.tempSubIds[i] );
    }

    isEditing() {
        return (JSON.stringify( this.tempSubIds ) !== JSON.stringify( this.customSubIdsList ));
    }

    protected readonly PropertyTabPaths = PropertyTabPaths;
}

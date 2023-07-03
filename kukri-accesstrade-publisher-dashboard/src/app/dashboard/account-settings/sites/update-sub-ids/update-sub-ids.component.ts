import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { optionalSubIds, SiteService, siteSubIdLimit, SubId, SubIdGroup } from '../../../../shared';
import { TranslateService } from '@ngx-translate/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validate } from "codelyzer/walkerFactory/walkerFn";

@Component( {
    templateUrl: 'update-sub-ids.component.html',
    styleUrls: ['update-sub-ids.component.scss']
} )

export class UpdateSubIdsComponent {
    constructor( private route: ActivatedRoute, private router: Router, private siteService: SiteService, private translate: TranslateService, private fb: FormBuilder ) {
    }

    siteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    tempSubIds: SubId[];
    isLoading: boolean = false;
    isFailed: boolean = false;
    hasInvalidSubId: boolean = false;
    optionalSubIdsList: SubId[] = optionalSubIds;
    customSubIdsList: SubId[] = [];
    editTrackingUrlForm: FormGroup;
    currentParams: string;
    isDuplicateWhenAddNew = false;
    isDuplicateWhenEdit = false;
    currentEditItemIndex: number;
    protected JSON = JSON;
    protected subIdPattern = /^[a-zA-Z0-9_]*$/;
    ngOnInit() {
        this.initForm();
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.listSubIds( this.siteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    this.subIdGroup = subIdGroup;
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
                                    label: [subId.name],
                                    value: [subId.value, [Validators.required, Validators.pattern( this.subIdPattern )]],
                                    name: [subId.name, Validators.required],
                                } ) );
                            } );
                        }
                        this.tempSubIds = this.customSubIdsList;
                    }
                    this.subIdGroup.baseTrackingUrl = subIdGroup.baseTrackingUrl;
                    this.validateSubIds();
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } );
        this.editTrackingUrlForm.valueChanges.subscribe( ( value ) => {
            this.optionalSubIdsList = value.optionalSubIds.filter( ( subId: SubId ) => subId.value );
            this.customSubIdsList = value.customSubIds.map( ( subId: SubId ) => new SubId(subId.label, subId.value, subId.name) );
            this.prepareTrackingParams( this.optionalSubIdsList, this.customSubIdsList );
        } );
        this.customSubIdsFormArray.valueChanges.subscribe((value) => this.nextStepValidates(value));
        this.subIdNameControl.valueChanges.subscribe( ( value ) => {
            this.isDuplicateWhenAddNew = this.customSubIdsList.some( ( subId: SubId ) => subId.name === value )
                || optionalSubIds.some( ( subId: SubId ) => subId.name === value );
            if (this.isDuplicateWhenAddNew) {
                this.subIdNameControl.setErrors( { duplicate: true } );
            } else {
                this.subIdNameControl.setErrors( null );
            }
        } );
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

    initForm() {
        this.editTrackingUrlForm = this.fb.group( {
            optionalSubIds: this.fb.array( [] ),
            customSubIds: this.fb.array( [] ),
            subIdName: this.fb.control( '' ),
            subIdValue: this.fb.control( '' )
        } );
        this.optionalSubIdsList.forEach( ( subId: SubId ) => {
            this.optionalSubIdsFormArray.push( this.fb.group( {
                label: this.fb.control( subId.label ),
                value: this.fb.control( false ),
                name: this.fb.control( subId.name ),
            } ) );
        } );
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;
        const subIdGroup: SubIdGroup = new SubIdGroup();
        subIdGroup.subIds = this.optionalSubIdsList.concat( this.customSubIdsList );
        if ( JSON.stringify( this.tempSubIds ) === JSON.stringify( this.customSubIdsList ) && this.editTrackingUrlForm.valid ) {
            this.siteService.updateSubIds( this.siteId, subIdGroup ).subscribe(
                ( isUpdated: boolean ) => {
                    if ( isUpdated ) {
                        this.router.navigate( ['/dashboard/account-settings/sites/sub-ids/show', this.siteId] );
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

    validateSubIds(): void {
        for ( let i = 0; i < siteSubIdLimit; i++ ) {
            if ( this.subIdGroup.subIds[i] && (!this.subIdGroup.subIds[i].name && this.subIdGroup.subIds[i].value
                || this.subIdGroup.subIds[i].name && !this.subIdGroup.subIds[i].value) ) {
                this.hasInvalidSubId = true;

                return;
            }
        }
        this.hasInvalidSubId = false;
    }

    addCustomSubId() {
        if ( this.subIdNameControl.value && this.subIdValueControl.value && !this.isDuplicateWhenAddNew ) {
            const data = {
                label: this.subIdNameControl.value,
                value: this.subIdValueControl.value,
                name: this.subIdNameControl.value
            };
            this.customSubIdsFormArray.push( this.fb.group( new SubId( data.label, data.value, data.name ) ) );
            this.tempSubIds.push( new SubId( data.label, data.value, data.name ) );
        }
        this.subIdNameControl.reset();
        this.subIdValueControl.reset();
    }

    removeCustomSubId( index: number ) {
        this.customSubIdsFormArray.removeAt( index );
        this.tempSubIds.splice( index, 1 );
    }

    prepareTrackingParams( otpSubIds: SubId[] = [], customSubIds: SubId[] = [] ) {
        this.currentParams = '';
        const otpSubIdsValue = otpSubIds.length > 0 ? otpSubIds.map( ( subId: SubId ) => {
            return new SubId( subId.label, '{' + subId.name + '}', subId.name );
        } ) : [];
        this.currentParams += otpSubIdsValue.concat( customSubIds ).map( ( subId: SubId ) => {
            return `${ subId.name }=${ subId.value }`;
        } ).join( '&' );
    }

    nextStepValidates( value ) {
        const duplicateItems = value.filter((item: SubId, index: number) => {
            const isDuplicate = value.findIndex((subId: SubId) => subId.name && subId.name === item.name) !== index;
            const isDuplicateWithOptionalSubIds = optionalSubIds.some((subId: SubId) => subId.name === item.name);
            return isDuplicate || isDuplicateWithOptionalSubIds;
        });

        this.isDuplicateWhenEdit = duplicateItems.length > 0;

        if (this.isDuplicateWhenEdit) {
            this.customSubIdsFormArray.controls.forEach((control) => {
                const nameControl = control.get('name');
                const isDuplicate = duplicateItems.some((item: SubId) => item.name && item.name === nameControl.value);
                if (isDuplicate) {
                    nameControl.setErrors({ duplicate: true });
                }
            });
        } else {
            this.customSubIdsFormArray.controls.forEach((control) => {
                control.get('name').setErrors(null);
            });
        }
    }
    isValueChange( i: number ) {
        return this.customSubIdsFormArray.at( i ).value.name !== this.tempSubIds[i].name
            ||  this.customSubIdsFormArray.at( i ).value.value !== this.tempSubIds[i].value;
    }

    updateCustomSubId( i: number ) {
        this.tempSubIds[i] = this.customSubIdsFormArray.at( i ).value;
        this.customSubIdsFormArray.at( i ).markAsPristine();
    }

    resetCustomSubId( i: number ) {
        this.customSubIdsFormArray.at( i ).patchValue( this.tempSubIds[i] );
        this.customSubIdsFormArray.at( i ).markAsPristine();
    }
}

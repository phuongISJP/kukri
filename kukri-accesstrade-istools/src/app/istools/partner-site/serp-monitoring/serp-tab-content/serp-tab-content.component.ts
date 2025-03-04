import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup,
    Validators
} from '@angular/forms';

import { forkJoin } from 'rxjs';

import {
    AlertsService,
    DELETE_KEYWORD_LIST_CONFIRM_MSG,
    DELETE_STR,
    DISABLE_STR,
    DISABLED_SETTING_MSG,
    ENABLE_STR,
    FAIL_TO_DELETE_KEYWORD_LIST_MSG,
    FREQUENCIES,
    KeywordList,
    KeywordListPayload,
    LIST_NAME_IS_REQUIRED,
    NO_STR,
    PopupConfiguration,
    SAVE_SETTING_FAILED_MSG,
    SAVE_SETTING_SUCCESS_MSG,
    SaveSettingPayload,
    SerpMonitoringService,
    UpdateKeywordListPayload,
    YES_STR
} from '../../../../shared';

@Component( {
    selector: 'app-serp-tab-content',
    templateUrl: './serp-tab-content.component.html',
    styleUrls: ['./serp-tab-content.component.scss'],
    animations: [
        trigger('fadeOut', [
            transition(':leave', [
                style({ opacity: 1 }),
                animate('0.5s ease-out', style({ opacity: 0 }))
            ] )
        ] )
    ]
} )

export class SerpTabContentComponent implements OnInit, OnChanges {
    @Input() countryCode: string;
    keywordForm: UntypedFormGroup;
    settingForm: UntypedFormGroup;
    frequencies = FREQUENCIES;
    keywordList: KeywordList[] = [];
    isAddnew = false;
    isNodata = false;
    confirmDeletePopupConfig: PopupConfiguration = new PopupConfiguration();
    isShowConfirmDeletePopup: boolean;
    isLoading: boolean;
    cities: string[] = [];
    isFailed = false;
    
    protected readonly LIST_NAME_IS_REQUIRED = LIST_NAME_IS_REQUIRED;
    constructor(
        private serpMonitoringService: SerpMonitoringService,
        private formBuilder: UntypedFormBuilder,
        private alertsService: AlertsService
    ) {
    }
    
    get keywordListControl() {
        return (this.keywordForm.get( 'keywordList' ) as UntypedFormArray);
    }

    get newListNameControl() {
        return this.keywordForm.get( 'newListName' );

    }

    get newListKeywordsControl() {
        return this.keywordForm.get( 'newListKeywords' );
    }
    ngOnInit(): void {
        this.initForm();
    }

    ngOnChanges(changes: SimpleChanges) {
        const countryCode = changes.countryCode;
        if (countryCode && countryCode.currentValue) {
            this.getSerpMonitoringData();
        }
    }

    initForm() {
        this.keywordForm = this.formBuilder.group( {
            newListName: new UntypedFormControl( null, Validators.required ),
            newListKeywords: new UntypedFormControl( null, Validators.required ),
            keywordList: this.formBuilder.array( [] )
        } );
        this.settingForm = this.formBuilder.group( {
            isMonitoringEnabled: new UntypedFormControl( false ),
            city: new UntypedFormControl( null, Validators.required ),
            frequency: new UntypedFormControl( this.frequencies[0].value ),
        } );
    }

    getSerpMonitoringData() {
        const observables = [
            this.serpMonitoringService.getKeywordList( this.countryCode ),
            this.serpMonitoringService.getSetting( this.countryCode ),
            this.serpMonitoringService.getCities( this.countryCode )
        ];
        this.isLoading = true;
        forkJoin( observables ).subscribe( {
            next: ( [keywordListResponse, settingResponse, cityResponse] ) => {
                this.keywordList = keywordListResponse;
                this.isNodata = this.keywordList.length === 0;
                this.keywordList.forEach( keyword => {
                    if ( !this.keywordListControl.controls.some( control => control.get( 'id' ).value === keyword.id ) ) {
                        this.keywordListControl.push( this.createKeywordListForm( keyword ) );
                    }
                } );
                this.settingForm.patchValue( {
                    isMonitoringEnabled: settingResponse.status === ENABLE_STR,
                    city: settingResponse.city,
                    frequency: FREQUENCIES.find( frequency => frequency.value === settingResponse.frequency ).value
                } );
                this.cities = cityResponse;
                this.isFailed = false;
                this.isLoading = false;
            },
            error: (error) => {
                this.isLoading = false;
                this.alertsService.showError( error.error.errorMessage );
            }
        } );
    }

    createKeywordListForm( keywordList: KeywordList ): UntypedFormGroup {
        return this.formBuilder.group( {
            id: new UntypedFormControl( keywordList.id ),
            category: new UntypedFormControl( keywordList.category, Validators.required ),
            keywords: new UntypedFormControl( keywordList.keywords, Validators.required ),
        } );
    }

    reloadKeywordList() {
        this.serpMonitoringService.getKeywordList( this.countryCode ).subscribe( {
            next: ( response ) => {
                this.keywordList = response;
                this.isNodata = this.keywordList.length === 0;
                this.keywordList.forEach( keyword => {
                    if ( !this.keywordListControl.controls.some( control => control.get( 'id' ).value === keyword.id ) ) {
                        this.keywordListControl.insert( 0, this.createKeywordListForm( keyword ) );
                    }
                } );
                this.isFailed = false;
            },
            error: (error) => {
                this.alertsService.showError( error.error.errorMessage );
            }
        } );
    }

    addNewKeywordList() {
        this.isAddnew = true;
        this.newListNameControl.setValidators( Validators.required );
        this.newListKeywordsControl.setValidators( Validators.required );
        this.newListNameControl.updateValueAndValidity();
        this.newListKeywordsControl.updateValueAndValidity();
    }

    cancelNewKeywordList() {
        this.isAddnew = false;
        this.newListNameControl.clearValidators();
        this.newListKeywordsControl.clearValidators();
        this.newListNameControl.updateValueAndValidity();
        this.newListKeywordsControl.updateValueAndValidity();
        this.newListNameControl.reset();
    }

    saveNewKeywordList( $event: string[] ) {
        const payload: KeywordListPayload = {
            countryCode: this.countryCode,
            category: this.newListNameControl.value,
            keywords: $event
        };
        this.serpMonitoringService.createKeywordList( payload ).subscribe( {
            next: () => {
                this.reloadKeywordList();
            },
            error: (error) => {
                this.alertsService.showError( error.error.errorMessage );
            }
        } );
        this.isAddnew = false;
    }

    editListName( index: number ) {
        const inputField = document.getElementById( 'category-input-' + index ) as HTMLInputElement;
        const listName = document.getElementById( 'category-' + index );
        if ( inputField && listName ) {
            inputField.classList.remove( 'hidden' );
            listName.classList.add( 'hidden' );
            inputField.value = listName.textContent;
        }
    }

    saveKeywords( $event: any, index: number ) {
        const id = this.keywordListControl.at( index ).get( 'id' ).value;
        const payload: UpdateKeywordListPayload = {
            category: this.keywordListControl.at( index ).get( 'category' ).value,
            keywords: $event
        };
        this.serpMonitoringService.updateKeywordList( id, payload ).subscribe( {
            next: () => {
                this.reloadKeywordList();
                this.keywordListControl.at( index ).get( 'category' ).patchValue( payload.category );
                this.keywordList[index].keywords = payload.keywords;
            },
            error: (error) => {
                this.alertsService.showError( error.error.errorMessage );
            }
        } );
    }

    cancelEditListName( index: number ) {
        this.keywordListControl.at( index ).patchValue( { category: this.keywordList[index].category } );
        this.closeEdit( index );
    }

    deletedKeywordList( index: number ) {
        this.setupConfirmDeletePopupConfig( index );
    }

    saveSetting() {
        const status = this.settingForm.value.isMonitoringEnabled ? ENABLE_STR : DISABLE_STR;
        const payload: SaveSettingPayload = {
            countryCode: this.countryCode, status, city: this.settingForm.value.city,
            frequency: FREQUENCIES.find( ( item ) => item.value === this.settingForm.value.frequency ).value.toString()
        };
        this.serpMonitoringService.saveSetting( payload ).subscribe( {
            next: () => {
                this.alertsService.showSuccess( status === ENABLE_STR ? SAVE_SETTING_SUCCESS_MSG : DISABLED_SETTING_MSG );
            },
            error: () => {
               this.alertsService.showError( SAVE_SETTING_FAILED_MSG );
            }
        } );
    }

    closeEdit( index: number ) {
        const inputField = document.getElementById( 'category-input-' + index ) as HTMLInputElement;
        const listName = document.getElementById( 'category-' + index );
        if ( inputField && listName ) {
            inputField.classList.add( 'hidden' );
            listName.classList.remove( 'hidden' );
        }
    }

    setupConfirmDeletePopupConfig( index: number ) {
        this.confirmDeletePopupConfig.title = DELETE_STR;
        this.confirmDeletePopupConfig.message = DELETE_KEYWORD_LIST_CONFIRM_MSG;
        this.confirmDeletePopupConfig.actionConfirmationButtonName = YES_STR;
        this.confirmDeletePopupConfig.actionCancellationButtonName = NO_STR;
        this.confirmDeletePopupConfig.isActionConfirmationButtonLeft = false;
        this.confirmDeletePopupConfig.itemIndex = index;
        this.isShowConfirmDeletePopup = true;
    }

    confirmDelete( $event: boolean ) {
        if ( $event ) {
            const keywordIndex = this.confirmDeletePopupConfig.itemIndex;
            const keywordId = this.keywordList[keywordIndex].id;
            this.serpMonitoringService.deleteKeywordList( keywordId )
                .subscribe( {
                    next: () => {
                        this.isShowConfirmDeletePopup = false;
                        this.keywordListControl.removeAt( keywordIndex );
                        this.keywordList.splice( keywordIndex, 1 );
                        this.isNodata = this.keywordListControl.length === 0;
                    },
                    error: (error) => {
                        this.alertsService.showError( FAIL_TO_DELETE_KEYWORD_LIST_MSG );
                    }
                } );
        } else {
            this.isShowConfirmDeletePopup = false;
        }
    }

    toggleChange( $event: MatSlideToggleChange ) {
            if ( !$event.checked ) {
                this.settingForm.value.isMonitoringEnabled = false;
                if (!this.settingForm.value.city) {
                    this.settingForm.patchValue({city: this.cities[0]});
                }
                this.saveSetting();
            }
    }
}

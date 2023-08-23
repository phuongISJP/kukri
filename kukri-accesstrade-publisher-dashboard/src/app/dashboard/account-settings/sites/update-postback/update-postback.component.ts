import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
    Postback,
    PostbackParameter,
    ItemGroup,
    Item,
    SubIdGroup,
    PostbackSubId,
    SubId
} from '../../../../shared/models';
import { SiteService } from '../../../../shared/services';
import {
    postbackParameterTypes,
    postbackParameterTypeValue, PropertyTabPaths
} from '../../../../shared/constants';
import { TranslateService } from '@ngx-translate/core';
import { LocalizationService } from '../../../../shared/services/common/localization.service';
import { postbackParameterTypeName, customSubIdMessage } from '../../../../shared/constants/account-settings';

@Component( {
    templateUrl: 'update-postback.component.html'
} )

export class UpdatePostbackComponent {
    siteId: number;
    postback: Postback = new Postback();
    postbackUrl: string;
    postbackParameter: PostbackParameter = new PostbackParameter();
    postbackParameters: PostbackParameter[];
    customSubIdMessage: string;

    // Parameter types selector
    parameterTypesForSelector: ItemGroup[] = [];
    selectedParameterType: ItemGroup = new ItemGroup();
    hasParameterTypeChildren: boolean = false;
    isParameterTypeFixedSelected: boolean = false;
    isParameterTypeSubIdDataSelected: boolean = false;
    isParameterTypeConversionDataSelected: boolean = false;
    isSubIdCustomSelected: boolean = false;

    // Conversion data types selector
    conversionDataTypesForSelector: ItemGroup[] = [];
    selectedConversionDataType: ItemGroup = new ItemGroup();
    hasConversionDataTypeChildren: boolean = false;

    // SubId data selector
    postbackSubId: PostbackSubId;
    subIdDataListForSelector: ItemGroup[] = [];
    utmSubIds: ItemGroup[] = [];
    targetSubIds: ItemGroup[] = [];
    optSubIds: ItemGroup[] = [];
    selectedSubIdData: ItemGroup = new ItemGroup();
    hasSubIdDataChildren: boolean = false;

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router, private route: ActivatedRoute, private siteService: SiteService, private translateService: TranslateService, private localizationService: LocalizationService ) {
    }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.customSubIdMessage = customSubIdMessage;

            this.siteService.listPostbackConversionDataTypes()
                .flatMap( ( postbackConversionDataTypes: Item[] ) => {
                    // Conversion data types selector
                    for ( let conversionDataType of postbackConversionDataTypes ) {
                        let conversionDataTypeForSelector = new ItemGroup( conversionDataType.value.toString(), conversionDataType.value);
                        this.conversionDataTypesForSelector.push( conversionDataTypeForSelector );
                    }
                    this.selectedConversionDataType = this.conversionDataTypesForSelector[0];

                    // Parameter types selector
                    for ( let parameterType of postbackParameterTypes ) {
                        let parameterTypeForSelector = new ItemGroup( parameterType.name, parameterType.value );
                        this.parameterTypesForSelector.push( parameterTypeForSelector );
                    }
                    this.selectedParameterType = this.parameterTypesForSelector[0];
                    this.isParameterTypeFixedSelected = true;

                    return this.siteService.listPostbackSubIds();
                } )
                .flatMap( ( postbackSubId: PostbackSubId ) => {
                    for ( let subId of postbackSubId.utmSubIds ) {
                        this.utmSubIds.push( new ItemGroup( subId, subId ) );
                    }

                    for ( let subId of postbackSubId.targetSubIds ) {
                        this.targetSubIds.push( new ItemGroup( subId, subId ) );
                    }

                    for ( let subId of postbackSubId.optSubIds ) {
                        this.optSubIds.push( new ItemGroup( subId, subId ) );
                    }
                    this.sortPostbackParameterSelector();

                    return this.siteService.getPostback( this.siteId );
                } )
                .subscribe( ( postback: Postback ) => {
                        this.postback = postback;
                        this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
                        this.isLoading = false;
                        this.updatePostbackOnLanguageChange();
                        this.updatePostbackParameter();
                    },
                    error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    } );
        } );
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;

        this.siteService.updatePostback( this.siteId, this.postback ).subscribe(
            ( isUpdated: boolean ) => {
                if ( isUpdated ) {
                    this.router.navigate( ['/dashboard/account-settings/sites/postback/show', this.siteId] );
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

    upsertPostbackParameter(): void {
        // update
        for ( let i: number = 0; i < this.postback.postbackParameters.length; i++ ) {
            if ( this.postback.postbackParameters[i].name == this.postbackParameter.name ) {
                this.postback.postbackParameters[i].value = this.postbackParameter.value;
                this.postback.postbackParameters[i].type = this.selectedParameterType.name;
                this.generatePostbackUrl();
                this.resetParameterInput();

                return;
            }
        }

        // insert
        let parameter = new PostbackParameter(
            this.selectedParameterType.name,
            this.postbackParameter.name,
            this.postbackParameter.value );
        this.postback.postbackParameters.push( parameter );
        this.generatePostbackUrl();
        this.resetParameterInput();
        this.updatePostbackParameter();

    }

    deletePostbackParameter( parameterName: string ): void {
        for ( let i: number = 0; i < this.postback.postbackParameters.length; i++ ) {
            if ( this.postback.postbackParameters[i].name == parameterName ) {
                this.postback.postbackParameters.splice( i, 1 );

                break;
            }
        }

        this.generatePostbackUrl();
        this.updatePostbackParameter();
    }

    onPostbackParameterTypeChanged( selectedParameterType: ItemGroup ): void {
        this.selectedParameterType = selectedParameterType;

        switch ( this.selectedParameterType.name ) {
            case postbackParameterTypeName.utm:
                this.selectedSubIdData = this.utmSubIds[0];
                this.postbackParameter.value = this.selectedSubIdData.value.toString();
                this.isParameterTypeFixedSelected = false;
                this.isParameterTypeSubIdDataSelected = true;
                this.isParameterTypeConversionDataSelected = false;
                this.isSubIdCustomSelected = false;
                this.subIdDataListForSelector = this.utmSubIds;
                break;
            case postbackParameterTypeName.target:
                this.selectedSubIdData = this.targetSubIds[0];
                this.postbackParameter.value = this.selectedSubIdData.value.toString();
                this.isParameterTypeFixedSelected = false;
                this.isParameterTypeSubIdDataSelected = true;
                this.isParameterTypeConversionDataSelected = false;
                this.isSubIdCustomSelected = false;
                this.subIdDataListForSelector = this.targetSubIds;
                break;
            case postbackParameterTypeName.opt:
                this.selectedSubIdData = this.optSubIds[0];
                this.postbackParameter.value = this.selectedSubIdData.value.toString();
                this.isParameterTypeFixedSelected = false;
                this.isParameterTypeSubIdDataSelected = true;
                this.isParameterTypeConversionDataSelected = false;
                this.isSubIdCustomSelected = false;
                this.subIdDataListForSelector = this.optSubIds;
                break;
            case postbackParameterTypeName.custom:
                this.isParameterTypeFixedSelected = false;
                this.isParameterTypeSubIdDataSelected = false;
                this.isParameterTypeConversionDataSelected = false;
                this.isSubIdCustomSelected = true;
                this.subIdDataListForSelector = this.optSubIds;
                break;
            case postbackParameterTypeName.conversionData:
                this.postbackParameter.value = this.selectedConversionDataType.value.toString();
                this.isParameterTypeFixedSelected = false;
                this.isParameterTypeSubIdDataSelected = false;
                this.isParameterTypeConversionDataSelected = true;
                this.isSubIdCustomSelected = false;
                break;
            default:
                this.postbackParameter.value = '';
                this.isParameterTypeFixedSelected = true;
                this.isParameterTypeSubIdDataSelected = false;
                this.isParameterTypeConversionDataSelected = false;
                this.isSubIdCustomSelected = false;
                break;
        }
    }

    onPostbackSubIdDataChanged( selectedSubIdData: ItemGroup ): void {
        this.selectedSubIdData = selectedSubIdData;
        this.postbackParameter.value = this.selectedSubIdData.value.toString();
    }

    onPostbackConversionDataTypeChanged( selectedConversionDataType: ItemGroup ): void {
        this.selectedConversionDataType = selectedConversionDataType;
        this.postbackParameter.value = this.selectedConversionDataType.value.toString();
    }

    generatePostbackUrl(): void {
        this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
    }

    updatePostbackOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.generatePostbackUrl();
            this.updatePostbackParameter();
            this.sortPostbackParameterSelector();
        } );
    }

    resetParameterInput(): void {
        this.postbackParameter.name = '';

        switch ( this.selectedParameterType.value ) {
            case postbackParameterTypeValue.subIdData:
                this.selectedSubIdData = this.subIdDataListForSelector[0];
                this.postbackParameter.value = this.selectedSubIdData.name;
                break;
            case postbackParameterTypeValue.conversionData:
                this.selectedConversionDataType = this.conversionDataTypesForSelector[0];
                this.postbackParameter.value = this.selectedConversionDataType.name;
                break;
            default:
                this.postbackParameter.value = '';
                break;
        }
    }

    updatePostbackParameter() {
        this.postbackParameters = [];
        let index: number = 0;
        for ( let parameter of this.postback.postbackParameters ) {
            this.postbackParameters[index] = Object.assign( {}, parameter );
            if ( parameter.type != postbackParameterTypeName.fixed ) {
                this.postbackParameters[index].value = this.localizationService.localize( parameter.value );
            }
            this.postbackParameters[index].type = this.localizationService.localize( parameter.type );
            index++;
        }
    }

    translatePostbackParameter( parameters: ItemGroup[] ) {
        let index = 0;
        for ( let parameter of parameters ) {
            let newParameter = Object.create( parameter );
            parameters[ index ].name = this.localizationService.localize( newParameter.value.toString() );
            index++;
        }
    }

    translatePostbackParameterSelectorName() {
        this.translatePostbackParameter( this.conversionDataTypesForSelector );
        this.translatePostbackParameter( this.utmSubIds );
        this.translatePostbackParameter( this.targetSubIds );
        this.translatePostbackParameter( this.optSubIds );
    }

    sortCore: any = function(itemGroupA: ItemGroup, itemGroupB: ItemGroup) {
        let nameA: string = itemGroupA.name.toUpperCase();
        let nameB: string = itemGroupB.name.toUpperCase();
        if (nameA < nameB) {
            return -1;
        }
        if (nameA > nameB) {
            return 1;
        }
        return 0;
    };

    sortPostbackParameterSelector() {
        this.translatePostbackParameterSelectorName();
        this.conversionDataTypesForSelector.sort( this.sortCore );
        this.utmSubIds.sort( this.sortCore );
        this.targetSubIds.sort( this.sortCore );
        this.optSubIds.sort( this.sortWithEmbeddedNumber );
    }

    sortWithEmbeddedNumber: any = function( itemGroupA: ItemGroup, itemGroupB: ItemGroup ) {
        let nameA: string = itemGroupA.name.toUpperCase();
        let nameB: string = itemGroupB.name.toUpperCase();
        return (nameA.localeCompare( nameB, undefined, { numeric: true } ) );
    }

    protected readonly PropertyTabPaths = PropertyTabPaths;
}

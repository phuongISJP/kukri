import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Postback, PostbackParameter, ItemGroup, Value, SubIdGroup } from '../../../../shared/models';
import { SiteService } from '../../../../shared/services';
import { hasPostbackParameterTypeChildren, hasPostbackConversionDataTypeChildren, hasPostbackSubIdDataChildren, postbackParameterTypes, postbackParameterTypeFixed, postbackParameterTypeSubIdData, postbackParameterTypeConversionData } from '../../../../shared/constants';

@Component( {
    templateUrl: 'update-postback.component.html'
})

export class UpdatePostbackComponent {
    siteId: number;
    postback: Postback = new Postback();
    postbackUrl: string;
    postbackParameter: PostbackParameter = new PostbackParameter();

    // Parameter types selector
    postbackParameterTypes4Selector: ItemGroup[] = [];
    selectedPostbackParameterType: ItemGroup = new ItemGroup();
    hasPostbackParameterTypeChildren: boolean = hasPostbackParameterTypeChildren;
    isPostbackParameterTypeFixedSelected: boolean = false;
    isPostbackParameterTypeSubIdDataSelected: boolean = false;
    isPostbackParameterTypeConversionDataSelected: boolean = false;

    // Conversion data types selector
    postbackConversionDataTypes4Selector: ItemGroup[] = [];
    selectedPostbackConversionDataType: ItemGroup = new ItemGroup();
    hasPostbackConversionDataTypeChildren: boolean = hasPostbackConversionDataTypeChildren;

    // SubId data selector
    postbackSubIdDataList4Selector: ItemGroup[] = [];
    selectedPostbackSubIdData: ItemGroup = new ItemGroup();
    hasPostbackSubIdDataChildren: boolean = hasPostbackSubIdDataChildren;

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router, private route: ActivatedRoute, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );

            this.siteService.listPostbackConversionDataTypes()
                .flatMap(( postbackConversionDataTypes: Value[] ) => {
                    // Conversion data types selector
                    for ( let postbackConversionDataType of postbackConversionDataTypes ) {
                        let postbackConversionDataType4Selector = new ItemGroup( postbackConversionDataType.value );
                        this.postbackConversionDataTypes4Selector.push( postbackConversionDataType4Selector );
                    }
                    this.selectedPostbackConversionDataType = this.postbackConversionDataTypes4Selector[0];

                    return this.siteService.listSubIds( this.siteId );
                })
                .flatMap(( subIdGroup: SubIdGroup ) => {

                    // SubId data selector
                    for ( let subId of subIdGroup.subIds ) {
                        if ( !subId.value ) { continue; }

                        let postbackSubIdData4Selector = new ItemGroup( subId.value );
                        this.postbackSubIdDataList4Selector.push( postbackSubIdData4Selector );
                    }

                    if ( this.postbackSubIdDataList4Selector.length > 0 ) {
                        this.selectedPostbackSubIdData = this.postbackSubIdDataList4Selector[0];
                    }

                    // Parameter types selector
                    for ( let postbackParameterType of postbackParameterTypes ) {
                        if ( this.postbackSubIdDataList4Selector.length == 0
                            && postbackParameterType.value == postbackParameterTypeSubIdData ) {
                            continue;
                        }

                        let postbackParameterType4Selector = new ItemGroup( postbackParameterType.name, postbackParameterType.value );
                        this.postbackParameterTypes4Selector.push( postbackParameterType4Selector );
                    }
                    this.selectedPostbackParameterType = this.postbackParameterTypes4Selector[0];
                    this.isPostbackParameterTypeFixedSelected = true;

                    return this.siteService.getPostback( this.siteId );
                })
                .subscribe(( postback: Postback ) => {
                    this.postback = postback;
                    this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                });
        });
    }
    
    update() {
        this.isLoading = true;
        this.isFailed = false;

        this.siteService.updatePostback( this.siteId, this.postback).subscribe(
            ( isUpdated: boolean ) => {
                if (isUpdated) {
                    this.router.navigate(['/dashboard/account-settings/sites/postback/show', this.siteId]);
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
                this.postback.postbackParameters[i].type = this.selectedPostbackParameterType.name;
                this.generatePostbackUrl();
                
                return;
            }
        }

        // insert
        let postbackParameter = new PostbackParameter(
            this.selectedPostbackParameterType.name,
            this.postbackParameter.name,
            this.postbackParameter.value );
        this.postback.postbackParameters.push( postbackParameter );
        this.generatePostbackUrl();
    }

    deletePostbackParameter( postbackParameterName: string ): void {
        for ( let i: number = 0; i < this.postback.postbackParameters.length; i++ ) {
            if ( this.postback.postbackParameters[i].name == postbackParameterName ) {
                this.postback.postbackParameters.splice( i, 1 );

                break;
            }
        }

        this.generatePostbackUrl();
    }

    onPostbackParameterTypeChanged( selectedPostbackParameterType: ItemGroup ): void {
        this.selectedPostbackParameterType = selectedPostbackParameterType;

        switch ( this.selectedPostbackParameterType.value ) {
            case postbackParameterTypeSubIdData:
                this.postbackParameter.value = this.selectedPostbackSubIdData.name;
                this.isPostbackParameterTypeFixedSelected = false;
                this.isPostbackParameterTypeSubIdDataSelected = true;
                this.isPostbackParameterTypeConversionDataSelected = false;
                break;
            case postbackParameterTypeConversionData:
                this.postbackParameter.value = this.selectedPostbackConversionDataType.name;
                this.isPostbackParameterTypeFixedSelected = false;
                this.isPostbackParameterTypeSubIdDataSelected = false;
                this.isPostbackParameterTypeConversionDataSelected = true;
                break;
            default:
                this.postbackParameter.value = '';
                this.isPostbackParameterTypeFixedSelected = true;
                this.isPostbackParameterTypeSubIdDataSelected = false;
                this.isPostbackParameterTypeConversionDataSelected = false;
                break;
        }
    }

    onPostbackSubIdDataChanged( selectedPostbackSubIdData: ItemGroup ): void {
        this.selectedPostbackSubIdData = selectedPostbackSubIdData;
        this.postbackParameter.value = selectedPostbackSubIdData.name;
    }

    onPostbackConversionDataTypeChanged( selectedPostbackConversionDataType: ItemGroup ): void {
        this.selectedPostbackConversionDataType = selectedPostbackConversionDataType;
        this.postbackParameter.value = this.selectedPostbackConversionDataType.name;
    }

    generatePostbackUrl() {
        this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
    }
}
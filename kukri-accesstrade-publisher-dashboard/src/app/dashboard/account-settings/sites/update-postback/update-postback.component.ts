import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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

    postbackParameterTypes4Selector: ItemGroup[] = [];
    selectedPostbackParameterType: ItemGroup = new ItemGroup();
    isPostbackParameterTypeFixedSelected: boolean = false;
    isPostbackParameterTypeSubIdDataSelected: boolean = false;
    isPostbackParameterTypeConversionDataSelected: boolean = false;
    hasPostbackParameterTypeChildren: boolean = hasPostbackParameterTypeChildren;

    postbackConversionDataTypes4Selector: ItemGroup[] = [];
    selectedPostbackConversionDataType: ItemGroup = new ItemGroup();
    hasPostbackConversionDataTypeChildren: boolean = hasPostbackConversionDataTypeChildren;

    postbackSubIdDataList4Selector: ItemGroup[] = [];
    selectedPostbackSubIdData: ItemGroup = new ItemGroup();
    hasPostbackSubIdDataChildren: boolean = hasPostbackSubIdDataChildren;

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        for ( let postbackParameterType of postbackParameterTypes ) {
            let postbackParameterType4Selector = new ItemGroup( postbackParameterType.name, postbackParameterType.value );
            this.postbackParameterTypes4Selector.push( postbackParameterType4Selector );
        }
        this.selectedPostbackParameterType = this.postbackParameterTypes4Selector[0];
        this.isPostbackParameterTypeFixedSelected = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );

            this.siteService.listPostbackConversionDataTypes()
                .flatMap(( postbackConversionDataTypes: Value[] ) => {
                    for ( let postbackConversionDataType of postbackConversionDataTypes ) {
                        let postbackConversionDataType4Selector = new ItemGroup( postbackConversionDataType.value );
                        this.postbackConversionDataTypes4Selector.push( postbackConversionDataType4Selector );
                    }
                    this.selectedPostbackConversionDataType = this.postbackConversionDataTypes4Selector[0];
                    return this.siteService.listSubIds( this.siteId );
                })
                .flatMap(( subIdGroup: SubIdGroup ) => {
                    for ( let subId of subIdGroup.subIds ) {
                        let postbackSubIdData4Selector = new ItemGroup( subId.value );
                        this.postbackSubIdDataList4Selector.push( postbackSubIdData4Selector );
                    }
                    this.selectedPostbackSubIdData = this.postbackSubIdDataList4Selector[0];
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

    upsertPostbackParameter(): void {
        for (let i: number = 0; i < this.postback.postbackParameters.length; i++) {
            // update
            if (this.postback.postbackParameters[i].name == this.postbackParameter.name) {
                this.postback.postbackParameters[i].value = this.postbackParameter.value;
                this.postback.postbackParameters[i].type = this.selectedPostbackParameterType.name;
                
                break;
            }
            
            // insert 
            if ( i + 1 == this.postback.postbackParameters.length ) {
                let postbackParameter = new PostbackParameter(
                    this.selectedPostbackParameterType.name,
                    this.postbackParameter.name,
                    this.postbackParameter.value );
                
                this.postback.postbackParameters.push( postbackParameter );
            }
        }
        
        this.generatePostbackUrl();
        this.postbackParameter.name = '';
        this.postbackParameter.value = '';
    }
    
    deletePostbackParameter(postbackParameterName: string): void {
        for (let i: number = 0; i < this.postback.postbackParameters.length; i++) {
            if (this.postback.postbackParameters[i].name == postbackParameterName) {
                this.postback.postbackParameters.splice(i, 1);
                
                break;
            }
        }
        
        this.generatePostbackUrl();
    }

    onPostbackParameterTypeChanged( selectedPostbackParameterType: ItemGroup ): void {
        this.selectedPostbackParameterType = selectedPostbackParameterType;

        this.isPostbackParameterTypeFixedSelected = this.selectedPostbackParameterType.value == postbackParameterTypeFixed;
        this.isPostbackParameterTypeSubIdDataSelected = this.selectedPostbackParameterType.value == postbackParameterTypeSubIdData;
        this.isPostbackParameterTypeConversionDataSelected = this.selectedPostbackParameterType.value == postbackParameterTypeConversionData;

        if ( this.isPostbackParameterTypeFixedSelected ) {
            this.postbackParameter.value = '';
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
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Postback } from '../../../../shared/models';
import { SiteService, LocalizationService } from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import {postbackParameterTypeName, PropertyTabPaths} from '../../../../shared/constants/account-settings';
import { PostbackParameter } from '../../../../shared/models/account-settings/postback.model';

@Component( {
    templateUrl: 'show-postback.component.html'
})

export class ShowPostbackComponent {

    constructor( private route: ActivatedRoute, private siteService: SiteService, private translateService: TranslateService, private localizationService: LocalizationService ) {
    }
    siteId: number;
    postback: Postback = new Postback();
    localizedPostbankParameters: PostbackParameter[] = [];
    postbackUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;

    protected readonly PropertyTabPaths = PropertyTabPaths;

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.getPostback( this.siteId ).subscribe(
                ( postback: Postback ) => {
                    this.postback = postback;
                    this.localizeConversionData();
                    this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
                    this.isLoading = false;
                    this.updatePostbackOnLanguageChange();
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }

    updatePostbackOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.localizeConversionData();
            this.postbackUrl = this.siteService.generatePostbackUrl( this.localizedPostbankParameters, this.postback.basePostbackUrl );
        } );
    }

    private localizeConversionData() {
        for ( let index in this.postback.postbackParameters ) {
            this.localizedPostbankParameters[ index ] = JSON.parse( JSON.stringify( this.postback.postbackParameters[ index ] ) );
            if ( this.localizedPostbankParameters[ index ].type != postbackParameterTypeName.fixed ) {
                this.localizedPostbankParameters[ index ].value = this.localizationService.localize( this.localizedPostbankParameters[ index ].value );
            }
            this.localizedPostbankParameters[ index ].type = this.localizationService.localize( this.localizedPostbankParameters[ index ].type );
        }
    }
}
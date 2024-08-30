import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
    LocalizationService,
    Postback,
    PostbackParameter,
    postbackParameterTypeName,
    PropertyTabPaths,
    SiteService
} from '../../../../shared';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { UpdatePostbackDialogComponent } from '../update-postback-dialog/update-postback-dialog.component';

@Component( {
    templateUrl: 'show-postback.component.html',
    styleUrls: [ 'show-postback.component.scss' ]
})

export class ShowPostbackComponent implements OnInit {

    constructor(
        private route: ActivatedRoute,
        private siteService: SiteService,
        private translateService: TranslateService,
        private localizationService: LocalizationService,
        private dialog: MatDialog,
    ) {

    }

    siteId: number;
    postback: Postback = new Postback();
    localizedPostbackParameters: PostbackParameter[] = [];
    postbackUrl: string;
    isLoading = false;
    isFailed = false;
    isMobile = window.innerWidth < 768;
    groupedParameters: { type: string, parameters: PostbackParameter[] }[] = [];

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
            this.postbackUrl = this.siteService.generatePostbackUrl( this.localizedPostbackParameters, this.postback.basePostbackUrl );
        } );
    }

    openEditPostbackDialog() {
        const dialogRef = this.dialog.open( UpdatePostbackDialogComponent, {
            maxHeight: '90%',
            width: '60%',
            panelClass: 'custom-dialog',
            ...(this.isMobile && {
                width: '100%',
                height: '100%',
                maxWidth: '100%',
                maxHeight: '100%',
                borderRadius: 0,
            }),
            data: {
                siteId: this.siteId,
                postback: this.postback
            }
        });
        dialogRef.afterClosed().subscribe( ( data ) => {
            if ( data ) {
                this.postback = data;
                this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
                this.groupParametersByType( this.postback.postbackParameters );
            }
        });
    }

    groupParametersByType(postbackParameters: PostbackParameter[] = this.postback.postbackParameters) {
        const grouped = new Map<string, PostbackParameter[]>();
        postbackParameters.forEach(( item: PostbackParameter) => {
            if (!grouped.has(item.type)) {
                grouped.set(item.type, []);
            }
            grouped.get(item.type).push(item);
        });
        this.groupedParameters = Array.from(grouped, ([type, parameters]) => ({ type, parameters }));
    }

    localizeConversionData() {
        for ( const index in this.postback.postbackParameters ) {
            this.localizedPostbackParameters[ index ] = JSON.parse( JSON.stringify( this.postback.postbackParameters[ index ] ) );
            if ( this.localizedPostbackParameters[ index ].type != postbackParameterTypeName.fixed ) {
                this.localizedPostbackParameters[ index ].value = this.localizationService.localize( this.localizedPostbackParameters[ index ].value );
            }
            this.localizedPostbackParameters[ index ].type = this.localizationService.localize( this.localizedPostbackParameters[ index ].type );
        }
        this.groupParametersByType(this.localizedPostbackParameters);
    }
}

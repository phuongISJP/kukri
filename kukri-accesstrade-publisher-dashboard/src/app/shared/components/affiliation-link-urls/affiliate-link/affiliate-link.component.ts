import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { LocalStorageService } from '../../../services';
import { HIDE_SUB_ID, SHOW_SUB_ID } from '../../../constants/custom-creative/custom-creative';
import { QuickLink } from '../../../models';
import { localStorageName } from '../../../constants';

@Component( {
    selector: 'at-affiliate-link',
    templateUrl: 'affiliate-link.component.html',
    styleUrls: ['../affiliation-link-urls.component.css']
} )

export class AffiliateLinkComponent implements OnInit {

    @Input() linkTitle: string;
    @Input() link: string;
    @Output() copyAffiliateLink: EventEmitter<any> = new EventEmitter<any>();
    @Output() shareAffiliateLink: EventEmitter<any> = new EventEmitter<any>();

    toggleSubIdsVisibleText = SHOW_SUB_ID;
    subIds: string;
    urlWithoutSubIds: string;
    isShowSubIds = false;
    resultUrl: string;
    urlsShowing: string[] = [];

    constructor(
        private localStorageService: LocalStorageService,
    ) {

    }

    ngOnInit() {
        const affiliateLink = this.link;
        this.subIds = affiliateLink.split( '?' )[1];
        this.urlWithoutSubIds = affiliateLink.split( '?' )[0];
        this.urlsShowing = JSON.parse( this.localStorageService.getStringItem( localStorageName.urlsShowing ) ) || [];
        this.isShowSubIds = this.urlsShowing.includes( this.link );
        this.toggleSubIdsVisibleText = this.isShowSubIds ? HIDE_SUB_ID : SHOW_SUB_ID;
        this.resultUrl = this.urlWithoutSubIds + (this.isShowSubIds ? '?' + this.subIds : '');
    }

    onCopy( isCopied: boolean, affiliateLink: string ) {
        console.log( 'isCopied', isCopied );
        console.log( 'affiliateLink', affiliateLink );
        this.copyAffiliateLink.emit( { isCopied, affiliateLink } );
    }

    share( affiliateLink: string ) {
        this.shareAffiliateLink.emit( affiliateLink );
    }

    toggle() {
        this.isShowSubIds = !this.isShowSubIds;
        if ( this.subIds ) {
            this.isShowSubIds ? this.urlsShowing.push( this.link ) : this.urlsShowing.splice( this.urlsShowing.indexOf( this.link ), 1 );
            this.urlsShowing = [...new Set( this.urlsShowing )];
            this.localStorageService.setItem( localStorageName.urlsShowing, JSON.stringify( this.urlsShowing ) );
            this.resultUrl = this.urlWithoutSubIds + (this.isShowSubIds ? '?' + this.subIds : '');
        } else {
            this.resultUrl = this.urlWithoutSubIds;
        }
        this.toggleSubIdsVisibleText = this.isShowSubIds ? HIDE_SUB_ID : SHOW_SUB_ID;
    }
}


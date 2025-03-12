import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { LocalStorageService } from '../../../services';
import { SubId } from '../../../models';
import { localStorageName } from '../../../constants';
import { SHOW_SUB_ID } from 'src/app/shared/constants/custom-creative/custom-creative';
import { Clipboard } from "@angular/cdk/clipboard";

@Component( {
    selector: 'at-affiliate-link',
    templateUrl: 'affiliate-link.component.html',
    styleUrls: ['../affiliation-link-urls.component.scss']
} )

export class AffiliateLinkComponent implements OnInit, OnChanges {

    @Input() linkTitle: string;
    @Input() link: string;
    @Input() subIds: SubId[];
    @Input() hideSubIdCheckbox: boolean = false;
    @Input() isAffiliateLink: boolean = false;
    @Input() breakLine = true;
    @Output() copyAffiliateLink: EventEmitter<any> = new EventEmitter<any>();
    @Output() shareAffiliateLink: EventEmitter<any> = new EventEmitter<any>();

    urlWithoutSubIds: string;
    isShowSubIds = false;
    subIdsString: string;
    siteId: number;
    resultUrl: string;
    urlsShowing: string[] = [];
    urlWithSubIds: string;
    defaultParams = '';
    protected readonly decodeURIComponent = decodeURIComponent;

    protected readonly SHOW_SUB_ID = SHOW_SUB_ID;
    constructor(
        private localStorageService: LocalStorageService,
        private clipboard: Clipboard
    ) {
    }


    ngOnInit() {
        this.handleAffiliateLink();
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes.link && changes.link.currentValue) {
            this.handleAffiliateLink();
        }
    }

    handleAffiliateLink = () => {
        const affiliateLink = this.link;
        if ( this.isAffiliateLink ) {
            this.defaultParams = affiliateLink.split( '?' )[1];
        }
        if ( this.defaultParams ) {
            const defaultParams: SubId[] = this.defaultParams.split( '&' ).map( ( param: string ) => {
                const [name, value] = param.split( '=' );
                return { name, value };
            } );
            this.subIds = defaultParams.concat( this.subIds);
            this.subIds = this.subIds.filter( ( subId: SubId, index: number, self: SubId[] ) => {
                return self.findIndex( ( subId2: SubId ) => subId.name === subId2.name ) === index;
            });
        }
        if ( this.subIds && this.subIds.length > 0 ) {
            this.subIdsString = this.subIds.map( ( subId: SubId ) => {
                return subId.name + '=' + subId.value;
            } ).join( '&' );
        }
        this.urlWithoutSubIds = affiliateLink.split( '?' )[0];
        this.urlsShowing = JSON.parse( this.localStorageService.getStringItem( localStorageName.urlsShowing ) ) || [];
        this.isShowSubIds = this.urlsShowing.includes( this.link );
        this.resultUrl = this.urlWithoutSubIds + (this.isShowSubIds ? '?' + this.subIdsString : '');
        this.urlWithSubIds = this.urlWithoutSubIds + (this.subIdsString ?  '?' + this.subIdsString : '');
    }

    onCopy( affiliateLink: string, affiliateLinkHidedSubId: string) {
        const copiedLink = this.hideSubIdCheckbox ? affiliateLinkHidedSubId : affiliateLink;
        this.clipboard.copy( copiedLink );
        this.copyAffiliateLink.emit( { affiliateLink: copiedLink } );
    }

    share( affiliateLink: string ) {
        this.shareAffiliateLink.emit( affiliateLink );
    }

    toggle() {
        this.isShowSubIds = !this.isShowSubIds;
        if ( this.subIdsString ) {
            this.urlsShowing = JSON.parse( this.localStorageService.getStringItem( localStorageName.urlsShowing ) ) || [];
            this.isShowSubIds ? this.urlsShowing.push( this.link ) : this.urlsShowing.splice( this.urlsShowing.indexOf( this.link ), 1 );
            this.urlsShowing = [...new Set( this.urlsShowing )];
            this.localStorageService.setItem( localStorageName.urlsShowing, JSON.stringify( this.urlsShowing ) );
            this.resultUrl = this.urlWithoutSubIds + (this.isShowSubIds ? '?' + this.subIdsString : '');
        } else {
            this.resultUrl = this.urlWithoutSubIds;
        }
    }
}

